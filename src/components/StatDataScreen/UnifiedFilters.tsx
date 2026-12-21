import React, { useCallback, useState, useEffect, useRef } from 'react'
import { Button } from 'components/ui/Button'
import { Input } from 'components/ui/Input'
import { Select } from 'components/ui/Select'
import { Checkbox } from 'components/ui/Checkbox'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { RadioGroup, RadioOption } from 'components/ui/Radio'
import { DatePicker, TimePicker } from 'antd'
import 'antd/dist/antd.css'
import moment, { Moment } from 'moment'
import { regExpreesionPatternCheck, formatMarketsForQuery } from 'Utils/CommonUtils'
import { getCookie } from 'Utils/http_utils'
import { gotoConstants } from '../../Constants'
import 'moment-timezone'
import type { View } from 'components/UserView/UserViews'
import type { StatView } from './UnifiedStatDataScreen'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { SETSTATMAXRECORDS } from 'store/actions/ActionTypes'
import { API_Config } from 'config/APIConfig'
import { fetchMarketData } from '../../api/actions'

type MarketOption = { id: number; value: number; label: string }

const { RangePicker } = DatePicker

function isValidTimeInterval(dates: [Moment | null, Moment | null]): dates is [Moment, Moment] {
  return Boolean(dates[0]) && Boolean(dates[1])
}
const validateMarketField4G = RegExp(/^([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+(|[,]{1}))/)
const validateMarketField4G_1M_5M_15M = RegExp(/^[\d*]+\.[\d*]+\.[\d*]+\.[\d*]+/)
const validateMarketField5G = RegExp(/^([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+(|[,]{1}))/)
const validateMarketField5G_1M_5M_15M = RegExp(/^[\d*]+\.[\d*]+\.[\d*]+\.[\d*]+\.[\d*]+/)
export interface UnifiedFilterState {
  '4G': {
    mktEnbSectorCarrier: string
    groupENBsBy: string
    clientSelectedKPIs: string[]
    selectedChartKPIs: string[]
    selectedMarkets?: number[]
  }
  '5G': {
    mktGnbDUSectorCarrier: string
    groupGNBsBy: string
    clientSelectedKPIs: string[]
    selectedChartKPIs: string[]
    selectedMarkets?: number[]
  }
  common: {
    setSelectedGroupTimeBy: string
    setSelectedTimeFrame: string
    maxRecords: string
    setTimeInterval: [string, string]
    setHourTimeInterval?: string
    setSelectedHours: string[]
    setSelectedDays: string[]
    fwaData: boolean
  }
}

interface UnifiedFiltersProps {
  filterState: UnifiedFilterState
  onFilterChange: (filters: UnifiedFilterState) => void
  onSubmit: () => void
  onClear: () => void
  // Add currentView and updateView props for view loading functionality
  currentView?: View<StatView>
  updateView?: <K extends keyof StatView>(componentName: K, settings: StatView[K]) => void
  isViewLoaded?: boolean
  onOpenKpiSelection?: (technology: '4G' | '5G') => void
  selectedDefaultMarkets: number[]
  region?: string
}

// Default groupBy options
const getDefaultEnbGroupBy = (network: '4G' | '5G') =>
  network === '5G' ? '5GMkt.gNB.DU.5GSector.5GCarrier' : '4GMkt.eNB.4GSector.4GCarrier'

type PendingStatDrilldown = {
  technology: '4G' | '5G'
  carrier: string
  kpis: string[]
  fwa: boolean
  groupTimeBy: string
  timeFrame: string
  timeInterval: [string, string]
}

const readDrilldownKpi = (routeState: { kpiBundling?: unknown } | null | undefined): string => {
  const fromRoute = routeState?.kpiBundling
  if (typeof fromRoute === 'string' && fromRoute.trim()) return fromRoute.replace(/^LM\s*/, '').trim()
  const stored =
    window.localStorage.getItem('KpiBundling') ||
    window.localStorage.getItem('kpiQueryDrillDown') ||
    window.localStorage.getItem('kpiQueryDrillDownMkt') ||
    ''
  return stored.replace(/^LM\s*/, '').trim()
}

const buildMarketTrendMinuteInterval = (): [string, string] | null => {
  const raw = String(window.localStorage.getItem('chartGotoTimestamp') || '').trim()
  if (!raw) return null

  const dateTime = moment(raw, ['YYYY-MM-DD HH:mm:ss', 'YYYY-MM-DD HH:mm', 'YYYY-MM-DDTHH:mm:ss'], true)
  let minute: Moment
  if (dateTime.isValid()) {
    minute = dateTime.clone()
  } else {
    const timeOnly = moment(raw, ['HH:mm', 'H:mm', 'HH:mm:ss'], true)
    if (!timeOnly.isValid()) return null
    minute = moment()
      .hour(timeOnly.hour())
      .minute(timeOnly.minute())
      .second(0)
      .millisecond(0)
    if (minute.isAfter(moment())) {
      minute.subtract(1, 'day')
    }
  }

  return [
    minute.clone().startOf('minute').toString(),
    minute.clone().startOf('minute').add(59, 'seconds').toString()
  ]
}

const getChartStatDrilldownTime = (): Pick<PendingStatDrilldown, 'groupTimeBy' | 'timeFrame' | 'timeInterval'> => {
  const isMarketTrend = Boolean(window.localStorage.getItem('kpiQueryDrillDownMkt'))
  if (!isMarketTrend) {
    return { groupTimeBy: 'hour', timeFrame: '7d', timeInterval: ['', ''] }
  }

  const minuteInterval = buildMarketTrendMinuteInterval()
  if (minuteInterval) {
    return { groupTimeBy: '1Minute', timeFrame: 'SpecificInterval', timeInterval: minuteInterval }
  }

  return { groupTimeBy: '1Minute', timeFrame: 'last12hour', timeInterval: ['', ''] }
}

const mergeStatDrilldown = (state: UnifiedFilterState, drill: PendingStatDrilldown): UnifiedFilterState => {
  const withCommon: UnifiedFilterState = {
    ...state,
    common: {
      ...state.common,
      setSelectedGroupTimeBy: drill.groupTimeBy || 'hour',
      setSelectedTimeFrame: drill.timeFrame || '7d',
      setTimeInterval: drill.timeInterval?.[0] && drill.timeInterval?.[1] ? drill.timeInterval : state.common.setTimeInterval,
      fwaData: drill.fwa || state.common.fwaData
    }
  }

  if (drill.technology === '5G') {
    return {
      ...withCommon,
      '4G': {
        ...withCommon['4G'],
        mktEnbSectorCarrier: ''
      },
      '5G': {
        ...withCommon['5G'],
        mktGnbDUSectorCarrier: drill.carrier,
        groupGNBsBy: getDefaultEnbGroupBy('5G'),
        clientSelectedKPIs: drill.kpis,
        selectedChartKPIs: drill.kpis
      }
    }
  }

  return {
    ...withCommon,
    '4G': {
      ...withCommon['4G'],
      mktEnbSectorCarrier: drill.carrier,
      groupENBsBy: getDefaultEnbGroupBy('4G'),
      clientSelectedKPIs: drill.kpis,
      selectedChartKPIs: drill.kpis
    },
    '5G': {
      ...withCommon['5G'],
      mktGnbDUSectorCarrier:
        withCommon['5G'].mktGnbDUSectorCarrier === drill.carrier ? '' : withCommon['5G'].mktGnbDUSectorCarrier
    }
  }
}

// Time options - same as ConfigureKpiStatData.tsx
const timeOptions = [
  { value: 'today', label: 'Today', id: 'today' },
  { value: 'yesterday', label: 'Yesterday', id: 'yesterday' },
  { value: '7d', label: 'Last 7 days', id: '7d' },
  { value: '14d', label: 'Last 14 days', id: '14d' },
  { value: '30d', label: 'Last 30 days', id: '30d' },
  { value: 'SpecificInterval', label: 'Specific Interval', id: 'SpecificInterval' },
  { value: 'maxTime', label: 'Max Time', id: 'maxTime' }
]

// Group Time By options - same as ConfigureKpiStatData.tsx
const groupTimeByOptions = [
  { value: '1Minute', label: 'One Minute', id: '1Minute' },
  { value: '5Minutes', label: '5 Minutes', id: '5Minutes' },
  { value: '15Minutes', label: 'Fifteen Minutes', id: '15Minutes' },
  { value: 'hour', label: 'Hourly', id: 'hour' },
  { value: 'daily', label: 'Daily', id: 'daily' }
]

// Time options for 1min/5min rollup
const timeOptions1Min5MinRollup = [
  { value: 'last12hour', label: 'Last 12 Hour', id: 'Last12Hours' },
  { value: 'yesterday', label: 'Yesterday', id: 'yesterday' },
  { value: 'SpecificHourInterval', label: 'Specific Hour Interval', id: 'SpecificHourInterval' },
  { value: 'SpecificInterval', label: 'Specific Interval', id: 'SpecificInterval' },
  { value: 'maxTime', label: 'Max Time', id: 'maxTime' }
]

// Time options for 15min rollup
const timeOptions15Minute = [
  { value: 'today', label: 'Today', id: 'today' },
  { value: 'last12hour', label: 'Last 12 Hour', id: 'Last12Hours' },
  { value: 'yesterday', label: 'Yesterday', id: 'yesterday' },
  { value: 'SpecificHourInterval', label: 'Specific Hour Interval', id: 'SpecificHourInterval' },
  { value: 'SpecificInterval', label: 'Specific Interval', id: 'SpecificInterval' },
  { value: 'maxTime', label: 'Max Time', id: 'maxTime' }
]

// Days options from ConfigureKpiStatData.tsx
const daysOptions = [
  { value: 'Sun', label: 'Sun', id: 'Sun' },
  { value: 'Mon', label: 'Mon', id: 'Mon' },
  { value: 'Tue', label: 'Tue', id: 'Tue' },
  { value: 'Wed', label: 'Wed', id: 'Wed' },
  { value: 'Thu', label: 'Thu', id: 'Thu' },
  { value: 'Fri', label: 'Fri', id: 'Fri' },
  { value: 'Sat', label: 'Sat', id: 'Sat' }
]

// Hours options from ConfigureKpiStatData.tsx
const hoursOptions = [
  { value: '0', label: '0', id: '0' },
  { value: '1', label: '1', id: '1' },
  { value: '2', label: '2', id: '2' },
  { value: '3', label: '3', id: '3' },
  { value: '4', label: '4', id: '4' },
  { value: '5', label: '5', id: '5' },
  { value: '6', label: '6', id: '6' },
  { value: '7', label: '7', id: '7' },
  { value: '8', label: '8', id: '8' },
  { value: '9', label: '9', id: '9' },
  { value: '10', label: '10', id: '10' },
  { value: '11', label: '11', id: '11' },
  { value: '12', label: '12', id: '12' },
  { value: '13', label: '13', id: '13' },
  { value: '14', label: '14', id: '14' },
  { value: '15', label: '15', id: '15' },
  { value: '16', label: '16', id: '16' },
  { value: '17', label: '17', id: '17' },
  { value: '18', label: '18', id: '18' },
  { value: '19', label: '19', id: '19' },
  { value: '20', label: '20', id: '20' },
  { value: '21', label: '21', id: '21' },
  { value: '22', label: '22', id: '22' },
  { value: '23', label: '23', id: '23' }
]

// GroupBy options for 4G
const groupBy4GOptions = [        
        {id:'mktEnbSectorCarrier',label:'Mkt_4G.eNB.Sector_4G.Carrier_4G',value:'4GMkt.eNB.4GSector.4GCarrier'},
        {id:'mktEnbSector',label:'Mkt_4G.eNB.Sector_4G.*',value:'4GMkt.eNB.4GSector.*'},
        {id:'mktEnb',label:'Mkt_4G.eNB.*.*',value:'4GMkt.eNB.*.*'},
        {id:'mktEnbCarrier',label:'Mkt_4G.eNB.*.Carrier_4G',value:'4GMkt.eNB.*.4GCarrier'},
        {id:'mktCarrier',label:'Mkt_4G.*.*.Carrier_4G',value:'4GMkt.*.*.4GCarrier'},
        {id:'mkt',label:'Mkt_4G.*.*.*',value:'4GMkt.*.*.*'},
        {id:'*',label:'Combine All*.*.*.*',value:'*.*.*.*'},
       ]

// GroupBy options for 5G
const groupBy5GOptions = [        
       {id:'mktGnbSectorCarrier',label:'Mkt_5G.gNB.DU.Sector_5G.Carrier_5G',value:'5GMkt.gNB.DU.5GSector.5GCarrier'},
       {id:'mktEnbSector',label:'Mkt_5G.gNB.DU.Sector_5G.*',value:'5GMkt.gNB.DU.5GSector.*'},
       {id:'mktEnb',label:'Mkt_5G.gNB.DU.*.*',value:'5GMkt.gNB.DU.*.*'},
       {id:'mktEnbCarrier',label:'Mkt_5G.gNB.*.*.*',value:'5GMkt.gNB.*.*.*'},
       {id:'mktCarrier',label:'Mkt_5G.*.*.*.Carrier_5G',value:'5GMkt.*.*.*.5GCarrier'},
       {id:'mkt',label:'Mkt_5G.*.*.*.*',value:'5GMkt.*.*.*.*'},
       {id:'*',label:'Combine All*.*.*.*.*',value:'*.*.*.*.*'},
      ]

export const UnifiedFilters: React.FC<UnifiedFiltersProps> = React.memo(({
  filterState,
  onFilterChange,
  onSubmit,
  onClear,
  currentView,
  updateView,
  isViewLoaded,
  onOpenKpiSelection,
  selectedDefaultMarkets,
  region
}) => {
  const dispatch = useDispatch()
  const location = useLocation()
  const [isGetDataDisabled, setIsGetDataDisabled] = useState(true)
  
  // Local state for input fields to prevent cursor jumping
  const [local4GInput, setLocal4GInput] = useState('')
  const [local5GInput, setLocal5GInput] = useState('')
  
  // Local validation messages for immediate feedback
  const [local4GValidation, setLocal4GValidation] = useState('')
  const [local5GValidation, setLocal5GValidation] = useState('')
  const [marketOptions4G, setMarketOptions4G] = useState<MarketOption[]>([])
  const [marketOptions5G, setMarketOptions5G] = useState<MarketOption[]>([])

  // State tracking for default markets auto-population
  const [prevDefaultMarkets, setPreviousDefaultMarkets] = useState(selectedDefaultMarkets)
  const [prevRegion, setPrevRegion] = useState('')
  const pendingDrilldownRef = useRef<PendingStatDrilldown | null>(null)
  const pendingAutoSubmitRef = useRef(false)

  // Extract filter values for useEffect dependencies
  const filter4GValue = filterState['4G'].mktEnbSectorCarrier
  const filter5GValue = filterState['5G'].mktGnbDUSectorCarrier
  const kpis4G = filterState['4G'].clientSelectedKPIs
  const kpis5G = filterState['5G'].clientSelectedKPIs
  const selectedChartKPIs4G = filterState['4G'].selectedChartKPIs
  const selectedChartKPIs5G = filterState['5G'].selectedChartKPIs
  const chartType = currentView?.view?.chartType ?? 'allKpis'

  const handleChartKPIChange = useCallback((technology: '4G' | '5G', selectedKPIs: string[]) => {
    const options = technology === '4G' ? kpis4G : kpis5G
    const orderedKPIs = options.filter((kpi) => selectedKPIs.includes(kpi))
    const key = technology === '4G' ? '4G' : '5G'

    onFilterChange({
      ...filterState,
      [key]: { ...filterState[key], selectedChartKPIs: orderedKPIs }
    })
    updateView?.(technology === '4G' ? 'selectedChartKPIs4G' : 'selectedChartKPIs5G', orderedKPIs)
  }, [filterState, kpis4G, kpis5G, onFilterChange, updateView])

  // Sync local state with filterState when it changes from outside (e.g., view loading)
  useEffect(() => {
    setLocal4GInput(filter4GValue)
  }, [filter4GValue])

  useEffect(() => {
    setLocal5GInput(filter5GValue)
  }, [filter5GValue])

  // console.log('UnifiedFilters render - filterState:', JSON.stringify(filterState, null, 2))

  // Handle view loading - sync currentView.view to filterState
  // Only load view data when explicitly requested, not during normal user input
  const handleViewLoad = useCallback(() => {
    // Skip if not in view loading mode or no view to load
    if (!isViewLoaded || !currentView?.view) return

    // console.log('handleViewLoad called - loading view:', currentView.view)

    const view = currentView.view
    const toMarketIds = (markets?: (number | string)[]) => (markets ?? []).map(Number).filter((m) => !isNaN(m))
    const savedMarkets4G = toMarketIds(
      view.isNewStatisticsBeta ? view.selectedMarkets4G : currentView.technology === '4G' ? view.selectedMarkets : []
    )
    const savedMarkets5G = toMarketIds(
      view.isNewStatisticsBeta ? view.selectedMarkets5G : currentView.technology === '5G' ? view.selectedMarkets : []
    )
    // Legacy views keep KPIs in shared fields that belong only to the view's own technology
    const kpisFor = (technology: '4G' | '5G', techKPIs?: string[], legacyKPIs?: string[]): string[] => {
      if (view.isNewStatisticsBeta && techKPIs) return techKPIs
      return currentView.technology === technology ? (legacyKPIs ?? []) : []
    }
    
    // Create updated filter state from the loaded view
    // Note: The legacy view structure stores data in a single format
    // We need to map it appropriately to 4G and 5G
    const updatedFilterState: UnifiedFilterState = {
      '4G': {
        mktEnbSectorCarrier: view.isNewStatisticsBeta ? (view.setMktEnbSectorCarrier ?? '') : currentView.technology === '4G' ? (view.setMktEnbSectorCarrier ?? '') : '',
        groupENBsBy:  view.isNewStatisticsBeta ? (view.setGroupENBsBy ?? getDefaultEnbGroupBy('4G')) : currentView.technology === '4G' ? (view.setGroupENBsBy ?? getDefaultEnbGroupBy('4G')) : getDefaultEnbGroupBy('4G'),
        clientSelectedKPIs: kpisFor('4G', view.clientSelectedKPIs4G, view.clientSelectedKPIs),
        selectedChartKPIs: kpisFor('4G', view.selectedChartKPIs4G, view.selectedChartKPIs),
        selectedMarkets: savedMarkets4G
      },
      '5G': {
        mktGnbDUSectorCarrier: view.isNewStatisticsBeta ? (view.setMktGnbDUSectorCarrier ?? '') : currentView.technology === '5G' ? (view.setMktEnbSectorCarrier ?? '') : '',
        groupGNBsBy: view.isNewStatisticsBeta ? (view.setGroupGNBsBy ?? getDefaultEnbGroupBy('5G')) : currentView.technology === '5G' ? (view.setGroupENBsBy ?? getDefaultEnbGroupBy('5G')) : getDefaultEnbGroupBy('5G'),
        clientSelectedKPIs: kpisFor('5G', view.clientSelectedKPIs5G, view.clientSelectedKPIs),
        selectedChartKPIs: kpisFor('5G', view.selectedChartKPIs5G, view.selectedChartKPIs),
        selectedMarkets: savedMarkets5G
      },
      common: {
        setSelectedGroupTimeBy: view.setSelectedGroupTimeBy ?? 'hour',
        setSelectedTimeFrame: view.setSelectedTimeFrame ?? 'today',
        maxRecords: view.maxRecords ?? '5000',
        setTimeInterval: view.setTimeInterval ?? ['', ''],
        setHourTimeInterval: view.setHourTimeInterval ?? '',
        setSelectedHours: view.setSelectedHours ?? [],
        setSelectedDays: view.setSelectedDays ?? [],
        fwaData: view.fwaData ?? false
      }
    }

    const drilldown = pendingDrilldownRef.current
    onFilterChange(drilldown ? mergeStatDrilldown(updatedFilterState, drilldown) : updatedFilterState)
  }, [isViewLoaded, currentView?.view, currentView?.technology, onFilterChange])

  // Use a ref to track if we've already loaded the current view. If a different view is selected,
  // we must allow it to be applied again even while the component stays mounted.
  const loadedViewRef = useRef<boolean>(false)
  const lastAppliedViewRef = useRef(currentView?.view)
  const lastAppliedViewNameRef = useRef(currentView?.viewname)

  useEffect(() => {
    if (
      currentView?.view !== lastAppliedViewRef.current ||
      currentView?.viewname !== lastAppliedViewNameRef.current
    ) {
      loadedViewRef.current = false
      lastAppliedViewRef.current = currentView?.view
      lastAppliedViewNameRef.current = currentView?.viewname
    }
  }, [currentView?.view, currentView?.viewname])

  useEffect(() => {
    // Only load the view once when isViewLoaded becomes true and we haven't loaded this view yet.
    // If a different view is selected, the guard above resets it so the new saved view can be applied.
    if (isViewLoaded && currentView?.view && !loadedViewRef.current) {
      loadedViewRef.current = true
      handleViewLoad()
    } else if (!isViewLoaded) {
      // Reset the ref when not in view loading mode
      loadedViewRef.current = false
    }
  }, [isViewLoaded, currentView?.view, currentView?.viewname, handleViewLoad])

  // Auto-populate default markets based on selected technology
  useEffect(() => {
    const defaultTechnology = currentView?.technology || getCookie('defaultTechnology')
    const defaultRegion = getCookie('defaultRegion')
    const routeState = (location?.state as any) ?? {}
    const pendingRouteValue =
      routeState?.mktEnbSectorCarrier ||
      routeState?.mktGnbDUSectorCarrier ||
      routeState?.mktGnbDuSectorCarrier ||
      routeState?.STATSECTORDETAILS ||
      routeState?.StatSectorDetails ||
      window.localStorage.getItem('STATSECTORDETAILS') ||
      window.localStorage.getItem('StatSectorDetails') ||
      window.localStorage.getItem('chartGotoMarket')

    const resolveCarrierValue = (rawValue: unknown): string => {
      if (!rawValue) return ''
      if (typeof rawValue === 'string') {
        const trimmed = rawValue.trim()
        if (!trimmed || trimmed === '{}') return ''
        try {
          const parsed = JSON.parse(trimmed)
          if (parsed && typeof parsed === 'object') {
            return (
              parsed.carrier_key ||
              parsed.mktEnbSectorCarrier ||
              parsed.mktGnbDUSectorCarrier ||
              parsed.mktGnbDuSectorCarrier ||
              ''
            )
          }
        } catch (error) {
          return trimmed
        }
        return trimmed
      }

      if (typeof rawValue === 'object') {
        return (
          (rawValue as any).carrier_key ||
          (rawValue as any).mktEnbSectorCarrier ||
          (rawValue as any).mktGnbDUSectorCarrier ||
          (rawValue as any).mktGnbDuSectorCarrier ||
          ''
        )
      }

      return String(rawValue)
    }

    const pendingCarrierValue = resolveCarrierValue(pendingRouteValue)
    const kpiBundling = readDrilldownKpi(routeState)
    const isPendingCarrierRoute = Boolean(pendingCarrierValue)
    const hasExplicitLoadedView = Boolean(currentView?.viewname) || Object.keys(currentView?.view ?? {}).length > 0

    // Clear any stale carrier-route data once a user has explicitly selected a saved view.
    // A KPI drilldown still applies, because it has to select the matching KPI list.
    if (isPendingCarrierRoute && hasExplicitLoadedView && !kpiBundling) {
      localStorage.removeItem('dontLoadDefaultView')
      if (location?.state && Object.prototype.hasOwnProperty.call(location.state, 'dontLoadDefaultView')) {
        const nextState: Record<string, any> = { ...(location.state as Record<string, any>) }
        delete (nextState as any).dontLoadDefaultView
        window.history.replaceState(nextState, '', window.location.pathname + window.location.search)
      }

      window.localStorage.removeItem('STATSECTORDETAILS')
      window.localStorage.removeItem('StatSectorDetails')
      window.localStorage.removeItem('KpiBundling')
      return
    }

    if (isPendingCarrierRoute) {
      let nextFilterState = { ...filterState }
      // Route payload decides the target field; the default technology is only a last resort
      const carrierPartCount = pendingCarrierValue?.split(',')[0]?.trim()?.split('.')?.length
      const routeTechnology =
        (kpiBundling ? (carrierPartCount === 5 ? '5G' : '4G') : '') ||
        routeState?.network ||
        (routeState?.mktGnbDUSectorCarrier || routeState?.mktGnbDuSectorCarrier ? '5G' : '') ||
        (routeState?.mktEnbSectorCarrier ? '4G' : '') ||
        (carrierPartCount === 5 ? '5G' : carrierPartCount === 4 ? '4G' : '') ||
        currentView?.technology ||
        defaultTechnology ||
        '4G'
      let didApplyPendingValue = false

      const drilldownTechnology: '4G' | '5G' = routeTechnology === '5G' ? '5G' : '4G'
      const drilldownTime = pendingDrilldownRef.current
        ? {
            groupTimeBy: pendingDrilldownRef.current.groupTimeBy,
            timeFrame: pendingDrilldownRef.current.timeFrame,
            timeInterval: pendingDrilldownRef.current.timeInterval
          }
        : getChartStatDrilldownTime()
      const drilldownAlreadyApplied = kpiBundling
        ? drilldownTechnology === '5G'
          ? nextFilterState['5G'].mktGnbDUSectorCarrier === pendingCarrierValue &&
            nextFilterState['5G'].clientSelectedKPIs.includes(kpiBundling) &&
            nextFilterState.common.setSelectedGroupTimeBy === drilldownTime.groupTimeBy &&
            nextFilterState.common.setSelectedTimeFrame === drilldownTime.timeFrame
          : nextFilterState['4G'].mktEnbSectorCarrier === pendingCarrierValue &&
            nextFilterState['4G'].clientSelectedKPIs.includes(kpiBundling) &&
            nextFilterState.common.setSelectedGroupTimeBy === drilldownTime.groupTimeBy &&
            nextFilterState.common.setSelectedTimeFrame === drilldownTime.timeFrame
        : false

      if (kpiBundling && !drilldownAlreadyApplied) {
        const drilldown: PendingStatDrilldown = {
          technology: drilldownTechnology,
          carrier: pendingCarrierValue,
          kpis: [kpiBundling],
          fwa: kpiBundling.toUpperCase().includes('FWA'),
          ...drilldownTime
        }
        pendingDrilldownRef.current = drilldown
        pendingAutoSubmitRef.current = true
        nextFilterState = mergeStatDrilldown(nextFilterState, drilldown)
        didApplyPendingValue = true

        if (updateView) {
          updateView('isNewStatisticsBeta', true)
          updateView('setSelectedGroupTimeBy', drilldown.groupTimeBy)
          updateView('setSelectedTimeFrame', drilldown.timeFrame)
          if (drilldown.timeInterval[0] && drilldown.timeInterval[1]) {
            updateView('setTimeInterval', drilldown.timeInterval)
          }
          if (drilldown.fwa) {
            updateView('fwaData', true)
          }
          if (drilldown.technology === '5G') {
            updateView('setMktEnbSectorCarrier', '')
            updateView('setMktGnbDUSectorCarrier', drilldown.carrier)
            updateView('setGroupGNBsBy', getDefaultEnbGroupBy('5G'))
            updateView('clientSelectedKPIs5G', drilldown.kpis)
            updateView('selectedChartKPIs5G', drilldown.kpis)
          } else {
            if (currentView?.view?.setMktGnbDUSectorCarrier === drilldown.carrier) {
              updateView('setMktGnbDUSectorCarrier', '')
            }
            updateView('setMktEnbSectorCarrier', drilldown.carrier)
            updateView('setGroupENBsBy', getDefaultEnbGroupBy('4G'))
            updateView('clientSelectedKPIs4G', drilldown.kpis)
            updateView('selectedChartKPIs4G', drilldown.kpis)
          }
        }
      } else if (!kpiBundling && (routeTechnology === '4G' || routeTechnology !== '5G') && nextFilterState['4G'].mktEnbSectorCarrier !== pendingCarrierValue) {
        nextFilterState['4G'] = {
          ...nextFilterState['4G'],
          mktEnbSectorCarrier: pendingCarrierValue
        }
        didApplyPendingValue = true
      } else if (!kpiBundling && routeTechnology === '5G' && nextFilterState['5G'].mktGnbDUSectorCarrier !== pendingCarrierValue) {
        nextFilterState['5G'] = {
          ...nextFilterState['5G'],
          mktGnbDUSectorCarrier: pendingCarrierValue
        }
        didApplyPendingValue = true
      }

      if (didApplyPendingValue) {
        onFilterChange(nextFilterState)
      }

      // Clear the route navigation guard used by Go To actions so a saved view or URL view
      // can load normally after the carrier selection is applied.
      localStorage.removeItem('dontLoadDefaultView')
      if (location?.state && Object.prototype.hasOwnProperty.call(location.state, 'dontLoadDefaultView')) {
        const nextState: Record<string, any> = { ...(location.state as Record<string, any>) }
        delete (nextState as any).dontLoadDefaultView
        window.history.replaceState(nextState, '', window.location.pathname + window.location.search)
      }

      window.localStorage.removeItem('STATSECTORDETAILS')
      window.localStorage.removeItem('StatSectorDetails')
      window.localStorage.removeItem('KpiBundling')
      window.localStorage.removeItem('kpiQueryDrillDown')
      window.localStorage.removeItem('kpiQueryDrillDownMkt')
      window.localStorage.removeItem('chartGotoTimestamp')
      window.localStorage.removeItem('chartGotoMarket')
      window.localStorage.removeItem('chartGotoNetwork')
      return
    }

    const shouldDefaultMarketBeSet =
      currentView?.viewname === '' &&
      region === defaultRegion &&
      !pendingCarrierValue

    const getDefaultValue = (markets: number[], technology: string) => {
      return formatMarketsForQuery(markets, technology)
    }

    // Check if region has changed - reset markets if necessary
    if (region !== prevRegion && region) {
      setPrevRegion(region)
      // Skip initial mount so a loaded view's carrier keys are preserved
      if (
        prevRegion &&
        (filterState['4G'].mktEnbSectorCarrier ||
          filterState['5G'].mktGnbDUSectorCarrier ||
          (filterState['4G'].selectedMarkets?.length ?? 0) > 0 ||
          (filterState['5G'].selectedMarkets?.length ?? 0) > 0)
      ) {
        onFilterChange({
          ...filterState,
          '4G': { ...filterState['4G'], mktEnbSectorCarrier: '', selectedMarkets: [] },
          '5G': { ...filterState['5G'], mktGnbDUSectorCarrier: '', selectedMarkets: [] }
        })
        if (updateView) {
          updateView('setMktEnbSectorCarrier', '')
          updateView('setMktGnbDUSectorCarrier', '')
          updateView('selectedMarkets4G', [])
          updateView('selectedMarkets5G', [])
        }
      }
      if (shouldDefaultMarketBeSet) {
        setPreviousDefaultMarkets(selectedDefaultMarkets)
      }
      return
    }

    // Auto-populate 4G markets if default technology is 4G
    if (
      defaultTechnology === '4G' &&
      shouldDefaultMarketBeSet &&
      (prevDefaultMarkets !== selectedDefaultMarkets || !filterState['4G'].mktEnbSectorCarrier)
    ) {
      const mkt4G = getDefaultValue(selectedDefaultMarkets, '4G')
      setPreviousDefaultMarkets(selectedDefaultMarkets)
      if (mkt4G && mkt4G !== filterState['4G'].mktEnbSectorCarrier) {
        const newFilters = {
          ...filterState,
          '4G': { ...filterState['4G'], mktEnbSectorCarrier: mkt4G }
        }
        onFilterChange(newFilters)
      }
    }

    // Auto-populate 5G markets if default technology is 5G
    if (
      defaultTechnology === '5G' &&
      shouldDefaultMarketBeSet &&
      (prevDefaultMarkets !== selectedDefaultMarkets || !filterState['5G'].mktGnbDUSectorCarrier)
    ) {
      const mkt5G = getDefaultValue(selectedDefaultMarkets, '5G')
      setPreviousDefaultMarkets(selectedDefaultMarkets)
      if (mkt5G && mkt5G !== filterState['5G'].mktGnbDUSectorCarrier) {
        const newFilters = {
          ...filterState,
          '5G': { ...filterState['5G'], mktGnbDUSectorCarrier: mkt5G }
        }
        onFilterChange(newFilters)
      }
    }
  }, [selectedDefaultMarkets, region, currentView?.viewname, currentView?.technology, filterState, location?.state, onFilterChange, prevDefaultMarkets, prevRegion, updateView])

  useEffect(() => {
    const drilldown = pendingDrilldownRef.current
    if (!pendingAutoSubmitRef.current || !drilldown) return
    const carrier =
      drilldown.technology === '5G' ? filterState['5G'].mktGnbDUSectorCarrier : filterState['4G'].mktEnbSectorCarrier
    const kpis = drilldown.technology === '5G' ? filterState['5G'].clientSelectedKPIs : filterState['4G'].clientSelectedKPIs
    if (carrier !== drilldown.carrier || !kpis.includes(drilldown.kpis[0])) return
    if (filterState.common.setSelectedGroupTimeBy !== drilldown.groupTimeBy) return
    if (filterState.common.setSelectedTimeFrame !== drilldown.timeFrame) return
    if (
      drilldown.timeFrame === 'SpecificInterval' &&
      (!filterState.common.setTimeInterval?.[0] || !filterState.common.setTimeInterval?.[1])
    ) {
      return
    }
    pendingAutoSubmitRef.current = false
    onSubmit()
    window.setTimeout(() => {
      if (pendingDrilldownRef.current === drilldown) {
        pendingDrilldownRef.current = null
      }
    }, 2000)
  }, [filterState, onSubmit])

  // Get appropriate time options based on group time by
  const getTimeOptions = () => {
    const groupTimeBy = filterState.common.setSelectedGroupTimeBy
    if (groupTimeBy === '1Minute' || groupTimeBy === '5Minutes') {
      return timeOptions1Min5MinRollup
    }
    if (groupTimeBy === '15Minutes') {
      return timeOptions15Minute
    }
    return timeOptions
  }

  // Validation logic - same as StatDataScreenLayout.tsx
  const validatePatternOnChange = useCallback(
    (val: string, technology: '4G' | '5G') => {
      let validateMarketField
      if (
        filterState.common.setSelectedGroupTimeBy === '1Minute' ||
        filterState.common.setSelectedGroupTimeBy === '5Minutes' ||
        filterState.common.setSelectedGroupTimeBy === '15Minutes'
      ) {
        validateMarketField = technology === '4G' ? validateMarketField4G_1M_5M_15M : validateMarketField5G_1M_5M_15M
      } else {
        validateMarketField = technology === '4G' ? validateMarketField4G : validateMarketField5G
      }
      const screenName = gotoConstants.STATISTICS
      return regExpreesionPatternCheck(screenName, val, validateMarketField, technology)
    },
    [filterState.common.setSelectedGroupTimeBy]
  )

  // Update filter handlers - direct input handling like ConfigureKpiStatData  
  // Upgrading a legacy view must also store per-technology KPIs, or a reload would fall back to the shared legacy lists
  const markAsUnifiedView = useCallback(() => {
    if (!updateView) return
    if (!currentView?.view?.isNewStatisticsBeta) {
      updateView('clientSelectedKPIs4G', filterState['4G'].clientSelectedKPIs)
      updateView('selectedChartKPIs4G', filterState['4G'].selectedChartKPIs)
      updateView('clientSelectedKPIs5G', filterState['5G'].clientSelectedKPIs)
      updateView('selectedChartKPIs5G', filterState['5G'].selectedChartKPIs)
    }
    updateView('isNewStatisticsBeta', true)
  }, [updateView, currentView?.view?.isNewStatisticsBeta, filterState])

  const update4GFilter = useCallback((key: keyof UnifiedFilterState['4G'], value: string | string[] | number[]) => {
    const newFilters = {
      ...filterState,
      '4G': { ...filterState['4G'], [key]: value }
    }
    onFilterChange(newFilters)
    
    // Update view if not in view loading context  
    if (updateView) {
      markAsUnifiedView()
      
      if (key === 'mktEnbSectorCarrier' && typeof value === 'string') {
        updateView('setMktEnbSectorCarrier', value)
      } else if (key === 'groupENBsBy' && typeof value === 'string') {
        updateView('setGroupENBsBy', value)  // 4G group by
      } else if (key === 'clientSelectedKPIs' && Array.isArray(value)) {
        updateView('clientSelectedKPIs4G', value)
      } else if (key === 'selectedChartKPIs' && Array.isArray(value)) {
        updateView('selectedChartKPIs4G', value)
      } else if (key === 'selectedMarkets' && Array.isArray(value)) {
        updateView('selectedMarkets4G', value as number[])
      }
    }
  }, [filterState, onFilterChange, updateView, markAsUnifiedView])

  const update5GFilter = useCallback((key: keyof UnifiedFilterState['5G'], value: string | string[] | number[]) => {
    const newFilters = {
      ...filterState,
      '5G': { ...filterState['5G'], [key]: value }
    }
    onFilterChange(newFilters)

    // Update view if not in view loading context
    if (updateView) {
      markAsUnifiedView()
      
      if (key === 'mktGnbDUSectorCarrier' && typeof value === 'string') {
        updateView('setMktGnbDUSectorCarrier', value)
      } else if (key === 'groupGNBsBy' && typeof value === 'string') {
        updateView('setGroupGNBsBy', value)  // 5G group by (correct property)
      } else if (key === 'clientSelectedKPIs' && Array.isArray(value)) {
        updateView('clientSelectedKPIs5G', value)
      } else if (key === 'selectedChartKPIs' && Array.isArray(value)) {
        updateView('selectedChartKPIs5G', value)
      } else if (key === 'selectedMarkets' && Array.isArray(value)) {
        updateView('selectedMarkets5G', value as number[])
      }
    }
  }, [filterState, onFilterChange, updateView, markAsUnifiedView])

  // Direct input handlers - use local state to prevent cursor jumping
  const handle4GInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setLocal4GInput(value)
    
    // Validate immediately for user feedback
    if (value === '') {
      setLocal4GValidation('')
    } else {
      const isValid = validatePatternOnChange(value, '4G')
      if (!isValid) {
        setLocal4GValidation('Pattern is wrong, please retry eg) 300.50.*.* or *.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By')
      } else if (filterState['4G'].clientSelectedKPIs.length === 0) {
        setLocal4GValidation('Please select atleast one or more 4G KPIs')
      } else {
        setLocal4GValidation('')
      }
    }
  }, [validatePatternOnChange, filterState])

  const handle5GInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setLocal5GInput(value)
    
    // Validate immediately for user feedback
    if (value === '') {
      setLocal5GValidation('')
    } else {
      const isValid = validatePatternOnChange(value, '5G')
      if (!isValid) {
        setLocal5GValidation('Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By')
      } else if (filterState['5G'].clientSelectedKPIs.length === 0) {
        setLocal5GValidation('Please select atleast one or more 5G KPIs')
      } else {
        setLocal5GValidation('')
      }
    }
  }, [validatePatternOnChange, filterState])

  // Update parent state on blur to trigger validation
  const handle4GInputBlur = useCallback(() => {
    const nextFilterState = {
      ...filterState,
      '4G': {
        ...filterState['4G'],
        mktEnbSectorCarrier: local4GInput,
        selectedMarkets: local4GInput.trim() !== '' ? [] : filterState['4G'].selectedMarkets
      }
    }
    onFilterChange(nextFilterState)
    if (updateView) {
      markAsUnifiedView()
      updateView('setMktEnbSectorCarrier', local4GInput)
      if (local4GInput.trim() !== '') updateView('selectedMarkets4G', [])
    }
    // Re-validate including KPI check
    if (local4GInput === '') {
      setLocal4GValidation('')
    } else {
      const isValid = validatePatternOnChange(local4GInput, '4G')
      if (!isValid) {
        setLocal4GValidation('Pattern is wrong, please retry eg) 300.50.*.* or *.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By')
      } else if (filterState['4G'].clientSelectedKPIs.length === 0) {
        setLocal4GValidation('Please select atleast one or more 4G KPIs')
      } else {
        setLocal4GValidation('')
      }
    }
  }, [local4GInput, validatePatternOnChange, filterState, onFilterChange, updateView, markAsUnifiedView])

  const handle5GInputBlur = useCallback(() => {
    const nextFilterState = {
      ...filterState,
      '5G': {
        ...filterState['5G'],
        mktGnbDUSectorCarrier: local5GInput,
        selectedMarkets: local5GInput.trim() !== '' ? [] : filterState['5G'].selectedMarkets
      }
    }
    onFilterChange(nextFilterState)
    if (updateView) {
      markAsUnifiedView()
      updateView('setMktGnbDUSectorCarrier', local5GInput)
      if (local5GInput.trim() !== '') updateView('selectedMarkets5G', [])
    }
    // Re-validate including KPI check
    if (local5GInput === '') {
      setLocal5GValidation('')
    } else {
      const isValid = validatePatternOnChange(local5GInput, '5G')
      if (!isValid) {
        setLocal5GValidation('Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By')
      } else if (filterState['5G'].clientSelectedKPIs.length === 0) {
        setLocal5GValidation('Please select atleast one or more 5G KPIs')
      } else {
        setLocal5GValidation('')
      }
    }
  }, [local5GInput, validatePatternOnChange, filterState, onFilterChange, updateView, markAsUnifiedView])

  // Re-validate when KPIs change to update validation messages
  useEffect(() => {
    // Re-validate 4G if there's input
    if (local4GInput) {
      const isValid = validatePatternOnChange(local4GInput, '4G')
      if (!isValid) {
        setLocal4GValidation('Pattern is wrong, please retry eg) 300.50.*.* or *.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By')
      } else if (kpis4G.length === 0) {
        setLocal4GValidation('Please select atleast one or more 4G KPIs')
      } else {
        setLocal4GValidation('')
      }
    }
  }, [kpis4G, local4GInput, validatePatternOnChange])

  useEffect(() => {
    // Re-validate 5G if there's input
    if (local5GInput) {
      const isValid = validatePatternOnChange(local5GInput, '5G')
      if (!isValid) {
        setLocal5GValidation('Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By')
      } else if (kpis5G.length === 0) {
        setLocal5GValidation('Please select atleast one or more 5G KPIs')
      } else {
        setLocal5GValidation('')
      }
    }
  }, [kpis5G, local5GInput, validatePatternOnChange])

  const fetchMarketOptions = useCallback(async (technology: '4G' | '5G') => {
    try {
      const marketsUrl = API_Config[technology]?.marketsUrl
      if (!marketsUrl) {
        if (technology === '4G') setMarketOptions4G([])
        else setMarketOptions5G([])
        return
      }
      const response = await fetchMarketData({}, marketsUrl, '_' + technology)
      const marketData = response?.[0]?.resultData?.[0] || null
      const markets = marketData?.Market || marketData?.market || marketData?.markets || []
      const options = Array.isArray(markets)
        ? markets
            .map((market: number | string) => ({
              id: Number(market),
              value: Number(market),
              label: String(market)
            }))
            .filter((option: MarketOption) => !isNaN(option.value))
            .sort((a: MarketOption, b: MarketOption) => a.value - b.value)
        : []
      if (technology === '4G') setMarketOptions4G(options)
      else setMarketOptions5G(options)
    } catch (error) {
      if (technology === '4G') setMarketOptions4G([])
      else setMarketOptions5G([])
    }
  }, [])

  useEffect(() => {
    fetchMarketOptions('4G')
    fetchMarketOptions('5G')
  }, [fetchMarketOptions, region])

  const getSelectedMarketOptions = (markets: number[] | undefined, options: MarketOption[]) => {
    if (!markets || markets.length === 0) return []
    return options.filter((option) => markets.includes(option.value))
  }

  const onChangeMarketDropdown = useCallback(
    (technology: '4G' | '5G', selectedValues: { value: number }[]) => {
      const markets = selectedValues.map((item) => Number(item.value)).filter((market) => !isNaN(market))
      if (technology === '4G') {
        const nextFilterState = {
          ...filterState,
          '4G': {
            ...filterState['4G'],
            selectedMarkets: markets,
            mktEnbSectorCarrier: markets.length > 0 ? '' : filterState['4G'].mktEnbSectorCarrier
          }
        }
        onFilterChange(nextFilterState)
        if (markets.length > 0) {
          setLocal4GInput('')
          setLocal4GValidation('')
        }
        if (updateView) {
          markAsUnifiedView()
          updateView('selectedMarkets4G', markets)
          if (markets.length > 0) updateView('setMktEnbSectorCarrier', '')
        }
      } else {
        const nextFilterState = {
          ...filterState,
          '5G': {
            ...filterState['5G'],
            selectedMarkets: markets,
            mktGnbDUSectorCarrier: markets.length > 0 ? '' : filterState['5G'].mktGnbDUSectorCarrier
          }
        }
        onFilterChange(nextFilterState)
        if (markets.length > 0) {
          setLocal5GInput('')
          setLocal5GValidation('')
        }
        if (updateView) {
          markAsUnifiedView()
          updateView('selectedMarkets5G', markets)
          if (markets.length > 0) updateView('setMktGnbDUSectorCarrier', '')
        }
      }
    },
    [filterState, onFilterChange, updateView, markAsUnifiedView]
  )

  const updateCommonFilter = useCallback((key: keyof UnifiedFilterState['common'], value: string | string[] | boolean | [string, string]) => {
    // console.log('updateCommonFilter called:', key, value, 'current state:', filterState.common[key])
    
    // Handle group time by changes - adjust timeframe if needed
    if (key === 'setSelectedGroupTimeBy' && typeof value === 'string') {
      const currentTimeFrame = filterState.common.setSelectedTimeFrame
      let newTimeFrame = currentTimeFrame
      
      // Default time frame if new group time by doesn't allow the current time frame
      if (value === '1Minute' || value === '5Minutes') {
        if (!timeOptions1Min5MinRollup.find((option) => option.value === currentTimeFrame)) {
          newTimeFrame = 'last12hour'
        }
      } else if (value === '15Minutes') {
        if (!timeOptions15Minute.find((option) => option.value === currentTimeFrame)) {
          newTimeFrame = 'last12hour'
        }
      } else {
        if (!timeOptions.find((option) => option.value === currentTimeFrame)) {
          newTimeFrame = 'today'
        }
      }
      
      const newFilters = {
        ...filterState,
        common: { 
          ...filterState.common, 
          setSelectedGroupTimeBy: value,
          setSelectedTimeFrame: newTimeFrame,
          //setTimeInterval: ['', ''] as [string, string], // Clear time interval when changing group time by
          //setHourTimeInterval: '' // Clear hour time interval when changing group time by
        }
      }
      // console.log('updateCommonFilter new filters (group time by):', newFilters)
      onFilterChange(newFilters)

      // Update view if not in view loading context
      if (updateView) {
        updateView('setSelectedGroupTimeBy', value)
        if (newTimeFrame !== currentTimeFrame) {
          updateView('setSelectedTimeFrame', newTimeFrame)
        }
        updateView('setTimeInterval', ['', ''])
        updateView('setHourTimeInterval', '')
      }
    } else {
      const newFilters = {
        ...filterState,
        common: { ...filterState.common, [key]: value }
      }
      // console.log('updateCommonFilter new filters (other):', newFilters)
      onFilterChange(newFilters)

      // Update view if not in view loading context
      if (updateView) {
        if (key === 'setSelectedTimeFrame' && typeof value === 'string') {
          updateView('setSelectedTimeFrame', value)
        } else if (key === 'maxRecords' && typeof value === 'string') {
          updateView('maxRecords', value)
        } else if (key === 'setTimeInterval' && Array.isArray(value) && value.length === 2) {
          updateView('setTimeInterval', value as [string, string])
        } else if (key === 'setHourTimeInterval' && typeof value === 'string') {
          updateView('setHourTimeInterval', value)
        } else if (key === 'setSelectedHours' && Array.isArray(value)) {
          updateView('setSelectedHours', value as string[])
        } else if (key === 'setSelectedDays' && Array.isArray(value)) {
          updateView('setSelectedDays', value as string[])
        } else if (key === 'fwaData' && typeof value === 'boolean') {
          updateView('fwaData', value)
        }
      }
    }
  }, [filterState, onFilterChange, updateView])

  // Date/time interval handlers - same as ConfigureKpiStatData.tsx
  const setInterval = useCallback(
    (dates: [Moment | null, Moment | null] | null) => {
      if (dates && isValidTimeInterval(dates)) {
        const StartDate = dates[0].toDate()
        const EndDate = dates[1].toDate()
        let duration = (EndDate.getTime() - StartDate.getTime()) / 1000
        duration /= 60 * 60
        if (
          (filterState.common.setSelectedGroupTimeBy === '1Minute' ||
            filterState.common.setSelectedGroupTimeBy === '5Minutes') &&
          duration > 24
        ) {
          // Max 24 hr time interval allowed - reset to default
          updateCommonFilter('setSelectedTimeFrame', 'last12hour')
        } else {
          updateCommonFilter('setTimeInterval', [dates[0].toString(), dates[1].toString()])
        }
      }
    },
    [filterState.common.setSelectedGroupTimeBy, updateCommonFilter]
  )

  const setTimeIntervalRollup = useCallback(
    (dates: Moment | null) => {
      if (dates) {
        const momentDate = moment(dates.toString())
        updateCommonFilter('setHourTimeInterval', momentDate.hours() + '.' + momentDate.minutes())
      }
    },
    [updateCommonFilter]
  )

  // Disabled date function - same as ConfigureKpiStatData.tsx
  const disabledDate = (current: Moment) => {
    const selectedGroupTimeBy = filterState.common.setSelectedGroupTimeBy ?? 'hour'
    const today = moment().endOf('day')
    let minDate = moment()
    if (
      selectedGroupTimeBy === '1Minute' ||
      selectedGroupTimeBy === '5Minutes' ||
      selectedGroupTimeBy === '15Minutes'
    ) {
      minDate = today.clone().subtract(4, 'days')
    } else if (selectedGroupTimeBy === 'hour') {
      minDate = today.clone().subtract(60, 'days')
    } else if (selectedGroupTimeBy === 'daily') {
      minDate = today.clone().subtract(365, 'days')
    } else {
      minDate = today.clone().subtract(60, 'days')
    }

    return current.isBefore(minDate) || current.isAfter(today)
  }

  // If TimeFrame is 'maxTime', auto-select the max allowed range for the selected group
  useEffect(() => {
    if (filterState.common.setSelectedTimeFrame === 'maxTime') {
      const selectedGroupTimeBy = filterState.common.setSelectedGroupTimeBy ?? 'hour'
      const today = moment().endOf('day')
      let minDate = moment()

      if (
        selectedGroupTimeBy === '1Minute' ||
        selectedGroupTimeBy === '5Minutes' ||
        selectedGroupTimeBy === '15Minutes'
      ) {
        minDate = today.clone().subtract(4, 'days')
      } else if (selectedGroupTimeBy === 'hour') {
        minDate = today.clone().subtract(59, 'days')
      } else if (selectedGroupTimeBy === 'daily') {
        minDate = today.clone().subtract(364, 'days')
      } else {
        minDate = today.clone().subtract(59, 'days')
      }

      const [currentStart, currentEnd] = filterState.common.setTimeInterval || []
      const isAlreadyMax =
        currentStart &&
        currentEnd &&
        moment(currentStart).isSame(minDate, 'day') &&
        moment(currentEnd).isSame(today, 'day')

      if (!isAlreadyMax) {
        const newInterval: [string, string] = [minDate.toString(), today.toString()]
        const newFilters = {
          ...filterState,
          common: { ...filterState.common, setTimeInterval: newInterval }
        }
        onFilterChange(newFilters)
        if (updateView) {
          updateView('setTimeInterval', newInterval)
        }
      }
    }
  }, [
    filterState,
    filterState.common.setSelectedGroupTimeBy,
    filterState.common.setSelectedTimeFrame,
    filterState.common.setTimeInterval,
    onFilterChange,
    updateView
  ])

  const checkEnableGetData = useCallback(() => {
    const pattern4G = filterState['4G'].mktEnbSectorCarrier
    const pattern5G = filterState['5G'].mktGnbDUSectorCarrier
    const markets4G = filterState['4G'].selectedMarkets ?? []
    const markets5G = filterState['5G'].selectedMarkets ?? []
    const maxRecords = filterState.common.maxRecords
    const selectedKPIs4G = filterState['4G'].clientSelectedKPIs
    const selectedKPIs5G = filterState['5G'].clientSelectedKPIs

    // Check if 4G is complete (markets or valid pattern, plus KPIs)
    let is4GComplete = false
    if (markets4G.length > 0 || pattern4G) {
      const isPattern4GValid = markets4G.length > 0 || validatePatternOnChange(pattern4G, '4G')
      is4GComplete = isPattern4GValid && selectedKPIs4G.length > 0
    }

    // Check if 5G is complete (markets or valid pattern, plus KPIs)
    let is5GComplete = false
    if (markets5G.length > 0 || pattern5G) {
      const isPattern5GValid = markets5G.length > 0 || validatePatternOnChange(pattern5G, '5G')
      is5GComplete = isPattern5GValid && selectedKPIs5G.length > 0
    }

    // At least one technology must be complete (pattern + KPIs)
    const hasCompleteConfiguration = is4GComplete || is5GComplete
    
    // Check if max records is valid
    const hasValidMaxRecords = maxRecords && Number(maxRecords) && maxRecords.length < 6

    setIsGetDataDisabled(!(hasCompleteConfiguration && hasValidMaxRecords))
  }, [filterState, validatePatternOnChange])

  useEffect(() => {
    checkEnableGetData()
  }, [checkEnableGetData])

  const handleClear = () => {
    const clearedState: UnifiedFilterState = {
      '4G': {
        mktEnbSectorCarrier: '',
        groupENBsBy: getDefaultEnbGroupBy('4G'),
        clientSelectedKPIs: filterState['4G'].clientSelectedKPIs, // Preserve KPI selections
        selectedChartKPIs: filterState['4G'].selectedChartKPIs, // Preserve chart KPI selections
        selectedMarkets: []
      },
      '5G': {
        mktGnbDUSectorCarrier: '',
        groupGNBsBy: getDefaultEnbGroupBy('5G'),
        clientSelectedKPIs: filterState['5G'].clientSelectedKPIs, // Preserve KPI selections
        selectedChartKPIs: filterState['5G'].selectedChartKPIs, // Preserve chart KPI selections
        selectedMarkets: []
      },
      common: {
        setSelectedGroupTimeBy: 'hour',
        setSelectedTimeFrame: 'today',
        maxRecords: '5000',
        setTimeInterval: ['', ''],
        setHourTimeInterval: '',
        setSelectedHours: [],
        setSelectedDays: [],
        fwaData: false
      }
    }
    onFilterChange(clearedState)
    if (updateView) {
      updateView('selectedMarkets4G', [])
      updateView('selectedMarkets5G', [])
    }
    onClear()
  }

  // Component for displaying selected KPIs
  const KpiDisplay: React.FC<{
    selectedKPIs: string[]
    technology: '4G' | '5G'
    onOpenKpiSelection?: (technology: '4G' | '5G') => void
  }> = ({ selectedKPIs, technology, onOpenKpiSelection }) => {
    if (selectedKPIs.length === 0) {
      return (
        <div className="mt-2 p-2 bg-gray-50 rounded border">
          <p className="text-sm text-gray-500">No {technology} KPIs selected</p>
          {onOpenKpiSelection && (
            <button
              className="text-xs text-blue-600 hover:text-blue-800 underline mt-1"
              onClick={() => onOpenKpiSelection(technology)}
            >
              Click to select {technology} KPIs
            </button>
          )}
        </div>
      )
    }

    return (
      <div className="mt-2 p-2 bg-blue-50 rounded border">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-medium text-blue-800">Selected {technology} KPIs ({selectedKPIs.length}):</p>
          {onOpenKpiSelection && (
            <button
              className="text-xs text-blue-600 hover:text-blue-800 underline"
              onClick={() => onOpenKpiSelection(technology)}
            >
              Modify
            </button>
          )}
        </div>
        <div className="space-y-1 max-h-24 overflow-y-auto">
          {selectedKPIs.map((kpi, index) => (
            <div
              key={index}
              className="text-xs text-blue-700 bg-white px-2 py-1 rounded cursor-pointer hover:bg-blue-100 transition-colors"
              onClick={() => onOpenKpiSelection?.(technology)}
              title={`Click to modify ${technology} KPI selection`}
            >
              {kpi}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="h-full p-4 overflow-y-auto">
          <h3 className="text-lg font-semibold text-center">Key Fields</h3>
      {/* Technology-specific filters in two columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* 4G Column */}
        <div className="border rounded-lg p-4 bg-white">
          {/* <div className="mb-4">
            <h3 className="text-lg font-semibold text-blue-600">4G Configuration</h3>
          </div> */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">4G Market</label>
              <CheckboxMultiSelect
                name="stat-markets-4g"
                placeholder="4G Market"
                options={marketOptions4G}
                value={getSelectedMarketOptions(filterState['4G'].selectedMarkets, marketOptions4G)}
                onChange={(values) => onChangeMarketDropdown('4G', values.map((item) => ({ value: Number(item.value) })))}
                labelKey="label"
                valueKey="value"
                id="stat-markets-4g"
                disabled={Boolean(local4GInput.trim() || filterState['4G'].mktEnbSectorCarrier.trim())}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Market.eNB.Sector.Carrier Pattern
              </label>
              <Input
                type="text"
                placeholder="e.g., 300.50.*.* or *.*.*.*"
                value={local4GInput}
                onChange={handle4GInputChange}
                onBlur={handle4GInputBlur}
                disabled={(filterState['4G'].selectedMarkets?.length ?? 0) > 0}
                className={local4GValidation ? 'border-red-500' : ''}
              />
              {local4GValidation && (
                <p className="text-sm text-red-600 mt-1">{local4GValidation}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Group ENBs By</label>
              <Select
                value={groupBy4GOptions.find(opt => opt.value === filterState['4G'].groupENBsBy) || groupBy4GOptions.find(opt => opt.value === getDefaultEnbGroupBy('4G'))}
                options={groupBy4GOptions}
                onChange={(option) => {
                  if (option) {
                    update4GFilter('groupENBsBy', option.value)
                  }
                }}
                placeholder="Choose Group By"
              />
            </div>

            <KpiDisplay
              selectedKPIs={filterState['4G'].clientSelectedKPIs}
              technology="4G"
              onOpenKpiSelection={onOpenKpiSelection}
            />
          </div>
        </div>

        {/* 5G Column */}
        <div className="border rounded-lg p-4 bg-white">
          {/* <div className="mb-4">
            <h3 className="text-lg font-semibold text-green-600">5G Configuration</h3>
          </div> */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">5G Market</label>
              <CheckboxMultiSelect
                name="stat-markets-5g"
                placeholder="5G Market"
                options={marketOptions5G}
                value={getSelectedMarketOptions(filterState['5G'].selectedMarkets, marketOptions5G)}
                onChange={(values) => onChangeMarketDropdown('5G', values.map((item) => ({ value: Number(item.value) })))}
                labelKey="label"
                valueKey="value"
                id="stat-markets-5g"
                disabled={Boolean(local5GInput.trim() || filterState['5G'].mktGnbDUSectorCarrier.trim())}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Market.gNB.DU.Sector.Carrier Pattern
              </label>
              <Input
                type="text"
                placeholder="e.g., 300.50.*.*.10 or *.*.*.*.*"
                value={local5GInput}
                onChange={handle5GInputChange}
                onBlur={handle5GInputBlur}
                disabled={(filterState['5G'].selectedMarkets?.length ?? 0) > 0}
                className={local5GValidation ? 'border-red-500' : ''}
              />
              {local5GValidation && (
                <p className="text-sm text-red-600 mt-1">{local5GValidation}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Group GNBs By</label>
              <Select
                value={groupBy5GOptions.find(opt => opt.value === filterState['5G'].groupGNBsBy) || groupBy5GOptions.find(opt => opt.value === getDefaultEnbGroupBy('5G'))}
                options={groupBy5GOptions}
                onChange={(option) => {
                  if (option) {
                    update5GFilter('groupGNBsBy', option.value)
                  }
                }}
                placeholder="Choose Group By"
              />
            </div>

            <KpiDisplay
              selectedKPIs={filterState['5G'].clientSelectedKPIs}
              technology="5G"
              onOpenKpiSelection={onOpenKpiSelection}
            />
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="my-6"></div>

      {/* Common Fields */}
      <div className="border rounded-lg p-4 bg-white mb-4">
          <h3 className="text-lg font-semibold text-center">Time Fields</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Days</label>
              <CheckboxMultiSelect
                name="days"
                labelKey="value"
                valueKey="value"
                value={filterState.common.setSelectedDays?.map((value) => ({ value })) ?? []}
                onChange={(option) => {
                  updateCommonFilter('setSelectedDays', option.map((e) => e.value))
                }}
                options={daysOptions}
                disabled={filterState.common.setSelectedTimeFrame !== 'SpecificInterval'}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Hours</label>
              <CheckboxMultiSelect
                name="hours"
                labelKey="value"
                valueKey="value"
                value={filterState.common.setSelectedHours?.map((value) => ({ value })) ?? []}
                onChange={(option) => {
                  updateCommonFilter('setSelectedHours', option.map((e) => e.value))
                }}
                options={hoursOptions}
                disabled={
                  filterState.common.setSelectedGroupTimeBy === 'daily' ||
                  filterState.common.setSelectedTimeFrame !== 'SpecificInterval'
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Group Time By</label>
              <Select
                value={groupTimeByOptions.find(opt => opt.value === filterState.common.setSelectedGroupTimeBy)}
                options={groupTimeByOptions}
                onChange={(option) => {
                  if (option) {
                    updateCommonFilter('setSelectedGroupTimeBy', option.value)
                  }
                }}
                placeholder="Choose Group Time By"
              />
            </div>

          </div>

          <div className="flex flex-col items-center gap-2">
            <label className="block text-sm font-medium">Choose chart option</label>
            <RadioGroup
              aria-label="chart options"
              id="chart options"
              name="chart options"
              value={chartType}
              onValueChange={(value) => updateView?.('chartType', value)}
            >
              <RadioOption id="chart_options__allKpis" value="allKpis">
                Full View
              </RadioOption>
              <RadioOption id="chart_options__stackedKpis" value="stackedKpis">
                Split View
              </RadioOption>
            </RadioGroup>
          </div>

          <h3 className="text-lg font-semibold text-center">Chart Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">4G KPIs</label>
              <CheckboxMultiSelect
                name="4G KPIs"
                labelKey="value"
                valueKey="value"
                options={kpis4G.map((kpi) => ({ value: kpi }))}
                value={selectedChartKPIs4G.map((value) => ({ value }))}
                onChange={(value) => handleChartKPIChange('4G', value.map((option) => option.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">5G KPIs</label>
              <CheckboxMultiSelect
                name="5G KPIs"
                labelKey="value"
                valueKey="value"
                options={kpis5G.map((kpi) => ({ value: kpi }))}
                value={selectedChartKPIs5G.map((value) => ({ value }))}
                onChange={(value) => handleChartKPIChange('5G', value.map((option) => option.value))}
              />
            </div>
          </div>

          <div className="flex items-center justify-center space-x-2">
            <Checkbox
              id="fwa-data"
              checked={filterState.common.fwaData}
              onCheckedChange={(checked) => updateCommonFilter('fwaData', checked)}
            />
            <label htmlFor="fwa-data" className="text-sm font-medium">
              Only FWA Data
            </label>
          </div>

          <h3 className="text-lg font-semibold text-center">Grid Configuration</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Timeframe</label>
              <Select
                value={getTimeOptions().find(opt => opt.value === filterState.common.setSelectedTimeFrame)}
                options={getTimeOptions()}
                onChange={(option) => {
                  if (option) {
                    updateCommonFilter('setSelectedTimeFrame', option.value)
                  }
                }}
                placeholder="Choose Timeframe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Max Records</label>
              <Input
                type="number"
                placeholder="5000"
                value={filterState.common.maxRecords || ''}
                onChange={(e) => {
                  // console.log('maxRecords onChange:', e.target.value, 'current state:', filterState.common.maxRecords)
                  if (updateView) {
                    updateView('maxRecords', e.target.value)
                  }
                  updateCommonFilter('maxRecords', e.target.value)
                  dispatch({
                      type: SETSTATMAXRECORDS,
                      payload: currentView?.view.maxRecords ?? '5000'
                  })
                }}
                min="1"
                max="50000"
              />
            </div>
          </div>
            
          {/* Date/Time Pickers - Show when specific intervals are selected */}
          {filterState.common.setSelectedTimeFrame === 'SpecificHourInterval' && (
            <div>
              <label className="block text-sm font-medium mb-2">Select Hour</label>
              <TimePicker
                format={'HH:mm'}
                showNow={false}
                onChange={setTimeIntervalRollup}
                onOk={setTimeIntervalRollup}
                disabledTime={() => {
                  if (filterState.common.setSelectedGroupTimeBy !== '15Minutes') {
                    return { disabledHours: () => [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23] }
                  }
                  return {}
                }}
                size='middle'
                style={{ width: '100%' }}
                value={
                  filterState.common.setHourTimeInterval
                    ? moment(filterState.common.setHourTimeInterval, 'HH:mm')
                    : null
                }
              />
            </div>
          )}
          {filterState.common.setSelectedTimeFrame === 'SpecificInterval' && (
            <div>
              <label className="block text-sm font-medium mb-2">Select Date Range</label>
              <RangePicker
                style={{ width: '100%' }}
                disabledDate={disabledDate}
                onChange={setInterval}
                onOk={setInterval}
                showTime={{
                  hideDisabledOptions: true
                }}
                format={filterState.common.setSelectedGroupTimeBy === 'daily' ? 'YYYY-MM-DD' : 'YYYY-MM-DD HH'}
                value={
                  filterState.common.setTimeInterval[0] && filterState.common.setTimeInterval[1]
                    ? [moment(filterState.common.setTimeInterval[0]), moment(filterState.common.setTimeInterval[1])]
                    : null
                }
              />
            </div>
          )}
          </div>

        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex justify-center">
        <Button
          onClick={() => {
            // Dispatch maxRecords to Redux store before submitting
            dispatch({
              type: SETSTATMAXRECORDS,
              payload: filterState.common.maxRecords || '5000'
            })
            onSubmit()
          }}
          disabled={isGetDataDisabled}
          variant="primary"
        >
          Get Data
        </Button>
        </div>
        <div className="flex justify-center">
        <Button
          variant="secondary"
          onClick={handleClear}
        >
          Clear Filter
        </Button>
        </div>

      </div>
    </div>
  )
})

UnifiedFilters.displayName = 'UnifiedFilters'

export default UnifiedFilters
