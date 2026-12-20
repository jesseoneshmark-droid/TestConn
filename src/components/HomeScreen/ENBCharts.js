import React, { PureComponent, memo, useMemo, useRef } from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS } from 'chart.js/auto'
import zoomPlugin from 'chartjs-plugin-zoom'
import { connect } from 'react-redux'
import { fetchHomeChartData, fetchDmcEnbChartData } from '../../api/actions'
import { setChartFilterFlag } from '../../store/actions/HomeActions'
import './customTooltips.css'
import { API_Config } from '../../config/APIConfig'
import { getStartAndEndTime } from '../../Utils/CommonUtils'
import { withRouter } from 'react-router-dom'
import { dropByCacheKey } from 'react-router-cache-route'
import { ECDSDrillDownKPI, MNIDrillDownKPI } from '../../../src/Constants'
import debounce from 'lodash.debounce'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

ChartJS.register(zoomPlugin)

const queryClient = new QueryClient()

// Custom plugin to draw market name as watermark
const marketWatermarkPlugin = {
  id: 'marketWatermark',
  beforeDraw: (chart) => {
    if (!chart.config.options.plugins.marketWatermark?.enabled) return

    const ctx = chart.ctx
    const chartArea = chart.chartArea
    const centerX = (chartArea.left + chartArea.right) / 2
    const centerY = (chartArea.top + chartArea.bottom) / 2
    const marketText = chart.config.options.plugins.marketWatermark.text

    ctx.save()
    ctx.globalAlpha = 0.15
    ctx.font = 'bold 48px Arial'
    ctx.fillStyle = '#000000'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(marketText, centerX, centerY)
    ctx.restore()
  }
}

ChartJS.register(marketWatermarkPlugin)

// Custom external tooltip handler to render tooltips as HTML outside the canvas
const getOrCreateTooltip = (chart) => {
  let tooltipEl = document.querySelector('div.chartjs-tooltip')

  if (!tooltipEl) {
    tooltipEl = document.createElement('div')
    tooltipEl.className = 'chartjs-tooltip'
    tooltipEl.style.background = 'rgba(0, 0, 0, 0.8)'
    tooltipEl.style.borderRadius = '3px'
    tooltipEl.style.color = 'white'
    tooltipEl.style.opacity = 1
    tooltipEl.style.pointerEvents = 'none'
    tooltipEl.style.position = 'fixed'
    tooltipEl.style.transform = 'translate(-50%, -100%)'
    tooltipEl.style.transition = 'all .1s ease'
    tooltipEl.style.padding = '8px'
    tooltipEl.style.fontSize = '12px'
    tooltipEl.style.zIndex = '10000'
    tooltipEl.style.whiteSpace = 'nowrap'

    const table = document.createElement('table')
    table.style.margin = '0px'

    tooltipEl.appendChild(table)
    document.body.appendChild(tooltipEl)
  }

  return tooltipEl
}

const externalTooltipHandler = (context) => {
  const { chart, tooltip } = context
  const tooltipEl = getOrCreateTooltip(chart)

  // Hide if no tooltip
  if (tooltip.opacity === 0) {
    tooltipEl.style.opacity = 0
    return
  }

  // Set Text
  if (tooltip.body) {
    const titleLines = tooltip.title || []
    const bodyLines = tooltip.body.map((b) => b.lines)

    const tableHead = document.createElement('thead')

    titleLines.forEach((title) => {
      const tr = document.createElement('tr')
      tr.style.borderWidth = 0

      const th = document.createElement('th')
      th.style.borderWidth = 0
      th.style.paddingBottom = '4px'
      th.style.color = 'white'
      th.style.backgroundColor = 'rgba(0, 0, 0, 0.8)'
      const text = document.createTextNode(title)

      th.appendChild(text)
      tr.appendChild(th)
      tableHead.appendChild(tr)
    })

    const tableBody = document.createElement('tbody')
    bodyLines.forEach((body, i) => {
      const colors = tooltip.labelColors[i]

      const span = document.createElement('span')
      span.style.background = colors.backgroundColor
      span.style.borderColor = colors.borderColor
      span.style.borderWidth = '2px'
      span.style.marginRight = '8px'
      span.style.height = '10px'
      span.style.width = '10px'
      span.style.display = 'inline-block'

      const tr = document.createElement('tr')
      tr.style.backgroundColor = 'inherit'
      tr.style.borderWidth = 0

      const td = document.createElement('td')
      td.style.borderWidth = 0

      const text = document.createTextNode(body)

      td.appendChild(span)
      td.appendChild(text)
      tr.appendChild(td)
      tableBody.appendChild(tr)
    })

    const tableRoot = tooltipEl.querySelector('table')

    // Remove old children
    while (tableRoot.firstChild) {
      tableRoot.firstChild.remove()
    }

    // Add new children
    tableRoot.appendChild(tableHead)
    tableRoot.appendChild(tableBody)
  }

  // Get canvas position in viewport
  const canvasRect = chart.canvas.getBoundingClientRect()

  // Display, position, and set styles for font
  tooltipEl.style.opacity = 1
  tooltipEl.style.font = tooltip.options.bodyFont.string
  tooltipEl.style.padding = tooltip.options.padding + 'px ' + tooltip.options.padding + 'px'

  // Calculate tooltip position with edge detection
  const tooltipWidth = tooltipEl.offsetWidth
  const tooltipHeight = tooltipEl.offsetHeight
  const edgePadding = 10
  const horizontalOffset = 8 // pixels to offset from point

  let left = canvasRect.left + tooltip.caretX
  let top = canvasRect.top + tooltip.caretY

  // Default: position tooltip to the right of the point, vertically centered
  let transformX = '0%'
  let transformY = '-50%'
  left += horizontalOffset

  // Check if tooltip would go off right edge
  if (left + tooltipWidth > window.innerWidth - edgePadding) {
    // Position to the left of the point instead
    transformX = '-100%'
    left = canvasRect.left + tooltip.caretX - horizontalOffset

    // Ensure it doesn't go off left edge
    if (left - tooltipWidth < edgePadding) {
      left = tooltipWidth + edgePadding
    }
  }

  // Check vertical boundaries
  if (top - tooltipHeight / 2 < edgePadding) {
    // Too close to top - align to top edge
    transformY = '0%'
    top = edgePadding
  } else if (top + tooltipHeight / 2 > window.innerHeight - edgePadding) {
    // Too close to bottom - align to bottom edge
    transformY = '-100%'
    top = window.innerHeight - edgePadding
  }

  tooltipEl.style.left = left + 'px'
  tooltipEl.style.top = top + 'px'
  tooltipEl.style.transform = `translate(${transformX}, ${transformY})`
}

