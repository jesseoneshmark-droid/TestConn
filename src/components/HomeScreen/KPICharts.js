/* eslint-disable react/prop-types */
import React, { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS } from 'chart.js/auto'
import zoomPlugin from 'chartjs-plugin-zoom'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'
import { dropByCacheKey } from 'react-router-cache-route'

import { fetchHomeChartData, fetchDmcKpiChartData } from '../../api/actions'
import { setChartFilterFlag } from '../../store/actions/HomeActions'
import './customTooltips.css'
import { API_Config } from '../../config/APIConfig'
import { getStartAndEndTime } from '../../Utils/CommonUtils'
import '../../css/ToggleGroup.css'
import {
  calculateThresholdBreached,
  getMarketTrendThresholds,
  getThresholdConditions,
  getThresholdForMarket
} from './marketTrendThresholdService'
import {
  ECDSDrillDownKPIMarketChart4G,
  MNIDrillDownKPIMarketChart4G,
  ECDSDrillDownKPIMarketChart5G,
  MNIDrillDownKPIMarketChart5G
} from '../../../src/Constants'

ChartJS.register(zoomPlugin)

const Y_AXIS_WIDTH = 72 // fixed y-axis width so all charts align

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

function getChartFromRef(ref) {
  // react-chartjs-2 can expose the Chart instance directly or under `.chart`
  if (!ref) return null
  return ref.chart ? ref.chart : ref
}

