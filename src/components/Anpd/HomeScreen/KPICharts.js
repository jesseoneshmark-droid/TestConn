/* eslint-disable react/prop-types */
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useHistory } from 'react-router-dom'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS } from 'chart.js/auto'
import zoomPlugin from 'chartjs-plugin-zoom'
import { connect } from 'react-redux'
import { fetchHomeChartData } from '../../../api/actions'
import { setChartFilterFlag } from '../../../store/actions/HomeActions'
import { API_Config } from '../../../config/APIConfig'
import { getStartAndEndTime } from '../../../Utils/CommonUtils'
import { dropByCacheKey } from 'react-router-cache-route'
import '../../../css/ToggleGroup.css'
import * as ToggleGroup from '@radix-ui/react-toggle-group'
import { Label } from 'components/ui/Label'
import { ANPDDrillDownMarketChart } from '../../../../src/Constants'

ChartJS.register(zoomPlugin)

const Y_AXIS_WIDTH = 72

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

function toNumberOrNull(raw) {
  if (raw === null || raw === undefined) return null
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null
  const s = String(raw).trim()
  if (!s) return null
  const cleaned = s.replace(/,/g, '').replace(/%/g, '')
  const n = Number(cleaned)
  return Number.isFinite(n) ? n : null
}

function getChartFromRef(ref) {
  if (!ref) return null
  return ref.chart ? ref.chart : ref
}

function formatMarketDisplay(marketStr) {
  if (!marketStr)
    // Expected format in your app: "market/count/name"
    // Display desired: "market/name  count" (two spaces before count)
    return ''
  const parts = String(marketStr)
    .split('/')
    .map((p) => p.trim())
    .filter(Boolean)

  if (parts.length >= 3) {
    const market = parts[0]
    const count = parts[1]
    const name = parts.slice(2).join('/')
    return `${market}/${name}  ${count}`
  }

  // Fallback: keep original
  return String(marketStr)
}