// Memoized individual chart component
const ENBChart = memo(function ENBChart({
  marketData,
  chartConfig,
  domain,
  network,
  isEven,
  isFirstChart,
  onContextMenu,
  onDoubleClick,
  onClick,
  zoomedDomain,
  Zoom_ENB
}) {
  const chartType = network === '4G' ? 'eNB' : 'gNB.DU'
  const data = marketData.data || []
  const chartRef = useRef(null)

  const chartData = useMemo(() => {
    const labels = data.map((item) => item[chartType])
    const datasets = Object.keys(chartConfig).map((kpiName) => {
      const [isVisible, color] = chartConfig[kpiName]
      return {
        label: kpiName,
        data: data.map((item) => item[kpiName]),
        borderColor: color,
        backgroundColor: color,
        borderWidth: 1,
        tension: 0.25,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHitRadius: 10,
        fill: false,
        hidden: !isVisible,
        spanGaps: true,
        rawData: data
      }
    })
    return { labels, datasets }
  }, [data, chartConfig, chartType])

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      backgroundColor: 'white',
      layout: {
        padding: 0
      },
      events: ['mousemove', 'mouseout', 'click', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup'],
      interaction: {
        mode: 'nearest',
        intersect: false
      },
      onClick: (event, elements) => {
        if (elements.length > 0 && onClick) {
          const element = elements[0]
          const dataIndex = element.index
          const dataset = element.element.$context.dataset
          const rawData = dataset.rawData?.[dataIndex]

          const elementsKpis = elements?.map((el) => {
            if (el?.element?.$context?.dataset?.label) {
              return el.element.$context.dataset.label
            }
            return null
          })

          if (rawData) {
            // Create payload object similar to Recharts format
            const payload = {
              ...rawData,
              eNB: rawData.eNB,
              'gNB.DU': rawData['gNB.DU'],
              kpiClicked: elementsKpis ?? []
            }
            onClick(dataIndex, { payload })
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: false,
          position: 'nearest',
          intersect: false,
          yAlign: 'bottom',
          xAlign: 'center',
          external: externalTooltipHandler,
          callbacks: {
            title: (context) => {
              const dataIndex = context[0].dataIndex
              const dataset = context[0].dataset
              const rawData = dataset.rawData?.[dataIndex]
              if (!rawData) return ''
              const enbValue = rawData?.sourceMarketENBs?.join(', ') || rawData?.[chartType]
              const cellName = rawData?.['Cell Name'] || ''
              return `${chartType}: ${enbValue}${cellName ? '\n' + cellName : ''}`
            },
            label: (context) => {
              const value = context.parsed.y
              const kpiName = context.dataset.label
              return `${kpiName}: ${value !== null ? value.toLocaleString() : '—'}`
            }
          }
        },
        decimation: {
          enabled: true,
          algorithm: 'lttb',
          samples: 1000
        },
        marketWatermark: {
          enabled: true,
          text: zoomedDomain ? `${marketData.market} (Zoomed)` : marketData.market
        },
        zoom: Zoom_ENB
          ? {
              pan: {
                enabled: true,
                mode: 'x',
                modifierKey: 'ctrl'
              },
              limits: {
                x: { min: 'original', max: 'original', minRange: 50 },
                y: { min: 'original', max: 'original' }
              },
              zoom: {
                mode: 'x',
                wheel: {
                  enabled: false
                },
                pinch: {
                  enabled: true
                },
                drag: {
                  enabled: true,
                  backgroundColor: 'rgba(0,0,0,0.08)',
                  borderColor: 'rgba(0,0,0,0.25)',
                  borderWidth: 1
                }
              }
            }
          : undefined
      },
      scales: {
        x: {
          type: 'category',
          display: true,
          grid: {
            display: true,
            drawOnChartArea: true,
            drawTicks: true,
            color: 'rgba(0, 0, 0, 0.05)',
            lineWidth: 1
          },
          ticks: {
            display: false,
            autoSkip: true,
            maxRotation: 0,
            maxTicksLimit: 10,
            padding: 0
          },
          border: {
            display: false,
            width: 0
          },
          offset: false,
          ...(zoomedDomain && {
            min: zoomedDomain[0],
            max: zoomedDomain[1]
          })
        },
        y: {
          type: 'linear',
          display: true,
          grid: {
            display: true,
            drawOnChartArea: true,
            color: 'rgba(0, 0, 0, 0.05)',
            lineWidth: 1
          },
          min: 0,
          max: domain * 1.1,
          ticks: {
            display: true,
            maxTicksLimit: 5,
            padding: 0,
            color: isFirstChart ? 'rgba(0, 0, 0, 0.8)' : 'transparent',
            font: {
              size: 11
            }
          },
          border: {
            display: false,
            width: 0
          },
          offset: false,
          beginAtZero: true,
          afterFit: (axis) => {
            axis.width = isFirstChart ? 50 : 0
            axis.paddingLeft = 0
            axis.paddingRight = 0
          }
        }
      }
    }),
    [marketData.market, domain, chartType, zoomedDomain, Zoom_ENB, onClick, isFirstChart]
  )

  const handleDoubleClick = (e) => {
    // Reset Chart.js zoom
    if (chartRef.current) {
      chartRef.current.resetZoom()
    }
    // Call parent's onDoubleClick to clear zoomedDomains state
    if (onDoubleClick) {
      onDoubleClick(e)
    }
  }

  const handleContextMenu = (e) => {
    e.preventDefault()

    // Get the chart instance and find which element was right-clicked
    const chart = chartRef.current
    if (chart && onContextMenu) {
      // Get elements at the click position - use 'nearest' mode without strict intersection
      const elements = chart.getElementsAtEventForMode(e.nativeEvent, 'nearest', { intersect: false }, false)

      if (elements.length > 0) {
        const element = elements[0]
        const dataIndex = element.index
        const dataset = chart.data.datasets[element.datasetIndex]
        const rawData = dataset.rawData?.[dataIndex]

        if (rawData) {
          const enbValue = rawData[chartType]
          // Call parent's onContextMenu with market and eNB/gNB data
          onContextMenu(e, marketData.market, enbValue)
          return
        }
      }

      // Fallback: call with just market if no data point was clicked
      onContextMenu(e, marketData.market)
    }
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: isEven ? '#f5f5f5' : 'white',
        position: 'relative',
        zIndex: 1,
        margin: 0,
        padding: 0,
        overflow: 'visible',
        boxSizing: 'border-box',
        border: 'none'
      }}
      onContextMenu={handleContextMenu}
      onDoubleClick={handleDoubleClick}
    >
      <div style={{ width: '100%', height: '100%', margin: 0, padding: 0, display: 'block' }}>
        <Line ref={chartRef} data={chartData} options={options} />
      </div>
    </div>
  )
})