/**
 * KPI chart (Chart.js + zoom)
 * - Zoom sync: when any chart zooms on X, apply same X range to all charts.
 * - Reset all: double-click resets zoom across all charts.
 * - X axis labels shown only for bottom chart.
 */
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
  thresholds
}) {
  const rawLineRef = useRef(null) // what react-chartjs-2 gives us
  const [chartInstance, setChartInstance] = useState(null) // actual Chart.js instance
  const isApplyingSyncRef = useRef(false)

  // Use a callback ref so we can reliably react when react-chartjs-2 recreates the canvas/chart
  const setLineRef = useCallback((instance) => {
    rawLineRef.current = instance
    setChartInstance(getChartFromRef(instance))
  }, [])

  // When zoomed in to a small x-range, Chart.js (linear scale) can generate fractional ticks and auto-skip everything.
  // This plugin forces integer ticks for small ranges so time labels remain visible.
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
        // Only force integer ticks when zoomed in close enough (avoids huge tick arrays when zoomed out)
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

  // Watermark plugin to display KPI name as background text
  const kpiWatermarkPlugin = useMemo(() => {
    return {
      id: 'kpiWatermark',
      afterDraw(chart) {
        const ctx = chart.ctx
        const { width, height } = chart
        const chartArea = chart.chartArea

        ctx.save()

        // Calculate responsive font size based on chart height
        // Smaller charts get smaller text to prevent overflow
        const chartHeight = chartArea.bottom - chartArea.top
        const chartWidth = chartArea.right - chartArea.left
        const availableSpace = Math.min(chartWidth, chartHeight)

        // Font size scales from 16px (small charts) to 36px (large charts)
        const fontSize = Math.max(16, Math.min(36, availableSpace * 0.15))

        ctx.font = `bold ${fontSize}px sans-serif`
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)'
        ctx.textAlign = 'left'
        ctx.textBaseline = 'top'

        // Position the text in the upper-left corner of the chart area
        ctx.fillText(kpi, chartArea.left + 10, chartArea.top + 10)

        ctx.restore()
      }
    }
  }, [kpi])

  // Register/unregister chart instance in parent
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

    const thresholdLines = markets.reduce((lines, market) => {
      const threshold = getThresholdForMarket(thresholds, market)
      getThresholdConditions(threshold).forEach(({ operator, value }) => {
        if (value < min) min = value
        if (value > max) max = value
        lines.push({
          market,
          operator,
          value,
          breached: calculateThresholdBreached(rows, market, { operator, thresholdValue: value })
        })
      })
      return lines
    }, [])

    thresholdLines.forEach((line) => {
      datasets.push({
        label: `${line.operator === 'LESS_THAN' ? 'Below' : 'Above'} threshold: ${line.market}`,
        data: rows.map((row, index) => ({ x: index, y: line.value })),
        borderColor: line.breached ? '#b00020' : '#303336',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [8, 5],
        pointRadius: 0,
        pointHoverRadius: 0,
        pointHitRadius: 0,
        fill: false,
        spanGaps: true,
        isThresholdLine: true
      })
    })

    if (min === Infinity || max === -Infinity) {
      min = 0
      max = 1
    }

    // Calculate dynamic padding based on data range
    const range = max - min
    const isNearZero = Math.abs(max) < 0.01 && Math.abs(min) < 0.01

    // If range is very small or near zero, use a percentage-based padding
    // Otherwise, use 5-10% padding based on range
    let dynamicMin, dynamicMax
    if (range < 0.0001 || isNearZero) {
      // For near-zero values, use fixed padding
      dynamicMin = min - Math.abs(min) * 0.5 - 0.5
      dynamicMax = max + Math.abs(max) * 0.5 + 0.5
    } else if (range < 1) {
      // For small ranges, use 20% padding
      const pad = Math.max(range * 0.2, 0.01)
      dynamicMin = Math.max(0, min - pad)
      dynamicMax = max + pad
    } else {
      // For normal ranges, use 10% padding
      const pad = range * 0.1
      dynamicMin = Math.max(0, min - pad)
      dynamicMax = max + pad
    }

    return { labels, datasets, thresholdLines, yMin: dynamicMin, yMax: dynamicMax }
  }, [rows, chartConfig, thresholds])

  // Apply synced range whenever it changes
  useEffect(() => {
    const chart = chartInstance
    if (!chart) return

    if (!syncedXRange) {
      // Parent reset applies full domain explicitly, but also support local reset if invoked.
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

        chart.update('none')
      } finally {
        requestAnimationFrame(() => {
          isApplyingSyncRef.current = false
        })
      }
      return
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
      chart.update('none')
    } finally {
      requestAnimationFrame(() => {
        isApplyingSyncRef.current = false
      })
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

      // Ensure at least one index-wide range so you never zoom into "nothing"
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
        padding: {
          right: 20 // Add space for the last label to prevent clipping
        }
      },
      interaction: { mode: 'nearest', intersect: false },
      parsing: { xAxisKey: 'x', yAxisKey: 'y' },

      plugins: {
        legend: { display: false },
        tooltip: {
          position: 'nearest',
          yAlign: 'center',
          // caretSize: 10, // Set the caret length to 10 pixels
          // caretPadding: 15, // Add 5 pixels of padding
          // xAlign: 'right',
          callbacks: {
            title: (items) => {
              const idx = items?.[0]?.parsed?.x
              if (idx === null || idx === undefined) return ''
              return labels?.[idx] ?? ''
            },
            label: (ctx) => {
              const v = ctx.parsed.y
              const pretty = v === null || v === undefined ? '—' : new Intl.NumberFormat().format(v)
              return `${ctx.dataset.label}: ${kpi}  ${pretty}`
            }
          }
        },
        decimation: { enabled: true, algorithm: 'lttb', samples: 1200 },
        zoom: enableZoom
          ? {
              pan: { enabled: true, mode: 'x' },
              limits: {
                // Prevent zooming out beyond the initial full range, and in beyond 1 index.
                x: { min: 0, max: labels.length - 1, minRange: 1 },
                y: { min: 'original', max: 'original' }
              },
              zoom: {
                mode: 'x',
                wheel: { enabled: false },
                pinch: { enabled: true },
                drag: {
                  enabled: true,
                  backgroundColor: 'rgba(0,0,0,0.08)',
                  borderColor: 'rgba(0,0,0,0.25)',
                  borderWidth: 1,
                  threshold: 2
                },
                onZoomComplete: ({ chart }) => pushXRangeUp(chart)
              },
              onPanComplete: ({ chart }) => pushXRangeUp(chart)
            }
          : undefined
      },
      scales: {
        x: {
          type: 'linear',
          display: true, // Always render the axis area
          ticks: {
            display: showXAxis, // But only show labels for the bottom chart
            autoSkip: true,
            maxTicksLimit: 10,
            maxRotation: 0,
            callback: (value, index, ticks) => {
              const i = Math.round(value)
              const prev = ticks?.[index - 1]
              if (prev) {
                const pi = Math.round(prev.value)
                if (pi === i) return ''
              }
              return labels?.[i] ?? ''
            }
          },
          grid: {
            display: true, // Always show vertical grid lines for alignment
            color: '#e0e0e0' // Use same color for all charts
          }
        },
        y: {
          type: 'linear',
          afterFit: (scale) => {
            // Force consistent y-axis width across charts so plot areas align
            scale.width = Y_AXIS_WIDTH
          },
          min: yMin,
          max: yMax,
          ticks: { maxTicksLimit: 6, callback: (v) => new Intl.NumberFormat().format(v) }
        }
      }
    }
  }, [kpi, showXAxis, enableZoom, prepared, onXRangeChange])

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
            // Skip hidden lines and threshold guides
            if (dataset.hidden || dataset.isThresholdLine) return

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

  // Reliable "double click" detector on the wrapper (capture phase).
  // This avoids relying on canvas dblclick, which can be inconsistent across browsers/wrappers.
  const dblClickStateRef = useRef({ t: 0, x: 0, y: 0 })
  const onClickCapture = useCallback(
    (e) => {
      const now = Date.now()
      const x = e.clientX ?? 0
      const y = e.clientY ?? 0
      const prev = dblClickStateRef.current
      const dt = now - prev.t
      const dx = Math.abs(x - prev.x)
      const dy = Math.abs(y - prev.y)

      // Two clicks close together in time and space => treat as double click.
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

  // Robust reset handler (used by multiple listeners)
  const requestResetAll = useCallback(() => {
    onRequestResetAll()
  }, [onRequestResetAll])

  // 1) Native dblclick, attached to the *current canvas* (re-attaches if canvas changes)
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

  // 2) Fallback: detect double-click via two quick clicks (re-attaches if canvas changes)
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
        // Reset state so next double click works reliably
        clickStateRef.current = { lastTs: 0, lastX: 0, lastY: 0 }
        return
      }

      clickStateRef.current = { lastTs: now, lastX: x, lastY: y }
    }

    canvas.addEventListener('click', handler, { capture: true })
    return () => canvas.removeEventListener('click', handler, { capture: true })
  }, [chartInstance, requestResetAll])

  // Prevent the page/container from scrolling while wheel-zooming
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
        plugins={[integerXTicksPlugin, kpiWatermarkPlugin]}
      />
    </div>
  )
})