const KPIChartJS = memo(function KPIChartJS({
  kpi,
  rows,
  chartConfig,
  showXAxis,
  enableZoom,
  onContextMenu,
  heightPx,
  syncedXRange,
  onXRangeChange,
  registerChartRef,
  onRequestResetAll,
  offsetValue
}) {
  const rawLineRef = useRef(null)
  const [chartInstance, setChartInstance] = useState(null)
  const isApplyingSyncRef = useRef(false)

  const setLineRef = useCallback((instance) => {
    rawLineRef.current = instance
    setChartInstance(getChartFromRef(instance))
  }, [])

  const integerXTicksPlugin = useMemo(() => {
    return {
      id: 'integerXTicks',
      afterBuildTicks(chart, args) {
        const scale = args.scale
        if (!scale || scale.id !== 'x') return
        const min = scale.min
        const max = scale.max
        if (!Number.isFinite(min) || !Number.isFinite(max)) return

        const span = max - min
        if (span > 40) return

        const start = Math.max(0, Math.ceil(min))
        const end = Math.max(start, Math.floor(max))

        const ticks = []
        for (let v = start; v <= end; v++) ticks.push({ value: v })

        if (ticks.length === 0) {
          ticks.push({ value: Math.round(min) })
          if (Math.round(max) !== Math.round(min)) ticks.push({ value: Math.round(max) })
        }

        scale.ticks = ticks
      }
    }
  }, [])

  useEffect(() => {
    if (chartInstance) registerChartRef(kpi, chartInstance)
    return () => registerChartRef(kpi, null)
  }, [kpi, chartInstance, registerChartRef])

  const prepared = useMemo(() => {
    if (!rows?.length) return null

    const firstRow = rows[0] || {}
    const markets = Object.keys(firstRow).filter((k) => k !== 'endTime' && k !== 'Market')
    const labels = rows.map((r) => r.endTime)

    let min = Infinity
    let max = -Infinity

    const datasets = markets.map((market) => {
      const color = chartConfig?.[market]?.[1] ?? '#666'
      const hidden = !(chartConfig?.[market]?.[0] ?? true)

      const points = rows.map((r, i) => {
        const y = toNumberOrNull(r[market])
        if (y !== null && !hidden) {
          if (y < min) min = y
          if (y > max) max = y
        }
        return { x: i, y }
      })

      return {
        label: market,
        data: points,
        borderColor: color,
        backgroundColor: color,
        hidden,
        borderWidth: 2,
        tension: 0.25,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHitRadius: 10,
        fill: false,
        spanGaps: true
      }
    })

    if (min === Infinity || max === -Infinity) {
      min = 0
      max = 1
    }

    return { labels, datasets, yMin: min, yMax: max }
  }, [rows, chartConfig])

  useEffect(() => {
    const chart = chartInstance
    if (!chart) return
    let isMounted = true

    if (!syncedXRange) {
      isApplyingSyncRef.current = true
      try {
        const fullMin = 0
        const fullMax = Math.max(0, (prepared?.labels?.length ?? 1) - 1)

        if (typeof chart.resetZoom === 'function') {
          try {
            chart.resetZoom()
          } catch (_) {
            // ignore
          }
        }

        if (!chart.options.scales) chart.options.scales = {}
        if (!chart.options.scales.x) chart.options.scales.x = {}
        chart.options.scales.x.min = fullMin
        chart.options.scales.x.max = fullMax

        // Check if chart and canvas are still valid before updating
        if (chart.canvas && chart.canvas.ownerDocument) {
          chart.update('none')
        }
      } finally {
        requestAnimationFrame(() => {
          if (isMounted) {
            isApplyingSyncRef.current = false
          }
        })
      }
      return () => {
        isMounted = false
      }
    }

    const { min, max } = syncedXRange
    if (!Number.isFinite(min) || !Number.isFinite(max)) return

    const currentMin = chart.scales?.x?.min
    const currentMax = chart.scales?.x?.max
    if (Math.abs((currentMin ?? 0) - min) < 1e-6 && Math.abs((currentMax ?? 0) - max) < 1e-6) return

    isApplyingSyncRef.current = true
    try {
      const maxAllowed = (prepared?.labels?.length ?? 1) - 1
      const clampedMin = Math.max(0, Math.min(min, maxAllowed))
      const clampedMax = Math.max(0, Math.min(max, maxAllowed))

      if (!chart.options.scales) chart.options.scales = {}
      if (!chart.options.scales.x) chart.options.scales.x = {}
      chart.options.scales.x.min = clampedMin
      chart.options.scales.x.max = clampedMax
      // Check if chart and canvas are still valid before updating
      if (chart.canvas && chart.canvas.ownerDocument) {
        chart.update('none')
      }
    } finally {
      requestAnimationFrame(() => {
        if (isMounted) {
          isApplyingSyncRef.current = false
        }
      })
    }
    return () => {
      isMounted = false
    }
  }, [chartInstance, syncedXRange, prepared])

  const options = useMemo(() => {
    if (!prepared) return {}

    const { yMin, yMax, labels } = prepared
    const pad = (yMax - yMin) * 0.05 || 1

    const pushXRangeUp = (chart) => {
      if (isApplyingSyncRef.current) return
      const xScale = chart?.scales?.x
      if (!xScale) return

      const rawMin = xScale.min
      const rawMax = xScale.max
      if (!Number.isFinite(rawMin) || !Number.isFinite(rawMax)) return

      const minAllowed = 0
      const maxAllowed = (labels?.length ?? 1) - 1
      let min = Math.max(minAllowed, Math.min(rawMin, maxAllowed))
      let max = Math.max(minAllowed, Math.min(rawMax, maxAllowed))
      if (max < min) {
        const t = min
        min = max
        max = t
      }

      if (max - min < 1) {
        const center = Math.round((min + max) / 2)
        min = center
        max = center + 1
        if (max > maxAllowed) {
          max = maxAllowed
          min = Math.max(minAllowed, maxAllowed - 1)
        }
      }

      onXRangeChange({ min, max })
    }

    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      normalized: true,
      layout: {
        padding: { left: 0, right: 0, top: 0, bottom: 0 }
      },
      events: ['mousemove', 'mouseout', 'click', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup'],
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          enabled: true,
          mode: 'index',
          intersect: false,
          position: 'nearest'
        },
        decimation: {
          enabled: true,
          algorithm: 'lttb',
          samples: 500
        },
        zoom: enableZoom
          ? {
              limits: {
                x: { min: 'original', max: 'original', minRange: 1 },
                y: { min: 'original', max: 'original' }
              },
              pan: {
                enabled: true,
                mode: 'x',
                modifierKey: 'ctrl',
                onPanComplete: ({ chart }) => pushXRangeUp(chart)
              },
              zoom: {
                mode: 'x',
                wheel: { enabled: false },
                pinch: { enabled: true },
                drag: {
                  enabled: true,
                  backgroundColor: 'rgba(135,206,250,0.15)',
                  borderColor: 'rgba(70,130,180,0.7)',
                  borderWidth: 1,
                  threshold: 5
                },
                onZoomComplete: ({ chart }) => pushXRangeUp(chart)
              }
            }
          : undefined
      },
      scales: {
        x: {
          type: 'category',
          display: true,
          offset: false,
          grid: {
            display: true,
            drawOnChartArea: true,
            color: '#e0e0e0',
            lineWidth: 1
          },
          ticks: {
            display: showXAxis,
            autoSkip: offsetValue > 0 ? false : true,
            maxRotation: 0,
            maxTicksLimit: offsetValue > 0 ? rows?.length || 100 : 12,
            font: { size: 11 }
          },
          border: {
            display: false,
            width: 0
          }
        },
        y: {
          type: 'linear',
          display: true,
          min: yMin - pad,
          max: yMax + pad,
          grid: {
            display: true,
            drawOnChartArea: true,
            color: '#e0e0e0',
            lineWidth: 1
          },
          ticks: {
            display: true,
            maxTicksLimit: 5,
            font: { size: 11 }
          },
          title: {
            display: true,
            text: kpi,
            font: { size: 12, weight: 'bold' }
          },
          border: {
            display: false,
            width: 0
          },
          beginAtZero: false,
          afterFit: (axis) => {
            axis.width = Y_AXIS_WIDTH
          }
        }
      }
    }
  }, [prepared, enableZoom, showXAxis, kpi, onXRangeChange, offsetValue, rows])

  const onClickCapture = useCallback(
    (e) => {
      const now = Date.now()
      const x = e.clientX ?? 0
      const y = e.clientY ?? 0
      const prev = dblClickStateRef.current
      const dt = now - prev.t
      const dx = Math.abs(x - prev.x)
      const dy = Math.abs(y - prev.y)

      if (dt > 0 && dt < 350 && dx < 10 && dy < 10) {
        e.preventDefault?.()
        e.stopPropagation?.()
        dblClickStateRef.current = { t: 0, x: 0, y: 0 }
        onRequestResetAll()
        return
      }

      dblClickStateRef.current = { t: now, x, y }
    },
    [onRequestResetAll]
  )

  const dblClickStateRef = useRef({ t: 0, x: 0, y: 0 })

  const requestResetAll = useCallback(() => {
    onRequestResetAll()
  }, [onRequestResetAll])

  useEffect(() => {
    const canvas = chartInstance?.canvas
    if (!canvas) return

    const handler = (e) => {
      e.preventDefault?.()
      requestResetAll()
    }

    canvas.addEventListener('dblclick', handler, { capture: true })
    return () => canvas.removeEventListener('dblclick', handler, { capture: true })
  }, [chartInstance, requestResetAll])

  const clickStateRef = useRef({ lastTs: 0, lastX: 0, lastY: 0 })
  useEffect(() => {
    const canvas = chartInstance?.canvas
    if (!canvas) return

    const thresholdMs = 320
    const thresholdPx = 6

    const handler = (e) => {
      const now = Date.now()
      const x = e.clientX ?? 0
      const y = e.clientY ?? 0

      const st = clickStateRef.current
      const dt = now - st.lastTs
      const dx = Math.abs(x - st.lastX)
      const dy = Math.abs(y - st.lastY)

      if (dt > 0 && dt < thresholdMs && dx < thresholdPx && dy < thresholdPx) {
        e.preventDefault?.()
        requestResetAll()
        clickStateRef.current = { lastTs: 0, lastX: 0, lastY: 0 }
        return
      }

      clickStateRef.current = { lastTs: now, lastX: x, lastY: y }
    }

    canvas.addEventListener('click', handler, { capture: true })
    return () => canvas.removeEventListener('click', handler, { capture: true })
  }, [chartInstance, requestResetAll])

  useEffect(() => {
    if (!enableZoom) return
    const canvas = chartInstance?.canvas
    if (!canvas) return

    const handler = (e) => {
      e.preventDefault?.()
    }

    canvas.addEventListener('wheel', handler, { passive: false })
    return () => canvas.removeEventListener('wheel', handler)
  }, [chartInstance, enableZoom])

  if (!prepared) return null

  const handleContextMenu = useCallback(
    (e) => {
      e.preventDefault()
      let pointData = null

      if (chartInstance && prepared) {
        // Find the single nearest point to where the user clicked
        const elements = chartInstance.getElementsAtEventForMode(e.nativeEvent, 'nearest', { intersect: false }, true)

        if (elements && elements.length > 0) {
          const nearestElement = elements[0]
          const dataIndex = nearestElement.index
          const clickedDatasetIndex = nearestElement.datasetIndex

          // Get the exact value of the line the user targeted
          const clickedYValue = prepared.datasets[clickedDatasetIndex].data[dataIndex].y

          const overlappingMarkets = []
          const overlappingValues = []

          // Loop through all datasets to find any that perfectly overlap at this point
          prepared.datasets.forEach((dataset) => {
            // Skip hidden lines
            if (dataset.hidden) return

            const pointYValue = dataset.data[dataIndex].y

            // If this market has the exact same value at this timestamp, it's overlapping
            if (pointYValue === clickedYValue) {
              overlappingMarkets.push(dataset.label)
              overlappingValues.push(pointYValue)
            }
          })

          pointData = {
            kpi: kpi,
            timestamp: prepared.labels[dataIndex],
            markets: overlappingMarkets, // Will contain 1 if alone, or 2+ if overlapped
            values: overlappingValues
          }
        }
      }

      // Pass the event and the extracted data back to the parent
      onContextMenu(e, pointData)
    },
    [chartInstance, prepared, kpi, onContextMenu]
  )

  return (
    <div
      style={{ width: '100%', height: heightPx }}
      onContextMenu={handleContextMenu}
      onClickCapture={onClickCapture}
      onDoubleClick={requestResetAll}
      onDoubleClickCapture={requestResetAll}
    >
      <Line
        ref={setLineRef}
        data={{ labels: prepared.labels, datasets: prepared.datasets }}
        options={options}
        plugins={[integerXTicksPlugin]}
      />
    </div>
  )
})