const chartColors = [
  '#c0b232',
  '#216bd5',
  '#d98fb7',
  '#781a3f',
  '#17576e',
  '#b32cd8',
  '#75adc1',
  '#ea1307',
  '#9689ea',
  '#eba41e',
  '#2d1b5f',
  '#3919c2',
  '#2ff501',
  '#a72207',
  '#4cfe89',
  '#b79d86',
  '#a9e741',
  '#ae26f9',
  '#efe853',
  '#30ba9f',
  '#ee9ef9'
]
class ENBCharts extends PureComponent {
  constructor(props) {
    super(props)
    this.state = {
      chartData: [],
      chartConfig: {},
      hover: null,
      // millisecondsCounter: '0',
      context: false,
      selectedEnb: 0,
      selectedChartMarket: 0,
      drillDownKPIs: [],
      renderEnbRow: false,
      zoomedDomains: {},
      isApiCalled: false,
      selectedGoToMarket: 0,
      contextMenuDrilldownSelectedScreen: '',
      selectedKPI: ''
    }
    this.chartRef = React.createRef()
    this.handleEcsKeyChartClear = this.handleEcsKeyChartClear.bind(this)
  }
  // eNBChartInterval = 0
  // eNBChartEmptyData=0
  // timerCounter=0
  componentDidUpdate(prevProps, prevState) {
    if (prevProps.chartFilterFlag !== this.props.chartFilterFlag && this.props.chartFilterFlag) {
      // if((prevProps.selected_markets !== this.props.selected_markets || prevProps.selected_kpis !== this.props.selected_kpis)&&
      if (this.props.selected_kpis.length > 0 && this.props.selected_markets.length > 0) {
        // clearTimeout(this.eNBChartInterval)
        // clearInterval(this.eNBChartInterval);
        // this.eNBChartInterval = 0
        // clearInterval(this.eNBChartEmptyData);
        // this.eNBChartEmptyData=0
        // this.timerCounter=0;
        this.setChartData()
        // this.eNBChartInterval = setInterval(() => this.setChartData(), 60000);
      } else {
        this.setState({ chartData: [], chartConfig: [], isApiCalled: false })
      }
      this.props.setChartFilterFlag(false)
    }

    if (prevProps.newViewLoaded !== this.props.newViewLoaded && this.props.newViewLoaded) {
      // clearTimeout(this.eNBChartInterval)
      // clearInterval(this.eNBChartInterval);
      // this.eNBChartInterval = 0
      // clearInterval(this.eNBChartEmptyData);
      // this.eNBChartEmptyData=0
      // this.timerCounter=0;
      this.setState({ chartData: [], chartConfig: [], isApiCalled: false })
      if (this.props.selected_kpis.length > 0 && this.props.selected_markets.length > 0) {
        this.setChartData()
        // this.eNBChartInterval = setInterval(() => this.setChartData(), 60000);
      }
    }
    if (prevProps.region !== this.props.region || prevProps.network !== this.props.network) {
      // clearTimeout(this.eNBChartInterval)
      // clearInterval(this.eNBChartInterval);
      // this.eNBChartInterval = 0
      // clearInterval(this.eNBChartEmptyData);
      // this.eNBChartEmptyData=0
      // this.timerCounter=0;
      this.setState({ chartData: [], chartConfig: [], isApiCalled: false })
      if (this.props.selected_kpis.length > 0 && this.props.selected_markets.length > 0) {
        this.setChartData()
        // this.eNBChartInterval = setInterval(() => this.setChartData(), 60000);
      }
    }
    if (
      this.props.btriggerAPI &&
      prevProps.btriggerAPI !== this.props.btriggerAPI &&
      this.props.refreshFormat &&
      this.props.refreshFormat !== 'norefresh'
    ) {
      if (this.props.selected_kpis.length > 0 && this.props.selected_markets.length > 0) {
        this.setChartData()
        // this.props.setEnbChart(false)
      }
    }
  }
  componentWillUnmount() {
    clearTimeout(this.eNBChartInterval)
    // clearInterval(this.eNBChartInterval);
    // this.eNBChartInterval = 0
    document.removeEventListener('keydown', this.handleEcsKeyChartClear)
    // clearInterval(this.eNBChartEmptyData);
    // this.eNBChartEmptyData=0
    // this.timerCounter=0;
  }
  componentDidMount() {
    if (this.props.selected_kpis.length > 0 && this.props.selected_markets.length > 0) {
      this.setChartData()
      // this.eNBChartInterval = setInterval(() => this.setChartData(), 60000);
    }
    document.addEventListener('keydown', this.handleEcsKeyChartClear)
  }
  showNav = (e) => {
    e.preventDefault()
    this.setState({ xpath: e.pageX, ypath: e.pageY, context: true })
  }
  onLineRightClick = (e, market, enbValue) => {
    e.preventDefault()
    this.setState({
      context: true,
      xpath: e.pageX,
      ypath: e.pageY,
      selectedChartMarket: market,
      selectedEnb: enbValue || 0
    })
  }
  onDatapointClick(e) {
    console.log('e', e)
  }
  onContextClick(value, kpi) {
    // Unified Statistics screen reads the carrier key from route state, not chartGotoMarket
    let carrierState = {}
    if (value === 'Query' || value === 'Statistics' || value === 'GenericGraphing') {
      if (this.props.network == '5G') {
        // Handle multiple markets separated by '/'
        const markets = this.state.selectedContextMarketValue.split('/')
        const mktGnbDuSectorCarrier = markets
          .map(
            (market) =>
              market + '.' + this.state.selectedEnb.split('.')[0] + '.' + this.state.selectedEnb.split('.')[1] + '.*.*'
          )
          .join(',')

        localStorage.setItem(
          'chartGotoMarket',
          JSON.stringify({
            mktGnbDuSectorCarrier: mktGnbDuSectorCarrier
            // market: this.state.selectedContextMarketValue,
            // gNB: this.state.selectedEnb.split('.')[0],
            // DU: this.state.selectedEnb.split('.')[1]
          })
        )
        carrierState = { mktGnbDUSectorCarrier: mktGnbDuSectorCarrier }
      } else {
        // Handle multiple markets separated by '/'
        const markets = this.state.selectedContextMarketValue.split('/')
        const mktEnbSectorCarrier = markets
          .map((market) => market + '.' + this.state.selectedEnb.toString() + '.*.*')
          .join(',')

        localStorage.setItem(
          'chartGotoMarket',
          JSON.stringify({
            mktEnbSectorCarrier: mktEnbSectorCarrier
            // market: this.state.selectedContextMarketValue,
            // eNB: this.state.selectedEnb.toString()
          })
        )
        carrierState = { mktEnbSectorCarrier }
      }

      // eslint-disable-next-line react/prop-types
      localStorage.setItem('chartGotoNetwork', this.props.network)
      this.setState({ context: false, showContextMenuOption: false })
      const kpiName = Array.isArray(kpi) ? String(kpi.find(Boolean) || '').trim() : String(kpi || '').trim()
      if (kpiName) {
        localStorage.setItem('kpiQueryDrillDown', kpiName)
        localStorage.removeItem('kpiQueryDrillDownMkt')
        localStorage.removeItem('chartGotoTimestamp')
        if (value === 'Statistics') {
          localStorage.setItem('KpiBundling', kpiName)
        }
      } else {
        localStorage.removeItem('kpiQueryDrillDown')
        localStorage.removeItem('kpiQueryDrillDownMkt')
        localStorage.removeItem('chartGotoTimestamp')
        localStorage.removeItem('KpiBundling')
      }
    } else if (value === 'Map') {
      localStorage.setItem('chartGotoMarket', this.state.selectedContextMarketValue)
      // eslint-disable-next-line react/prop-types
      localStorage.setItem('chartGotoNetwork', this.props.network)
      this.setState({ context: false, showContextMenuOption: false })
    }
    dropByCacheKey(`/${value}`)
    setTimeout(() => {
      const kpiName = Array.isArray(kpi) ? String(kpi.find(Boolean) || '').trim() : String(kpi || '').trim()
      this.props.history?.push({
        pathname: `/${value}`,
        state: {
          ...(value === 'Statistics'
            ? { ...carrierState, network: this.props.network, ...(kpiName ? { kpiBundling: kpiName } : {}) }
            : {}),
          dontLoadDefaultView: true
        }
      })
    }, 1000)
  }
  contextSeltectedMarket = (e, market) => {
    if (e?.currentTarget?.textContent?.indexOf('KPI Drilldown') != -1) {
      //Choose which screen to drilldown to based on text content
      if (e?.currentTarget?.textContent?.indexOf('Stats') != -1) {
        this.setState({ contextMenuDrilldownSelectedScreen: 'Statistics' })
      } else {
        this.setState({ contextMenuDrilldownSelectedScreen: 'Query' })
      }
      this.setState({ renderEnbRow: true })
    } else {
      this.setState({ renderEnbRow: false })
    }

    this.setState({
      showContextMenuOption: true,
      selectedContextMarketValue: market,
      subMenuXpath: e.currentTarget.getBoundingClientRect().x,
      subMenuYpath: e.currentTarget.getBoundingClientRect().y
    })
  }
  handleMarketClick = (kpi) => {
    const chartConfig = { ...this.state.chartConfig }
    chartConfig[kpi][0] = !chartConfig[kpi][0]
    this.setState({ chartConfig: chartConfig })
  }
  setChartData = debounce(() => {
    if (this.props.selected_kpis.length > 0 && this.props.selected_markets.length > 0) {
      this.setState({ isApiCalled: true })
      this.getChartData(this.props.selected_kpis, this.props.selected_markets)
        .then((res) => {
          // if (this.state.millisecondsCounter !== '0') {
          //   this.eNBChartInterval = setTimeout(() => {
          //     this.setChartData()
          //   }, this.state.millisecondsCounter)
          // }
          let data = []
          const chartConfig = {}
          try {
            data = res
          } catch (e) {
            data = []
          }
          if (data.length > 0) {
            // this.timerCounter = 0;
            const kpis = []
            const getChartType = this.props.network === '4G' ? 'eNB' : 'gNB.DU'
            data.map((eachData) => {
              if (eachData['data'].length > 0) {
                Object.keys(eachData['data'][0]).forEach((kpi, index) => {
                  if (
                    kpi !== getChartType &&
                    kpi !== 'Market' &&
                    kpi !== 'virtualX' &&
                    kpi !== 'Cell Name' &&
                    kpi !== 'sourceMarketENBs'
                  ) {
                    kpis.push(kpi)
                    const color = chartColors[index % chartColors.length]
                    chartConfig[kpi] = [true, color]
                  }
                })
              }
            })

            const maxValues = []
            for (const market of data) {
              if (market?.data.length == 0) continue
              const marketData = market?.data
              const marketValues = {}
              for (const kpi of kpis) {
                const sortedPeaks = marketData.sort((a, b) => b[kpi] - a[kpi])

                const max3 = sortedPeaks[0]
                marketValues[kpi] = max3[kpi]
              }
              maxValues.push(marketValues)
            }
            for (const kpi of kpis) {
              const sortedPeaks = maxValues.sort((a, b) => b[kpi] - a[kpi])

              const max = sortedPeaks[0]
              chartConfig[kpi][2] = max[kpi]
            }
          }
          // else if(data.length == 0){
          //   if(this.timerCounter == 0){
          //     this.eNBChartEmptyData = setInterval(() => this.setChartData(), 15000);
          //    }
          //    this.timerCounter++;
          //    if(this.eNBChartEmptyData!=0){
          //     setTimeout(() => {
          //         clearInterval(this.eNBChartEmptyData);
          //         this.eNBChartEmptyData = 0;
          //    }, 40000);
          //   }
          // }
          const sortedResponse = []
          for (const market of data) {
            if (market?.data.length == 0) continue
            const getChartType = this.props.network === '4G' ? 'eNB' : 'gNB.DU'

            // Sort based on network type - numeric for 4G, string comparison for 5G
            const sortedData = market.data.sort((a, b) => {
              if (this.props.network === '4G') {
                // Numeric sort for eNB
                return a[getChartType] - b[getChartType]
              } else {
                // String sort for gNB.DU (handles formats like "0003.0001")
                const aValue = String(a[getChartType] || '')
                const bValue = String(b[getChartType] || '')
                return aValue.localeCompare(bValue)
              }
            })

            const virtualData = sortedData.map((item, index) => ({
              ...item,
              virtualX: index
            }))
            const marketName = market.market
            sortedResponse.push({ market: marketName, data: virtualData })
          }
          this.setState({ chartData: sortedResponse, chartConfig: chartConfig, isApiCalled: false })
          // Reset buttonClicked state after data is loaded
          if (this.props.buttonClicked && this.props.setButtonClicked) {
            this.props.setButtonClicked(false)
          }
        })
        .catch((error) => {
          console.error('Error fetching chart data:', error)
          this.setState({ isApiCalled: false })
          // Reset buttonClicked state even on error
          if (this.props.buttonClicked && this.props.setButtonClicked) {
            this.props.setButtonClicked(false)
          }
        })
    } else {
      // clearTimeout(this.eNBChartInterval)
      // this.eNBChartInterval = 0
    }
  }, 1000)
  getChartData = async (kpis, markets) => {
    const { startTime, endTime } = getStartAndEndTime(this.props.homeTimeFrame, this.props.homeTimeInterval)
    const getSelectedMarketCombinations = () => {
      if (!this.props.markets300Enabled || !this.props.MarketOptions) return []

      return this.props.MarketOptions.filter((option) => {
        // Check if this market option should be included based on selected markets
        if (Array.isArray(option.value)) {
          // For grouped markets, check if any of the markets in the group are selected
          return option.value.some((market) => markets.includes(market))
        } else {
          // For single markets, check if this market is selected
          return markets.includes(option.value)
        }
      }).map((option) => option.label)
    }

    const requestBody = {
      markets: markets,
      kpis: kpis,
      startDate: startTime + ':00.000',
      endDate: endTime + ':00.000',
      marketToggle: this.props.markets300Enabled || false,
      marketCombinations: getSelectedMarketCombinations()
    }
    // Create a query key
    const queryKey = ['chartData', kpis, markets, this.props.vendor, this.props.network]
    try {
      const result = await queryClient.fetchQuery({
        queryKey,
        queryFn: async () => {
          if(!this.props.region.includes('_MNI') && this.props.vendor === 'MNI')
          {
            const response = await fetchDmcEnbChartData(
            requestBody,
            API_Config[this.props.vendor].dmcOutlierEnbChartDataUrl,
            this.props.network
          )
          return response
        }
        else {
          const response = await fetchHomeChartData(
            requestBody,
            API_Config[this.props.vendor].homeeNBChartUrl,
            '_' + this.props.network
          )
          return response
        }
        },
        staleTime: 5000 // 5 seconds
      })
      return result
    } catch (e) {
      console.log('Error in fetching chart data', e)
      return []
    }
  }