function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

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
    markets300Enabled,
    MarketOptions,
    marketTrendOffset,
    btriggerAPI,
    refreshFormat,
    setKPIChart,
    buttonClicked,
    setButtonClicked,
    Zoom_TREND,
    currentView,
    history,
    setChartFilterFlag
  } = props
  const [chartData, setChartData] = useState([])
  const [originalChartData, setOriginalChartData] = useState([])
  const [chartConfig, setChartConfig] = useState({})
  const thresholdConfigs = useMemo(
    () => getMarketTrendThresholds(currentView?.view?.marketTrendThresholds, { vendor, technology: network }),
    [currentView?.view?.marketTrendThresholds, vendor, network]
  )
  // const millisecondsCounter = useMemo(() => {
  //   if (refreshFormat === 'twomin') return 2 * 60 * 1000
  //   if (refreshFormat === '5min') return 5 * 60 * 1000
  //   return 0
  // }, [refreshFormat])

  const [context, setContext] = useState(false)
  const [xpath, setXpath] = useState(0)
  const [ypath, setYpath] = useState(0)
  const [subMenuXpath, setSubMenuXpath] = useState(0)
  const [subMenuYpath, setSubMenuYpath] = useState(0)
  const [showContextMenuOption, setShowContextMenuOption] = useState(false)
  const [selectedContextMarketValue, setSelectedContextMarketValue] = useState('')

  const [isApiCalled, setIsApiCalled] = useState(false)

  const rootRef = useRef(null)
  const containerRef = useRef(null)
  const contextMenuRef = useRef(null)
  const subMenuRef = useRef(null)
  // const refreshTimerRef = useRef(0)
  const [containerHeight, setContainerHeight] = useState(0)
  const [layoutHeight, setLayoutHeight] = useState(null)
  const [rightClickData, setRightClickData] = useState(null)
  const [renderEnbRow, setRenderEnbRow] = useState(false)

  const [syncedXRange, setSyncedXRange] = useState(null)

  // Keep a registry of chart instances for a hard reset fallback
  const chartRegistryRef = useRef(new Map())

  const hasSelectedFilters = (selected_market_kpis?.length ?? 0) > 0 && (selected_markets?.length ?? 0) > 0

  const enableZoomAll = useMemo(() => {
    return Zoom_TREND === undefined || Zoom_TREND === null ? true : Boolean(Zoom_TREND)
  }, [Zoom_TREND])

  const globalMaxX = useMemo(() => {
    if (!chartData?.length) return 0
    let maxLen = 0
    chartData.forEach((k) => {
      const len = k?.data?.length ?? 0
      if (len > maxLen) maxLen = len
    })
    return Math.max(0, maxLen - 1)
  }, [chartData])

  const registerChartRef = useCallback((kpi, chartOrNull) => {
    if (!kpi) return
    if (chartOrNull) chartRegistryRef.current.set(kpi, chartOrNull)
    else chartRegistryRef.current.delete(kpi)
  }, [])

  const resetAllZoom = useCallback(() => {
    // Force a true "show all points" reset:
    // 1) Clear any synced range (so charts don't re-apply a stale zoom)
    // 2) Clear zoom plugin internal state via resetZoom()
    // 3) Explicitly set x.min/x.max to the full [0..N-1] domain for every chart and update
    setSyncedXRange(null)

    chartRegistryRef.current.forEach((chart) => {
      if (!chart) return

      const len = chart.data?.labels?.length ?? 0
      const fullMin = 0
      const fullMax = Math.max(0, len - 1)

      // Clear plugin state first
      if (typeof chart.resetZoom === 'function') {
        try {
          chart.resetZoom()
        } catch (_) {
          // ignore
        }
      }

      // Then hard-apply full domain (prevents "partial reset" due to lingering scale state)
      if (!chart.options.scales) chart.options.scales = {}
      if (!chart.options.scales.x) chart.options.scales.x = {}
      chart.options.scales.x.min = fullMin
      chart.options.scales.x.max = fullMax

      chart.update && chart.update('none')
    })
  }, [])

  const onXRangeChange = useCallback(
    (range) => {
      setSyncedXRange((prev) => {
        if (!range) return null
        const clamped = {
          min: Math.max(0, Math.min(range.min, globalMaxX)),
          max: Math.max(0, Math.min(range.max, globalMaxX))
        }
        if (clamped.max < clamped.min) {
          const t = clamped.min
          clamped.min = clamped.max
          clamped.max = t
        }
        // Enforce minimum zoom span (at least 1 index)
        if (clamped.max - clamped.min < 1) {
          const center = Math.round((clamped.min + clamped.max) / 2)
          clamped.min = Math.max(0, Math.min(center, globalMaxX))
          clamped.max = Math.max(0, Math.min(center + 1, globalMaxX))
          if (clamped.max < clamped.min) clamped.max = clamped.min
        }

        if (!prev) return clamped
        if (Math.abs(prev.min - clamped.min) < 1e-6 && Math.abs(prev.max - clamped.max) < 1e-6) return prev
        return clamped
      })
    },
    [globalMaxX]
  )

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const measure = () => {
      const rect = root.getBoundingClientRect?.()
      const top = rect?.top ?? 0

      // Calculate viewport space available
      const viewportAvail = Math.max(200, Math.floor(window.innerHeight - top - 8))

      // Also check parent constraint to prevent overflow
      const parentRect = root.parentElement?.getBoundingClientRect?.()
      const parentH = parentRect?.height
      const parentAvail = parentH && Number.isFinite(parentH) && parentH > 0 ? Math.floor(parentH) : null

      // Use the smaller of viewport or parent to ensure we don't overflow
      const effective = parentAvail ? Math.min(viewportAvail, parentAvail) : viewportAvail

      setLayoutHeight(effective)
      setContainerHeight(effective)
    }

    measure()

    let ro
    let parentRo
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        requestAnimationFrame(() => measure())
      })
      ro.observe(root)

      // Also observe parent for better responsiveness
      if (root.parentElement) {
        parentRo = new ResizeObserver(() => {
          requestAnimationFrame(() => measure())
        })
        parentRo.observe(root.parentElement)
      }
    }

    const handleResize = () => {
      requestAnimationFrame(() => measure())
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
      if (ro) ro.disconnect()
      if (parentRo) parentRo.disconnect()
    }
  }, [])
  const perChartHeightPx = useMemo(() => {
    const count = Math.max(1, chartData.length || 1)

    // Define responsive min/max heights per chart for optimal UX
    const MIN_CHART_HEIGHT = 50 // Minimum readable chart height
    const MAX_CHART_HEIGHT = 250 // Maximum height per chart

    // If container height not measured yet, use a conservative estimate
    // to avoid charts being too large initially
    const estimatedHeight = containerHeight || 400
    const evenSplit = Math.floor((estimatedHeight - 6) / count)

    // Responsive behavior:
    // - Grow with available space up to MAX
    // - Shrink down to MIN, then enable scrolling if needed
    const targetHeight = Math.min(MAX_CHART_HEIGHT, evenSplit)

    // But never go below MIN
    return Math.max(MIN_CHART_HEIGHT, targetHeight)
  }, [containerHeight, chartData.length])

  // const clearRefreshTimer = useCallback(() => {
  //   if (refreshTimerRef.current) {
  //     clearTimeout(refreshTimerRef.current)
  //     refreshTimerRef.current = 0
  //   }
  // }, [])

  const getChartData = useCallback(
    async (marketKpis, markets) => {
      const { startTime } = getStartAndEndTime(homeTimeFrame, homeTimeInterval)
      let { endTime } = getStartAndEndTime(homeTimeFrame, homeTimeInterval)

      if (marketTrendOffset?.value) {
        const offsetMinutes = Number(marketTrendOffset.value)
        if (Number.isFinite(offsetMinutes) && offsetMinutes > 0) {
          const originalEndTime = new Date(endTime.replace(' ', 'T'))
          originalEndTime.setMinutes(originalEndTime.getMinutes() - offsetMinutes)
          const year = originalEndTime.getFullYear()
          const month = String(originalEndTime.getMonth() + 1).padStart(2, '0')
          const day = String(originalEndTime.getDate()).padStart(2, '0')
          const hours = String(originalEndTime.getHours()).padStart(2, '0')
          const minutes = String(originalEndTime.getMinutes()).padStart(2, '0')
          endTime = `${year}-${month}-${day} ${hours}:${minutes}`
        }
      }

      const distinctMarkets = [...new Set(markets)]

      // Group markets by last 2 digits so each group becomes a separate combination string
      let marketCombinations = []
      if (markets300Enabled) {
        const groups = {}
        distinctMarkets.forEach((m) => {
          const key = String(m).slice(-2)
          if (!groups[key]) groups[key] = []
          groups[key].push(m)
        })
        marketCombinations = Object.values(groups).map((group) => group.join('/'))
      }

      const requestBody = {
        markets: distinctMarkets || [],
        kpis: marketKpis,
        startDate: startTime + ':00.000',
        endDate: endTime + ':00.000',
        marketToggle: markets300Enabled || false,
        marketCombinations
      }
      if (!region.includes('_MNI') && vendor === 'MNI') {
        const url = API_Config?.[vendor]?.dmcKpiChartDataUrl
        return await fetchDmcKpiChartData(requestBody, url, network)
      } else {
        const url = API_Config?.[vendor]?.homeKpiChartUrl
        return await fetchHomeChartData(requestBody, url, '_' + network)
      }
    },
    [homeTimeFrame, homeTimeInterval, markets300Enabled, vendor, network]
  )

  const buildChartConfigFromResponse = useCallback((response) => {
    const cfg = {}
    const first = response?.[0]?.data?.[0]
    if (!first) return cfg
    Object.keys(first).forEach((market, index) => {
      if (market !== 'endTime' && market !== 'Market') {
        const color = chartColors[index] ? chartColors[index] : '#' + Math.random().toString(16).slice(-6)
        cfg[market] = [true, color]
      }
    })
    return cfg
  }, [])

  const getTimeDiff = useCallback((t1, t2, value) => {
    const d1 = Number(t1.split(':')[0]) * 60 + Number(t1.split(':')[1])
    const d2 = Number(t2.split(':')[0]) * 60 + Number(t2.split(':')[1])
    return d2 - d1 >= value
  }, [])

  const findTimeThreshold = useCallback((data) => {
    let maxDate = new Date()
    let d1 = new Date()
    if (!data?.length || !data[0]?.data?.length) return maxDate

    maxDate.setHours(data[0].data[0].endTime.split(':')[0])
    maxDate.setMinutes(data[0].data[0].endTime.split(':')[1])

    data.forEach(({ data: rows }) => {
      rows.forEach((obj) => {
        d1 = new Date()
        d1.setHours(obj.endTime.split(':')[0])
        d1.setMinutes(obj.endTime.split(':')[1])
        if (d1.getTime() > maxDate.getTime()) maxDate = d1
      })
    })
    return maxDate
  }, [])

  const applyOffsetToData = useCallback(
    (source, offsetMinutes) => {
      if (!source?.length) return source ?? []
      const threshold = findTimeThreshold(source)
      const thresholdVal = `${threshold.getHours()}:${threshold.getMinutes()}`
      return source.map((obj) => {
        const filtered = obj.data.filter((row) => getTimeDiff(row.endTime, thresholdVal, offsetMinutes))
        return { kpi: obj.kpi, data: filtered }
      })
    },
    [findTimeThreshold, getTimeDiff]
  )

  const setChartDataFromServer = useCallback(async () => {
    if (!hasSelectedFilters) {
      // clearRefreshTimer()
      setChartData([])
      setChartConfig({})
      return
    }

    setIsApiCalled(true)
    try {
      const res = await getChartData(selected_market_kpis, selected_markets)
      setOriginalChartData(res)
      // clearRefreshTimer()
      // if (millisecondsCounter > 0) {
      //   refreshTimerRef.current = setTimeout(() => {
      //     setChartDataFromServer()
      //   }, Number(millisecondsCounter))
      // }

      const cfg = buildChartConfigFromResponse(res)
      const offsetMinutes = marketTrendOffset?.value ? Number(marketTrendOffset.value) : 0
      const displayData = offsetMinutes > 0 ? applyOffsetToData(res, offsetMinutes) : res || []
      setChartData(displayData)
      setChartConfig(cfg)
      setIsApiCalled(false)
      if (buttonClicked && setButtonClicked) setButtonClicked(false)
      resetAllZoom()
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error fetching chart data:', error)
      setIsApiCalled(false)
      if (buttonClicked && setButtonClicked) setButtonClicked(false)
    }
  }, [
    hasSelectedFilters,
    // clearRefreshTimer,
    getChartData,
    selected_market_kpis,
    selected_markets,
    // millisecondsCounter,
    marketTrendOffset,
    applyOffsetToData,
    buildChartConfigFromResponse,
    buttonClicked,
    setButtonClicked,
    resetAllZoom
  ])

  // Use a ref so the debounced wrapper always calls the latest version
  // without changing its own identity (prevents effect re-trigger loops).
  const setChartDataFromServerRef = useRef(setChartDataFromServer)
  useEffect(() => {
    setChartDataFromServerRef.current = setChartDataFromServer
  }, [setChartDataFromServer])

  const debouncedSetChartDataFromServer = useMemo(() => {
    let timeout
    const fn = () => {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        setChartDataFromServerRef.current()
      }, 100)
    }
    fn.cancel = () => clearTimeout(timeout)
    return fn
  }, []) // stable — never recreated

  useEffect(() => {
    if (newViewLoaded) {
      // clearRefreshTimer()
      setChartData([])
      setChartConfig({})
      setOriginalChartData([])
      setIsApiCalled(false)
    }
    if (hasSelectedFilters) {
      debouncedSetChartDataFromServer()
    } else {
      // clearRefreshTimer()
      setChartData([])
      setChartConfig({})
      setOriginalChartData([])
    }
    if (chartFilterFlag) {
      setChartFilterFlag(false)
    }
    return () => debouncedSetChartDataFromServer.cancel()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasSelectedFilters, chartFilterFlag, newViewLoaded, region, network, markets300Enabled])

  // useEffect(() => {
  //   if (refreshFormat === 'twomin' || refreshFormat === '5min') {
  //     if (hasSelectedFilters) {
  //       debouncedSetChartDataFromServer()
  //     }
  //   }
  //   if (setKPIChart) {
  //     setKPIChart(false)
  //   }
  // }, [refreshFormat, hasSelectedFilters, debouncedSetChartDataFromServer, setKPIChart])

  useEffect(() => {
    if (btriggerAPI > 0 && refreshFormat && refreshFormat !== 'norefresh') {
      if (hasSelectedFilters) {
        debouncedSetChartDataFromServer()
      }
    }
  }, [btriggerAPI])

  // useEffect(() => {
  //   return () => {
  //     clearRefreshTimer()
  //   }
  // }, [clearRefreshTimer])

  // Adjust offset on offset change
  const marketTrendOffsetValue = marketTrendOffset?.value ?? ''
  useEffect(() => {
    if (!originalChartData?.length) return
    const offsetMinutes = marketTrendOffsetValue ? Number(marketTrendOffsetValue) : 0
    if (offsetMinutes > 0) {
      setChartData(applyOffsetToData(originalChartData, offsetMinutes))
    } else {
      setChartData(originalChartData)
    }
    setSyncedXRange(null)
  }, [marketTrendOffsetValue, originalChartData, applyOffsetToData])

  const handleMarketClick = useCallback((market) => {
    setChartConfig((prev) => {
      const next = { ...prev }
      if (!next[market]) return next
      next[market] = [!next[market][0], next[market][1]]
      return next
    })
  }, [])

  const onLineRightClick = useCallback((e, pointData) => {
    e.preventDefault()
    setContext(true)
    setRightClickData(pointData || null)

    // Store viewport coords directly for position:fixed usage
    setXpath(e.clientX ?? 0)
    setYpath(e.clientY ?? 0)
  }, [])
  const contextSeltectedMarket = useCallback((e, market) => {
    const textContent = e?.currentTarget?.textContent || ''

    // Check if the user clicked a KPI Drilldown option and determine target screen
    if (textContent.indexOf('KPI Drilldown') !== -1) {
      setRenderEnbRow(true)
    } else {
      setRenderEnbRow(false)
    }

    setShowContextMenuOption(true)
    setSelectedContextMarketValue(market)
    const elRect = e.currentTarget.getBoundingClientRect()
    setSubMenuXpath(elRect.right ?? 0)
    setSubMenuYpath(elRect.top ?? 0)
  }, [])

  // Close context menus only when user clicks outside (keeps submenu usable even if it's over the chart)
  useEffect(() => {
    if (!context) return

    const onDown = (e) => {
      const t = e.target
      const inMain = contextMenuRef.current && contextMenuRef.current.contains(t)
      const inSub = subMenuRef.current && subMenuRef.current.contains(t)
      if (inMain || inSub) return
      setContext(false)
      setShowContextMenuOption(false)
    }

    document.addEventListener('mousedown', onDown, true)
    document.addEventListener('touchstart', onDown, true)
    return () => {
      document.removeEventListener('mousedown', onDown, true)
      document.removeEventListener('touchstart', onDown, true)
    }
  }, [context])

  const onContextClick = useCallback(
    (value) => {
      // Ensure array and flatten any slashed markets
      const marketArray = Array.isArray(selectedContextMarketValue)
        ? selectedContextMarketValue
        : [selectedContextMarketValue]
      const flattenedMarkets = marketArray.flatMap((mv) => mv.split('/'))
      // Unified Statistics screen reads the carrier key from route state, not chartGotoMarket
      let carrierState = {}

      if (value === 'Query' || value === 'Statistics' || value === 'GenericGraphing') {
        // If your generic charting needs the raw array/string, we can pass it as is.
        // Or if it needs the comma-separated version, you can adapt this.
        localStorage.setItem('chartGotoMarket', JSON.stringify({ market: marketArray.join(',') }))
        localStorage.setItem('chartGotoNetwork', network)
        localStorage.setItem('dontLoadDefaultView', 'true')

        if (network === '5G') {
          const mktGnbDuSectorCarrier = flattenedMarkets.map((m) => `${m}.*.*.*.*`).join(',')
          localStorage.setItem('chartGotoMarket', JSON.stringify({ mktGnbDuSectorCarrier }))
          carrierState = { mktGnbDUSectorCarrier: mktGnbDuSectorCarrier }
        } else {
          const mktEnbSectorCarrier = flattenedMarkets.map((m) => `${m}.*.*.*`).join(',')
          localStorage.setItem('chartGotoMarket', JSON.stringify({ mktEnbSectorCarrier }))
          carrierState = { mktEnbSectorCarrier }
        }
        localStorage.removeItem('kpiQueryDrillDown')
        localStorage.removeItem('kpiQueryDrillDownMkt')
        localStorage.removeItem('chartGotoTimestamp')
        localStorage.removeItem('KpiBundling')
      } else if (value === 'Map') {
        localStorage.setItem('chartGotoMarket', marketArray.join(','))
        localStorage.setItem('chartGotoNetwork', network)
        localStorage.setItem('dontLoadDefaultView', 'true')
      }

      setContext(false)
      setShowContextMenuOption(false)

      dropByCacheKey(`/${value}`)
      setTimeout(() => {
        history?.push({
          pathname: `/${value}`,
          state: {
            ...(value === 'Statistics' ? { ...carrierState, network } : {}),
            dontLoadDefaultView: true
          }
        })
      }, 1000)
    },
    [selectedContextMarketValue, network, history]
  )

  const handleSpecificDrilldown = useCallback(
    (screen, kpi, marketValues) => {
      // Ensure we are working with an array, then split any slashes into a single flat list
      const marketArray = Array.isArray(marketValues) ? marketValues : [marketValues]
      const flattenedMarkets = marketArray.flatMap((mv) => mv.split('/'))
      let carrierState = {}

      if (network === '5G') {
        // Appends 4 wildcards for 5G: "154.*.*.*.*,155.*.*.*.*"
        const mktGnbDuSectorCarrier = flattenedMarkets.map((m) => `${m}.*.*.*.*`).join(',')
        localStorage.setItem('chartGotoMarket', JSON.stringify({ mktGnbDuSectorCarrier }))
        carrierState = { mktGnbDUSectorCarrier: mktGnbDuSectorCarrier }
      } else {
        // Appends 3 wildcards for 4G: "154.*.*.*,155.*.*.*"
        const mktEnbSectorCarrier = flattenedMarkets.map((m) => `${m}.*.*.*`).join(',')
        localStorage.setItem('chartGotoMarket', JSON.stringify({ mktEnbSectorCarrier }))
        carrierState = { mktEnbSectorCarrier }
      }

      localStorage.setItem('chartGotoNetwork', network)
      localStorage.setItem('dontLoadDefaultView', 'true')
      const kpiName = String(kpi || '').replace(/^LM\s*/, '')
      localStorage.setItem('kpiQueryDrillDownMkt', kpiName)
      localStorage.removeItem('kpiQueryDrillDown')
      if (rightClickData?.timestamp) {
        localStorage.setItem('chartGotoTimestamp', String(rightClickData.timestamp))
      } else {
        localStorage.removeItem('chartGotoTimestamp')
      }
      if (screen === 'Statistics') {
        localStorage.setItem('KpiBundling', kpiName)
      }

      setContext(false)
      setShowContextMenuOption(false)

      dropByCacheKey(`/${screen}`)
      setTimeout(() => {
        history?.push({
          pathname: `/${screen}`,
          state: {
            ...(screen === 'Statistics'
              ? {
                  ...carrierState,
                  network,
                  kpiBundling: kpiName,
                  ...(rightClickData?.timestamp ? { chartGotoTimestamp: String(rightClickData.timestamp) } : {})
                }
              : {}),
            dontLoadDefaultView: true
          }
        })
      }, 1000)
    },
    [network, history, rightClickData]
  )

  const renderMessage = useCallback((message) => {
    return (
      <div
        id='kpi-charts-root'
        ref={rootRef}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          color: '#000000',
          fontSize: '14px',
          userSelect: 'none',
          width: '100%',
          maxHeight: '100vh',
          position: 'relative',
          minHeight: 0
        }}
      >
        {message}
      </div>
    )
  }, [])

  const handleKPIDrillDownContextOptions = useCallback(
    (gotoScreen, marketValues) => {
      // Ensure it's an array
      const marketArray = Array.isArray(marketValues) ? marketValues : [marketValues]

      // Map through each market, format it, and join with commas
      const displayLabel = marketArray.map((m) => (markets300Enabled ? m : formatMarketDisplay(m))).join(', ')

      const vendorDrillDownKPIs =
        network === '4G'
          ? vendor === 'ECDS'
            ? ECDSDrillDownKPIMarketChart4G
            : MNIDrillDownKPIMarketChart4G
          : vendor === 'ECDS'
            ? ECDSDrillDownKPIMarketChart5G
            : MNIDrillDownKPIMarketChart5G

      const currentKPIs = rightClickData?.kpi ? [rightClickData.kpi] : selected_market_kpis

      const enableDrillDown = vendorDrillDownKPIs.filter((kpi) => {
        return currentKPIs.includes(kpi)
      })

      const uniqueDrillDownKPIs = [...new Set(enableDrillDown)]

      if (uniqueDrillDownKPIs.length === 1) {
        const selectedScreen = gotoScreen === 'Stats' ? 'Statistics' : 'Query'
        return (
          <div
            key={'kpi' + gotoScreen + 'contextOption'}
            className='menuElement'
            onClick={() => handleSpecificDrilldown(selectedScreen, uniqueDrillDownKPIs[0], marketValues)}
            id={'kpiDrilldown' + gotoScreen + 'contextOption'}
          >
            {`${uniqueDrillDownKPIs[0]} KPI Drilldown to ${gotoScreen} ${displayLabel}`}
          </div>
        )
      }

      return null
    },
    [
      vendor,
      rightClickData,
      selected_market_kpis,
      contextSeltectedMarket,
      handleSpecificDrilldown,
      network,
      markets300Enabled
    ]
  )

  if (buttonClicked || isApiCalled) return renderMessage('Loading...')
  if (!hasSelectedFilters) return renderMessage('Select Market Trend Chart KPIs in Configure Tab')
  if (isApiCalled && chartData.length === 0) return renderMessage('No chart data available for the selected filters.')
  return (
    <div
      id='kpi-charts-root'
      ref={rootRef}
      style={{
        userSelect: 'none',
        width: '100%',
        height: layoutHeight ? `${layoutHeight}px` : '100%',
        maxHeight: layoutHeight ? `${layoutHeight}px` : '100vh',
        display: 'flex',
        position: 'relative',
        minHeight: 0,
        columnGap: 6,
        overflow: 'hidden'
      }}
    >
      <div style={{ display: 'flex', flex: 1, minWidth: 0, minHeight: 0, flexDirection: 'column', padding: '1px' }}>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            width: '100%',
            height: '100%',
            overflowY: 'auto',
            overflowX: 'hidden',
            scrollBehavior: 'smooth'
          }}
          ref={containerRef}
        >
          {chartData.length > 0 &&
            chartData.map((eachKpi, index) => {
              const kpi = eachKpi.kpi
              const isBottom = index === chartData.length - 1
              const localThresholds = thresholdConfigs
                .filter((threshold) => threshold.kpiId === kpi)
                .reduce((result, threshold) => {
                  result[threshold.marketId] = threshold
                  return result
                }, {})
              const apiThresholds = eachKpi.thresholds || eachKpi.thresholdMetadata || {}
              const thresholds = { ...localThresholds, ...apiThresholds }
              if (eachKpi.thresholdValue !== undefined) {
                Object.keys(chartConfig).forEach((market) => {
                  if (!thresholds[market]) {
                    thresholds[market] = {
                      value: eachKpi.thresholdValue,
                      operator: eachKpi.thresholdOperator || 'GREATER_THAN',
                      thresholdBreached: eachKpi.thresholdBreached
                    }
                  }
                })
              }
              return (
                <KPIChartJS
                  key={kpi}
                  kpi={kpi}
                  rows={eachKpi.data}
                  chartConfig={chartConfig}
                  showXAxis={isBottom}
                  enableZoom={enableZoomAll}
                  onContextMenu={onLineRightClick}
                  heightPx={perChartHeightPx}
                  syncedXRange={syncedXRange}
                  onXRangeChange={onXRangeChange}
                  registerChartRef={registerChartRef}
                  onRequestResetAll={resetAllZoom}
                  thresholds={thresholds}
                />
              )
            })}

          {context && (
            <div
              style={(() => {
                const menuWidth = 280
                const menuHeight = 100

                let left = xpath
                let top = ypath

                // Clamp to right edge of viewport
                if (left + menuWidth > window.innerWidth) {
                  left = Math.max(4, window.innerWidth - menuWidth - 4)
                }

                // Clamp to bottom edge of viewport
                if (top + menuHeight > window.innerHeight) {
                  top = Math.max(4, window.innerHeight - menuHeight)
                }

                return {
                  top,
                  left,
                  background: 'white',
                  position: 'fixed',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                  padding: '4px 0',
                  zIndex: 1000
                }
              })()}
              className='rightClick'
              ref={contextMenuRef}
              onMouseDown={(e) => e.stopPropagation()}
              id='mktChartContextMenu'
            >
              <div>
                {rightClickData && rightClickData.markets && rightClickData.markets.length > 0 ? (
                  <>
                    {/* These will only render if the KPI is in the vendor's drilldown list */}
                    {handleKPIDrillDownContextOptions('Query', rightClickData.markets)}
                    {handleKPIDrillDownContextOptions('Stats', rightClickData.markets)}

                    <div className='menuElement' onClick={(e) => contextSeltectedMarket(e, rightClickData.markets)}>
                      {`Go to Market ${markets300Enabled ? rightClickData.markets : formatMarketDisplay(rightClickData.markets)} in `}
                      <span style={{ marginLeft: '12px' }}>{`>`}</span>
                    </div>
                  </>
                ) : (
                  // Fallback if they right click empty space on the chart
                  Object.entries(chartConfig).map(([market, cfg]) => {
                    if (cfg?.[0] === false) return null
                    return (
                      <div key={market} className='menuElement' onClick={(e) => contextSeltectedMarket(e, market)}>
                        <span
                          style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'normal',
                            maxWidth: 260,
                            lineHeight: '16px',
                            maxHeight: '32px'
                          }}
                        >{`Go to Market ${markets300Enabled ? market : formatMarketDisplay(market)} in`}</span>
                        <span style={{ marginLeft: '12px' }}>{`>`}</span>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          )}

          {!renderEnbRow && showContextMenuOption && (
            <div
              style={(() => {
                const subMenuWidth = 180
                const subMenuHeight = 120

                let left = subMenuXpath
                let top = subMenuYpath

                // Flip to left side if not enough space on the right
                if (left + subMenuWidth > window.innerWidth) {
                  left = subMenuXpath - subMenuWidth
                }

                // Clamp to left edge
                if (left < 0) {
                  left = 4
                }

                // Clamp to bottom edge
                if (top + subMenuHeight > window.innerHeight) {
                  top = Math.max(4, window.innerHeight - subMenuHeight - 4)
                }

                return {
                  top,
                  left,
                  background: 'white',
                  position: 'fixed',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
                  padding: '4px 0',
                  zIndex: 10000
                }
              })()}
              className='rightSubContextClick'
              ref={subMenuRef}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className='menuElement' onClick={() => onContextClick('Query')}>
                Query Screen
              </div>
              <div className='menuElement' onClick={() => onContextClick('Statistics')}>
                Statistic Screen
              </div>
              <div className='menuElement' onClick={() => onContextClick('GenericGraphing')}>
                GenericGraphing Screen
              </div>
              <div className='menuElement' onClick={() => onContextClick('Map')}>
                Map Screen
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ flex: '0 1 auto', width: 'fit-content', maxWidth: 160, minWidth: 90, paddingLeft: 6 }}>
        <div>
          {Object.entries(chartConfig).map(([market, cfg], index) => {
            return (
              <div
                key={market + index}
                style={{ cursor: 'pointer', margin: '0px 7px', display: 'flex', alignItems: 'center', gap: '6px' }}
                onClick={() => handleMarketClick(market)}
              >
                <div
                  style={{
                    borderRadius: '50%',
                    width: '8px',
                    height: '8px',
                    backgroundColor: cfg?.[0] ? cfg?.[1] : '#caca',
                    display: 'inline-block',
                    marginRight: '5px'
                  }}
                />
                <span
                  style={{
                    color: cfg?.[0] ? '#000' : '#caca',
                    fontSize: '12px',
                    fontFamily: 'proximaNovaBold',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'normal',
                    lineHeight: '14px',
                    maxHeight: '28px'
                  }}
                >
                  {markets300Enabled ? market : formatMarketDisplay(market)}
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
    homeTimeInterval: state.HomeReducer.homeTimeInterval,

    region: state.LoginReducer?.region,
    network: state.HomeReducer?.network,

    MarketOptions: state.HomeReducer?.MarketOptions,

    // btriggerAPI: state.HomeReducer?.btriggerAPI,
    Zoom_TREND: state.HomeReducer?.Zoom_TREND
  }
}

const mapDispatchToProps = (dispatch) => {
  return { setChartFilterFlag: (flag) => dispatch(setChartFilterFlag(flag)) }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(KPICharts))