function KPICharts(props) {
  const {
    selected_market_kpis,
    selected_markets,
    chartFilterFlag,
    newViewLoaded,
    homeTimeFrame,
    homeTimeInterval,
    vendor,
    network,
    region,
    // refreshFormat,
    setChartFilterFlag,
    buttonClicked,
    setButtonClicked
  } = props
  const history = useHistory()
  const [chartData, setChartData] = useState([])
  const [originalChartData, setOriginalChartData] = useState([])
  const [chartConfig, setChartConfig] = useState({})
  // const [millisecondsCounter, setMillisecondsCounter] = useState('0')
  const [isLoading, setIsLoading] = useState(false)

  const [context, setContext] = useState(false)
  const [xpath, setXpath] = useState(0)
  const [ypath, setYpath] = useState(0)
  const [subMenuXpath, setSubMenuXpath] = useState(0)
  const [subMenuYpath, setSubMenuYpath] = useState(0)
  const [showContextMenuOption, setShowContextMenuOption] = useState(false)
  const [selectedContextMarketValue, setSelectedContextMarketValue] = useState('')
  const [showOffSetOptions, setShowOffSetOptions] = useState(false)
  const [selectedOffSet, setSelectedOffSet] = useState('0')
  const [max_date, setMaxDate] = useState(null)
  const [rightClickData, setRightClickData] = useState(null)
  const [renderEnbRow, setRenderEnbRow] = useState(false)

  // const refreshTimerRef = useRef(0)
  const [syncedXRange, setSyncedXRange] = useState(null)
  const chartRegistryRef = useRef(new Map())
  const isApplyingChangesRef = useRef(false)
  const isFetchingRef = useRef(false)
  const isInitialMountRef = useRef(true)

  const hasSelectedFilters = (selected_market_kpis?.length ?? 0) > 0 && (selected_markets?.length ?? 0) > 0

  const offSetOptions = [
    { label: 'All', value: '0' },
    { label: '1 Min', value: '1' },
    { label: '2 Min', value: '2' },
    { label: '3 Min', value: '3' },
    { label: '4 Min', value: '4' },
    { label: '5 Min', value: '5' }
  ]

  const fetchChartData = useCallback(async () => {
    // Prevent concurrent API calls
    if (isFetchingRef.current) {
      // eslint-disable-next-line no-console
      console.log('KPICharts: Fetch already in progress, skipping duplicate call')
      return
    }
    if (
      selected_market_kpis.length > 0 &&
      selected_markets.length > 0 &&
      window.location.href.match('anpdHome') !== null
    ) {
      isFetchingRef.current = true
      setIsLoading(true)
      try {
        const { startTime, endTime } = getStartAndEndTime(homeTimeFrame, homeTimeInterval)
        const requestBody = {
          markets: selected_markets,
          kpis: selected_market_kpis,
          startDate: startTime + ':00.000',
          endDate: endTime + ':00.000'
        }
        const res = await fetchHomeChartData(requestBody, API_Config[vendor].homeKpiChartUrl, network)
        setOriginalChartData(res)
        setShowOffSetOptions(true)
        setSelectedOffSet('0') // Reset to "All" when new data loads
        setMaxDate(null) // Reset max_date for new data

        let data = []
        const chartConfig = {}
        try {
          data = res
        } catch (e) {
          data = []
        }

        if (data.length > 0) {
          const eachResponseObj = data[0]
          if (eachResponseObj.data.length > 0) {
            Object.keys(eachResponseObj['data'][0]).forEach((market, index) => {
              if (market && market !== 'endTime' && market !== 'Market') {
                const color = chartColors[index] ? chartColors[index] : '#' + Math.random().toString(16).substr(-6)
                chartConfig[market] = [true, color]
              }
            })
          }
        }

        setChartData(data)
        setChartConfig(chartConfig)
        // Reset buttonClicked state after data is loaded
        if (buttonClicked && setButtonClicked) {
          setButtonClicked(false)
        }
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('KPICharts: Error fetching chart data:', error)
        // Reset buttonClicked state even on error
        if (buttonClicked && setButtonClicked) {
          setButtonClicked(false)
        }
      } finally {
        setIsLoading(false)
        isFetchingRef.current = false
      }
    } else {
      isFetchingRef.current = false
    }
  }, [
    selected_market_kpis,
    selected_markets,
    homeTimeFrame,
    homeTimeInterval,
    vendor,
    network,
    buttonClicked,
    setButtonClicked
  ])

  useEffect(() => {
    if (
      chartFilterFlag &&
      selected_market_kpis.length > 0 &&
      selected_markets.length > 0 &&
      window.location.href.match('anpdHome') !== null
    ) {
      isApplyingChangesRef.current = true
      // clearTimeout(refreshTimerRef.current)
      // refreshTimerRef.current = 0
      fetchChartData()
      setChartFilterFlag(false)
      // Reset flag after a brief delay to allow other effects to see it
      setTimeout(() => {
        isApplyingChangesRef.current = false
      }, 100)
    } else if (chartFilterFlag) {
      setChartData([])
      setChartConfig([])
      setChartFilterFlag(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartFilterFlag, fetchChartData, setChartFilterFlag])

  // Trigger API call when markets or KPIs change (without views)
  // Skip if chartFilterFlag just handled the update
  useEffect(() => {
    // Don't trigger if Apply button is handling it
    if (isApplyingChangesRef.current) return
    // Debounce to prevent racing with other useEffects
    const timerId = setTimeout(() => {
      if (
        selected_market_kpis.length > 0 &&
        selected_markets.length > 0 &&
        window.location.href.match('anpdHome') !== null
      ) {
        // clearTimeout(refreshTimerRef.current)
        // refreshTimerRef.current = 0
        fetchChartData()
      } else if (selected_market_kpis.length === 0 || selected_markets.length === 0) {
        setChartData([])
        setChartConfig({})
      }
    }, 100)
    return () => clearTimeout(timerId)
  }, [selected_market_kpis, selected_markets, fetchChartData])

  useEffect(() => {
    if (newViewLoaded) {
      // clearTimeout(refreshTimerRef.current)
      // refreshTimerRef.current = 0
      setChartData([])
      setChartConfig({})
      if (selected_market_kpis.length > 0 && selected_markets.length > 0) {
        fetchChartData()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newViewLoaded])

  useEffect(() => {
    // clearTimeout(refreshTimerRef.current)
    // refreshTimerRef.current = 0
    setChartData([])
    setChartConfig({})
    if (
      selected_market_kpis.length > 0 &&
      selected_markets.length > 0 &&
      window.location.href.match('anpdHome') !== null
    ) {
      fetchChartData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, network])

  const prevRefreshTrigger = useRef(props.refreshTrigger)
  useEffect(() => {
    if (props.refreshTrigger !== prevRefreshTrigger.current) {
      prevRefreshTrigger.current = props.refreshTrigger
      if (
        selected_market_kpis.length > 0 &&
        selected_markets.length > 0 &&
        window.location.href.match('anpdHome') !== null
      ) {
        fetchChartData()
      }
    }
  }, [props.refreshTrigger, selected_market_kpis, selected_markets, fetchChartData])

  const handleMarketClick = (kpi) => {
    const newChartConfig = { ...chartConfig }
    newChartConfig[kpi][0] = !newChartConfig[kpi][0]
    setChartConfig(newChartConfig)
  }

  const contextSeltectedMarket = (e, market) => {
    const textContent = e?.currentTarget?.textContent || ''

    // Check if the user clicked a KPI Drilldown option and determine target screen
    if (textContent.indexOf('KPI Drilldown') !== -1) {
      setRenderEnbRow(true)
    } else {
      setRenderEnbRow(false)
    }

    setShowContextMenuOption(true)
    setSelectedContextMarketValue(market)
    setSubMenuXpath(e.currentTarget.getBoundingClientRect().x)
    setSubMenuYpath(e.currentTarget.getBoundingClientRect().y)
  }

  const subContextMenuLeave = () => {
    setTimeout(() => {
      setContext(false)
      setShowContextMenuOption(false)
    }, 200)
  }

  const contextMenuLeave = () => {
    setTimeout(() => {
      if (!showContextMenuOption) {
        setContext(false)
      }
    }, 200)
  }

  // Shared helper: extract bare market ID from any format ("70/5/Name", "70.*.*.*", "70")
  const extractMarketIds = (marketArray) =>
    marketArray.map((mv) => String(mv).trim().split('.')[0].split('/')[0].trim()).join(',')

  const onContextClick = useCallback(
    (value) => {
      const marketArray = Array.isArray(selectedContextMarketValue)
        ? selectedContextMarketValue
        : [selectedContextMarketValue]

      localStorage.setItem('chartGotoMarket', JSON.stringify({ market: extractMarketIds(marketArray) }))
      localStorage.setItem('chartGotoNetwork', network)
      localStorage.setItem('dontLoadDefaultView', 'true')

      setContext(false)
      setShowContextMenuOption(false)

      dropByCacheKey(value)
      setTimeout(() => {
        history?.push({
          pathname: value,
          state: { dontLoadDefaultView: true }
        })
      }, 1000)
    },
    [selectedContextMarketValue, network, history]
  )

  const handleSpecificDrilldown = useCallback(
    (screen, kpi, marketValues) => {
      const kpiList = [
        'LM 5G SA RRC Att #',
        'LM 5G SA RRC SF %',
        'LM Registration Success cnt amf',
        'AMF Paging Fail #',
        'LM RRC Setup Complete cnt gnb',
        'LM 5G SA RRC SF #',
        'LM Paging Failure cnt amf',
        'LM 5G SA Bearer Att #',
        'LM 5G SA Bearer Release #',
        'LM GNB UE DL Throughput #'
      ]
      const marketArray = Array.isArray(marketValues) ? marketValues : [marketValues]

      localStorage.setItem('chartGotoMarket', JSON.stringify({ market: extractMarketIds(marketArray) }))
      localStorage.setItem('chartGotoNetwork', network)
      localStorage.setItem('dontLoadDefaultView', 'true')
      // localStorage.setItem('kpiQueryDrillDownMkt', kpi.replace(/^LM\s*/, ''))
      localStorage.setItem(
        'kpiQueryDrillDownMkt',
        kpiList.includes(kpi) ? kpi.replace(/^LM\s*/, '') + ' VZW' : kpi.replace(/^LM\s*/, '')
      )

      setContext(false)
      setShowContextMenuOption(false)

      dropByCacheKey(`/${screen}`)
      setTimeout(() => {
        history?.push({
          pathname: `/${screen}`,
          state: { dontLoadDefaultView: true }
        })
      }, 3000)
    },
    [network, history]
  )

  const handleKPIDrillDownContextOptions = useCallback(
    (gotoScreen, marketValues) => {
      // Ensure it's an array
      const marketArray = Array.isArray(marketValues) ? marketValues : [marketValues]

      // Map through each market, format it, and join with commas
      const displayLabel = marketArray.map((m) => formatMarketDisplay(m)).join(', ')

      const vendorDrillDownKPIs = ANPDDrillDownMarketChart

      const currentKPIs = rightClickData?.kpi ? [rightClickData.kpi] : selected_market_kpis

      const enableDrillDown = vendorDrillDownKPIs.filter((kpi) => {
        return currentKPIs.includes(kpi)
      })

      const uniqueDrillDownKPIs = [...new Set(enableDrillDown)]

      if (uniqueDrillDownKPIs.length === 1) {
        const selectedScreen = gotoScreen === 'ANPD Statistics' ? 'anpdStatistics' : 'anpdQuery'
        const kpiName = uniqueDrillDownKPIs[0]
        // Disable drilldown if KPI name contains '%'
        const isDisabled = kpiName.includes('%')

        return (
          <div
            // key={'kpi' + gotoScreen + 'contextOption'}
            key={'kpi' + gotoScreen.replace(/\s+/g, '') + 'contextOption'}
            className='menuElement'
            style={{
              opacity: isDisabled ? 0.5 : 1,
              cursor: isDisabled ? 'not-allowed' : 'pointer',
              pointerEvents: isDisabled ? 'none' : 'auto'
            }}
            id={'kpiDrilldown' + gotoScreen.replace(/\s+/g, '').trim() + 'contextOption'}
            title={isDisabled ? 'Drilldown not available for percentage KPIs' : ''}
            onClick={isDisabled ? undefined : () => handleSpecificDrilldown(selectedScreen, kpiName, marketValues)}
          >
            {`${kpiName} KPI Drilldown to ${gotoScreen} ${displayLabel}`}{' '}
          </div>
        )
      }

      return null
    },
    [vendor, rightClickData, selected_market_kpis, contextSeltectedMarket, handleSpecificDrilldown, network]
  )

  const onLineRightClick = (e, pointData) => {
    e.preventDefault()
    setContext(true)
    setRightClickData(pointData || null)
    setXpath(e.pageX)
    setYpath(e.pageY)
  }

  const mouseEnter = () => {
    // Keep context menu open when hovering submenu
  }

  const getTimeDiff = (t1, t2, value) => {
    let d1 = (Number(t1.split(':')[0]) % 12) * 60 + Number(t1.split(':')[1])
    let d2 = (Number(t2.split(':')[0]) % 12) * 60 + Number(t2.split(':')[1])
    return d2 - d1 >= value
  }

  const findTimeThreshold = () => {
    let max_date = new Date()
    let d1 = new Date()

    max_date.setHours(originalChartData[0].data[0].endTime.split(':')[0])
    max_date.setMinutes(originalChartData[0].data[0].endTime.split(':')[1])
    originalChartData.map(({ data }, i) => {
      data.map((obj) => {
        d1 = new Date()
        d1.setHours(obj.endTime.split(':')[0])
        d1.setMinutes(obj.endTime.split(':')[1])
        if (d1.getTime() > max_date.getTime()) {
          max_date = d1
        }
      })
    })
    return max_date
  }

  const offSetHandler = (value) => {
    setSelectedOffSet(value)
    // If "All" is selected (value = '0'), show original unfiltered data
    if (value === '0') {
      // Reset zoom state
      setSyncedXRange(null)
      // Reset all chart instances
      chartRegistryRef.current.forEach((chart) => {
        if (chart && chart.canvas && chart.canvas.ownerDocument && typeof chart.resetZoom === 'function') {
          try {
            chart.resetZoom()
          } catch (_) {
            // ignore
          }
        }
      })
      // Set original unfiltered data
      setChartData(originalChartData)
      return
    }
    const offsetValue = Number(value)
    let newChartData = []
    // Sample data at intervals: keep every Nth point where N = offsetValue
    originalChartData.map((obj, i) => {
      // Filter to keep only every Nth data point (e.g., every 2nd for 2min offset)
      let filteredData = obj.data.filter((dataPoint, index) => {
        return index % offsetValue === 0
      })
      newChartData[i] = {
        data: filteredData,
        kpi: obj.kpi
      }
    })
    // Reset zoom state when offset changes so charts display all new filtered data
    setSyncedXRange(null)
    // Reset all chart instances to show full range
    chartRegistryRef.current.forEach((chart) => {
      if (chart && chart.canvas && chart.canvas.ownerDocument && typeof chart.resetZoom === 'function') {
        try {
          chart.resetZoom()
        } catch (_) {
          // ignore
        }
      }
    })
    setChartData(newChartData)
  }

  const registerChartRef = useCallback((kpi, chartInstance) => {
    if (chartInstance) {
      chartRegistryRef.current.set(kpi, chartInstance)
    } else {
      chartRegistryRef.current.delete(kpi)
    }
  }, [])

  const handleXRangeChange = useCallback((newRange) => {
    setSyncedXRange(newRange)
  }, [])

  const handleRequestResetAll = useCallback(() => {
    setSyncedXRange(null)
    chartRegistryRef.current.forEach((chart) => {
      if (chart && chart.canvas && chart.canvas.ownerDocument && typeof chart.resetZoom === 'function') {
        try {
          chart.resetZoom()
        } catch (_) {
          // ignore
        }
      }
    })
  }, [])

  if (!hasSelectedFilters) {
    return (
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
        Select Market Trend KPIs in Configure Tab
      </div>
    )
  }

  if (buttonClicked || isLoading) {
    return (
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
        Loading...
      </div>
    )
  }

  if (chartData?.length === 0) {
    return (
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
        No chart data available
      </div>
    )
  }

  const chartHeightPx = chartData?.length > 0 ? `${100 / chartData?.length}%` : '100px'

  return (
    <div style={{ userSelect: 'none', width: '100%', height: '100%', display: 'flex' }}>
      <div style={{ display: 'flex', width: 'inherit', flexDirection: 'column', padding: '1px' }}>
        {showOffSetOptions && (
          <div style={{ margin: '7px' }} id='ToggleGroup'>
            <Label className='text-md' style={{ margin: '7px', textAlign: 'center' }}>
              Offset
            </Label>
            <ToggleGroup.Root type='single' onValueChange={(value) => offSetHandler(value)} style={{ display: 'flex' }}>
              {offSetOptions?.map((option, i) => {
                let val = `${option.value}`
                return (
                  <ToggleGroup.Item
                    id='ToggleGroupItem'
                    value={val}
                    key={i}
                    data-state={val === selectedOffSet ? 'on' : 'off'}
                  >
                    {option.label}
                  </ToggleGroup.Item>
                )
              })}
            </ToggleGroup.Root>
          </div>
        )}
        <div style={{ float: 'left', width: '100%', height: '100%', marginLeft: '5px', scrollBehavior: 'smooth' }}>
          {chartData?.length > 0 &&
            chartData?.map((eachKpi, index) => {
              return (
                <KPIChartJS
                  key={eachKpi['kpi']}
                  kpi={eachKpi['kpi']}
                  rows={eachKpi['data']}
                  chartConfig={chartConfig}
                  showXAxis={index === chartData?.length - 1}
                  enableZoom={true}
                  onContextMenu={onLineRightClick}
                  heightPx={chartHeightPx}
                  syncedXRange={syncedXRange}
                  onXRangeChange={handleXRangeChange}
                  registerChartRef={registerChartRef}
                  onRequestResetAll={handleRequestResetAll}
                  offsetValue={Number(selectedOffSet)}
                />
              )
            })}
          <div>
            {context && (
              <div
                style={{
                  top: ypath,
                  left: xpath,
                  background: 'white',
                  position: 'fixed',
                  zIndex: 9999
                }}
                className='rightClick'
                onMouseLeave={contextMenuLeave}
                id='mktChartContextMenu'
              >
                <div>
                  {rightClickData && rightClickData.markets && rightClickData.markets.length > 0 ? (
                    <>
                      {/* These will only render if the KPI is in the vendor's drilldown list */}
                      {/* {handleKPIDrillDownContextOptions('ANPD Query', rightClickData.markets)} */}
                      {handleKPIDrillDownContextOptions('ANPD Statistics', rightClickData.markets)}

                      <div
                        key={rightClickData.markets}
                        className='menuElement'
                        onClick={(e) => contextSeltectedMarket(e, rightClickData.markets)}
                      >
                        {`Go to Market ` + rightClickData.markets?.join(', ') + ` in`}
                        <span style={{ marginLeft: '12px' }}>{`>`}</span>
                      </div>
                    </>
                  ) : (
                    // Fallback if they right click empty space on the chart
                    Object.entries(chartConfig).map((market) => {
                      if (market[1][0] === false) {
                        return null
                      } else {
                        return (
                          <div
                            key={market[0]}
                            className='menuElement'
                            onClick={(e) => contextSeltectedMarket(e, market[0])}
                          >
                            {`Go to Market ` + market[0] + ` in`}
                            <span style={{ marginLeft: '12px' }}>{`>`}</span>
                          </div>
                        )
                      }
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {!renderEnbRow && showContextMenuOption && (
            <div
              style={{
                top: subMenuYpath + 10,
                left: subMenuXpath + 145,
                background: 'white',
                position: 'fixed',
                zIndex: 10000
              }}
              className='rightSubContextClick'
              onMouseLeave={subContextMenuLeave}
              onMouseEnter={mouseEnter}
            >
              <div className='menuElement' onClick={() => onContextClick('/anpdQuery')}>
                ANPD Query Screen
              </div>
              <div className='menuElement' onClick={() => onContextClick('/anpdStatistics')}>
                ANPD Statistics Screen
              </div>
              <div className='menuElement' onClick={() => onContextClick('/anpdMap')}>
                ANPD Map Screen
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{ float: 'right', width: '6%' }}>
        <div>
          {Object.entries(chartConfig).map((market, index) => {
            return (
              <div
                key={market[0] + index}
                style={{ cursor: 'pointer', margin: '0px 7px' }}
                onClick={(e) => handleMarketClick(market[0], index)}
              >
                <div
                  style={{
                    borderRadius: '50%',
                    width: '8px',
                    height: '8px',
                    backgroundColor: market[1][0] ? market[1][1] : '#caca',
                    display: 'inline-block',
                    marginRight: '5px'
                  }}
                >
                  {' '}
                </div>
                <span
                  style={{ color: market[1][0] ? '#000' : '#caca', fontSize: '12px', fontFamily: 'proximaNovaBold' }}
                >
                  {market[0]}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

const mapStateToProps = (state) => {
  return {
    selected_market_kpis: state.HomeReducer.selected_market_kpis,
    selected_markets: state.HomeReducer.selected_markets,
    chartFilterFlag: state.HomeReducer.chartFilterFlag,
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

export default connect(mapStateToProps, mapDispatchToProps)(KPICharts)