  eNBTickFormatter = (tick) => {
    return tick
  }

  handleLegendMouseEnter = (e) => {
    if (this.state.chartConfig[e.dataKey][0]) {
      this.setState({ hover: e.dataKey })
    }
  }

  handleLegendMouseLeave = (e) => {
    this.setState({ hover: null })
  }

  selectBar = (e) => {
    const chartconfig = { ...this.state.chartConfig }
    chartconfig[e.dataKey][0] = !this.state.chartConfig[e.dataKey][0]
    this.setState({ chartConfig: chartconfig, hover: null })
  }
  handleClick = (index, data) => {
    if (this.props.markets300Enabled) {
      this.setState({ selectedGoToMarket: data?.payload?.sourceMarketENBs?.map((item) => item.slice(0, 3)).join('/') })
    }
    this.setState({ selectedEnb: data.payload.eNB || data.payload['gNB.DU'] })
    if (data.payload.kpiClicked && data.payload.kpiClicked?.length > 0) {
      this.setState({ selectedKPI: data.payload.kpiClicked })
    }
  }
  tooltipFormatter = (value, name, props) => {
    return [value, props.dataKey]
  }

  handleKPIClick = (kpi) => {
    const chartConfig = { ...this.state.chartConfig }
    chartConfig[kpi][0] = !chartConfig[kpi][0]
    this.setState({ chartConfig: chartConfig })
  }
  subContextMenuLeave = () => {
    setTimeout(() => {
      this.setState({ context: false, showContextMenuOption: false, subhovered: false })
    }, 200)
  }
  getCellName = (key, index) => {
    const chartType = this.props.network === '4G' ? 'eNB' : 'gNB.DU'
    return this.state.chartData[index]['data'].filter((each) => each[chartType] === key)[0]['Cell Name']
  }

  linkAlarmNotesGrid = (e, market, enb) => {
    const obj = {}
    obj['market'] = market.toString()
    obj['enbgnb'] = enb.toString()
    // if(obj?.enbgnb?.indexOf('.') >=0){
    //   obj['DU'] = enb?.toString().split('.')[1]
    // }
    this.setState({ context: false, showContextMenuOption: false, subhovered: false })
    this.props.getAlarmNotesLinkObj(obj)
    this.props.resetEnbChartLinkInGrid('')
  }
  resetEnbGnbChartInGrid = (e) => {
    this.setState({ context: false, showContextMenuOption: false, subhovered: false })
    this.props.resetEnbChartLinkInGrid('reset')
  }
  handleEcsKeyChartClear(e) {
    if (e?.keyCode === 27) {
      //clear context menu enb chart
      this.setState({ context: false, showContextMenuOption: false, subhovered: false })
    }
  }
  zoom = (market) => {
    const { refAreaLeft, refAreaRight, chartData, zoomedDomains } = this.state

    if (refAreaLeft === refAreaRight || refAreaRight === null || refAreaLeft === null) {
      this.setState({ refAreaLeft: null, refAreaRight: null })
      return
    }
    const data = chartData.find((m) => m.market === market)?.data || []
    const [from, to] = [refAreaLeft, refAreaRight].sort((a, b) => a - b)
    const updatedZoom = { ...zoomedDomains, [market]: [from, to] }
    this.setState({
      chartData: chartData.slice(),
      zoomedDomains: updatedZoom,
      refAreaLeft: null,
      refAreaRight: null,
      left: refAreaLeft,
      right: refAreaRight,
      top: 'dataMax+1',
      bottom: 'dataMin'
    })
  }

  zoomOut = (market) => {
    const zoomedDomains = { ...this.state.zoomedDomains }
    delete zoomedDomains[market]
    this.setState({ zoomedDomains })
  }

  getMarketDisplayValue = (marketData) => {
    return marketData?.market || ''
  }

  handleKPIDrillDownContextOptions = (gotoScreen, marketDisplayValue) => {
    const vendorDrillDownKPIs = this.props.vendor === 'ECDS' ? ECDSDrillDownKPI : MNIDrillDownKPI
    const enableDrillDown = vendorDrillDownKPIs.filter((kpi) => {
      return this.state.selectedKPI.includes(kpi)
    })

    // Remove duplicates using Set
    const uniqueDrillDownKPIs = [...new Set(enableDrillDown)]
    if (uniqueDrillDownKPIs.length > 1) {
      return (
        <div
          key={'kpi' + gotoScreen + 'contextOption'}
          className='menuElement'
          onClick={(e) => this.contextSeltectedMarket(e, marketDisplayValue)}
          onKeyDown={this.handleKeyDown}
          id={'multiKpiDrilldown' + gotoScreen + 'contextOption'}
        >
          {`KPI Drilldown to ` + gotoScreen + marketDisplayValue + `.` + this.state.selectedEnb + ` in`}
          <span style={{ marginLeft: '12px' }}>{`>`}</span>
        </div>
      )
    } else if (uniqueDrillDownKPIs.length === 1) {
      this.setState({ selectedContextMarketValue: marketDisplayValue })
      const selectedScreen = gotoScreen === 'Stats' ? 'Statistics' : 'Query'
      return (
        <div
          key={'kpi' + gotoScreen + 'contextOption'}
          className='menuElement'
          onClick={(e) => this.onContextClick(selectedScreen, uniqueDrillDownKPIs)}
          onKeyDown={this.handleKeyDown}
          id={'kpiDrilldown' + gotoScreen + 'contextOption'}
        >
          {this.state.selectedKPI +
            ` KPI Drilldown to ` +
            gotoScreen +
            marketDisplayValue +
            `.` +
            this.state.selectedEnb}
        </div>
      )
    }
  }

  handleKPIDrilldownSubContextMenu = () => {
    return (
      <div
        key={'pupup3'}
        style={{
          top: Math.min(this.state.subMenuYpath + 20, window.innerHeight - 250),
          left: Math.min(this.state.subMenuXpath + 140, window.innerWidth - 200),
          background: 'white',
          position: 'fixed',
          zIndex: 10000
        }}
        className='rightSubContextClick'
        onMouseLeave={this.subContextMenuLeave}
        onMouseEnter={this.mouseEnter}
        id='rightSubContextClick'
      >
        {this.state.selectedKPI.map((kpi, index) => {
          //const getChartVal = this.state.chartData?.filter((select) => select.market === this.state.selectedChartMarket)
          //const KPIRow = getChartVal && getChartVal[0].data?.filter((select) => select.eNB === this.state?.selectedEnb)
          //const KPIVal = KPIRow[0] && KPIRow[0][kpi]
          return (
            <div
              key={kpi + index}
              className='menuElement'
              onClick={() => this.onContextClick(this.state.contextMenuDrilldownSelectedScreen, kpi)}
            >
              {kpi}
            </div>
          )
        })}
      </div>
    )
  }

  render() {
    const { chartData, chartConfig, isApiCalled, zoomedDomains } = this.state
    const { network, Zoom_ENB } = this.props
    const hasSelectedFilters = this.props.selected_kpis?.length > 0 && this.props.selected_markets?.length > 0

    const renderMessage = (message) => (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          color: '#000000',
          fontSize: '14px'
        }}
      >
        {message}
      </div>
    )

    // Show loading immediately when button is clicked or when API is being called
    if (this.props.buttonClicked || isApiCalled) {
      return renderMessage('Loading...')
    }

    if (!hasSelectedFilters) {
      return renderMessage('Select ENB Chart KPIs in Configure Tab')
    }

    if (chartData.length === 0) {
      return renderMessage('No chart data available for the selected filters.')
    }

    // Calculate max domain for Y-axis
    let domain = 0
    if (Object.keys(chartConfig).length > 0) {
      for (const kpi in chartConfig) {
        const array = chartConfig[kpi]
        if (array[0] && array[2] > domain) {
          domain = array[2]
        }
      }
    }

    return (
      <div
        className='highlight-bar-charts'
        style={{ userSelect: 'none', width: '100%', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '4px 0', flexWrap: 'wrap', flexShrink: 0 }}>
          {Object.entries(chartConfig).map(([kpiName, config], index) => {
            if (kpiName === 'gNB' || kpiName === 'Cell Name') return null
            return (
              <div
                key={kpiName + index}
                style={{ cursor: 'pointer', margin: '0px 7px' }}
                onClick={() => this.handleKPIClick(kpiName)}
              >
                <div
                  style={{
                    borderRadius: '50%',
                    width: '8px',
                    height: '8px',
                    backgroundColor: config[0] ? config[1] : '#caca',
                    display: 'inline-block',
                    marginRight: '5px'
                  }}
                />
                <span style={{ color: config[0] ? '#000' : '#caca', fontSize: '12px', fontFamily: 'proximaNovaBold' }}>
                  {kpiName}
                </span>
              </div>
            )
          })}
        </div>
        <div
          ref={this.chartRef}
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            gap: 0,
            margin: 0,
            padding: 0,
            overflow: 'hidden',
            flex: 1,
            minHeight: 0
          }}
        >
          {chartData.length > 0 &&
            (() => {
              // Calculate total data points across all markets
              const totalDataPoints = chartData.reduce((sum, marketData) => {
                return sum + (marketData.data?.length || 0)
              }, 0)

              return chartData.map((marketData, index) => {
                const isEven = index % 2 === 0
                const zoomedDomain = zoomedDomains[marketData.market]

                // Calculate proportional width based on data points
                const dataPointCount = marketData.data?.length || 0
                const widthPercentage =
                  totalDataPoints > 0 ? (dataPointCount / totalDataPoints) * 100 : 100 / chartData.length

                return (
                  <div
                    key={marketData.market}
                    style={{
                      width: `${widthPercentage}%`,
                      height: '100%',
                      position: 'relative',
                      margin: 0,
                      padding: 0,
                      overflow: 'visible',
                      boxSizing: 'border-box',
                      border: 'none'
                    }}
                  >
                    <ENBChart
                      marketData={marketData}
                      chartConfig={chartConfig}
                      domain={domain}
                      network={network}
                      isEven={isEven}
                      isFirstChart={index === 0}
                      onContextMenu={this.onLineRightClick}
                      onDoubleClick={() => this.zoomOut(marketData.market)}
                      onClick={this.handleClick}
                      zoomedDomain={zoomedDomain}
                      Zoom_ENB={Zoom_ENB}
                    />
                  </div>
                )
              })
            })()}
          <div>
            {this.state.context && (
              <div
                key={'popup'}
                style={{
                  top: Math.min(this.state.ypath, window.innerHeight - 200),
                  left: Math.min(Math.max(10, this.state.xpath), window.innerWidth - 300),
                  background: 'white',
                  position: 'fixed',
                  zIndex: 9999
                }}
                className='rightClick'
                onMouseLeave={this.contextMenuLeave}
                id='ENBChartContextMenu'
              >
                <div>
                  {this.state.chartData
                    .filter((marketData) => marketData.market == this.state.selectedChartMarket)
                    .map((marketData) => {
                      const marketDisplayValue = this.getMarketDisplayValue(marketData)
                      // if (market[1][0] === false) {
                      //   //market disabled
                      // } else {
                      return (
                        <>
                          {this.handleKPIDrillDownContextOptions('Query', marketDisplayValue)}
                          {this.handleKPIDrillDownContextOptions('Stats', marketDisplayValue)}

                          <div
                            key={'goto' + marketDisplayValue + this.state.selectedEnb}
                            className='menuElement'
                            onClick={(e) => this.contextSeltectedMarket(e, marketDisplayValue)}
                            onKeyDown={this.handleKeyDown}
                          >
                            {`Go to ` + marketDisplayValue + `.` + this.state.selectedEnb + ` in`}
                            <span style={{ marginLeft: '12px' }}>{`>`}</span>
                          </div>
                          <div
                            className='menuElement'
                            onClick={(e) => this.linkAlarmNotesGrid(e, marketDisplayValue, this.state.selectedEnb)}
                          >
                            {`Filter ` + marketDisplayValue + `.` + this.state.selectedEnb + ` in alarm & notes grid`}
                          </div>
                          <div className='menuElement' onClick={(e) => this.resetEnbGnbChartInGrid(e)}>
                            Reset chart filter in Alarm & Notes Grid
                          </div>
                        </>
                      )
                      //}
                    })}
                </div>
              </div>
            )}
          </div>
          {!this.state.renderEnbRow && this.state.showContextMenuOption && (
            <div
              key={'popup2'}
              style={{
                top: Math.min(this.state.subMenuYpath + 20, window.innerHeight - 200),
                left: Math.min(this.state.subMenuXpath + 140, window.innerWidth - 200),
                background: 'white',
                position: 'fixed',
                zIndex: 10000
              }}
              className='rightSubContextClick'
              onMouseLeave={this.subContextMenuLeave}
              onMouseEnter={this.mouseEnter}
            >
              <div className='menuElement' onClick={() => this.onContextClick('Query')}>
                Query Screen
              </div>
              <div className='menuElement' onClick={() => this.onContextClick('Statistics')}>
                Statistic Screen
              </div>
              <div className='menuElement' onClick={() => this.onContextClick('GenericGraphing')}>
                GenericGraphing Screen
              </div>
              <div className='menuElement' onClick={() => this.onContextClick('Map')}>
                Map Screen
              </div>
            </div>
          )}
          {this.state.renderEnbRow && this.state.showContextMenuOption && this.handleKPIDrilldownSubContextMenu()}
        </div>
      </div>
    )
  }
}
const mapStateToProps = (state) => {
  return {
    selected_kpis: state.HomeReducer.selected_kpis,
    selected_markets: state.HomeReducer.selected_markets,
    chartFilterFlag: state.HomeReducer.chartFilterFlag,
    // vendor: state.LoginReducer.vendor,
    // region: state.LoginReducer.region,
    // network: state.HomeReducer.network,
    newViewLoaded: state.UserReducer.newViewLoaded,
    homeTimeFrame: state.HomeReducer.homeTimeFrame,
    homeTimeInterval: state.HomeReducer.homeTimeInterval
  }
}
const mapDispatchToProps = (dispatch) => {
  return {
    setChartFilterFlag: (flag) => dispatch(setChartFilterFlag(flag))
  }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(ENBCharts))
