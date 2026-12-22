import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Grid, Message } from 'semantic-ui-react'
import { DatePicker, TimePicker } from 'antd'
import 'antd/dist/antd.css'
import moment, { Moment } from 'moment'
import { filterConfig4G, filterConfig5G } from 'config/StatsFilters'
import 'css/StatScreen.css'
import { getCookie } from 'Utils/http_utils'
import { maxRecordsLength, statHourlyDateLimit, statDailyDateLimit } from '../../Constants'
import 'moment-timezone'
import { UseMutateFunction } from '@tanstack/react-query'
import { MutateStatDataGridProps } from './useFetchStatGridData'
import { Timezone } from 'config/RegionConfig'
import { useInterval } from 'Utils/useInterval'
import { useDispatch } from 'react-redux'
import { SETSTATMAXRECORDS } from 'store/actions/ActionTypes'
import { API_Config } from 'config/APIConfig'
import { View } from 'components/UserView/UserViews'
import { StatView, getDefaultEnbGroupBy } from './StatDataScreenLayout'
import { Button } from 'components/ui/Button'
import { Input } from 'components/ui/Input'
import { Label } from 'components/ui/Label'
import { Select } from 'components/ui/Select'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { Asterisk } from 'components/ui/Asterisk'
import { Checkbox } from 'components/ui/Checkbox'
import { CheckboxLabel } from 'components/ui/CheckboxLabel'
import { toast } from 'react-toastify'
import { useLocation } from 'react-router-dom'
import { formatMarketsForQuery } from 'Utils/CommonUtils'
import { fetchMarketData } from '../../api/actions'
const { RangePicker } = DatePicker

function isValidTimeInterval(dates: [Moment | null, Moment | null]): dates is [Moment, Moment] {
  return Boolean(dates[0]) && Boolean(dates[1])
}

const daysOptions = [
  { value: 'Sun', label: 'Sun', id: 'Sun' },
  { value: 'Mon', label: 'Mon', id: 'Mon' },
  { value: 'Tue', label: 'Tue', id: 'Tue' },
  { value: 'Wed', label: 'Wed', id: 'Wed' },
  { value: 'Thu', label: 'Thu', id: 'Thu' },
  { value: 'Fri', label: 'Fri', id: 'Fri' },
  { value: 'Sat', label: 'Sat', id: 'Sat' }
]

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
const timeOptions = [
  { value: 'today', label: 'Today', id: 'today' },
  { value: 'yesterday', label: 'Yesterday', id: 'yesterday' },
  { value: '7d', label: 'Last 7 days', id: '7d' },
  { value: '14d', label: 'Last 14 days', id: '14d' },
  { value: '30d', label: 'Last 30 days', id: '30d' },
  { value: 'SpecificInterval', label: 'Specific Interval', id: 'SpecificInterval' },
  { value: 'maxTime', label: 'Max Time', id: 'maxTime' }
]
const groupTimeOptions = [
  { value: '1Minute', label: 'One Minute', id: '1Minute' },
  { value: '5Minutes', label: '5 Minutes', id: '5Minutes' },
  {
    label: 'Fifteen Minutes',
    value: '15Minutes',
    id: '15Minutes'
  },
  { value: 'hour', label: 'Hourly', id: 'hour' },
  { value: 'daily', label: 'Daily', id: 'daily' }
]
const timeOptions1Min5MinRollup = [
  { value: 'last12hour', label: 'Last 12 Hour', id: 'Last12Hours' },
  { value: 'yesterday', label: 'Yesterday', id: 'yesterday' },
  { value: '60min', label: 'Last 60 Minutes', id: '60min' },
  { value: 'SpecificHourInterval', label: 'Specific Hour Interval', id: 'SpecificHourInterval' },
  { value: 'SpecificInterval', label: 'Specific Interval', id: 'SpecificInterval' },
  { value: 'maxTime', label: 'Max Time', id: 'maxTime' }
]

const timeOptions15Minute = [
  { value: 'today', label: 'Today', id: 'today' },
  { value: 'last12hour', label: 'Last 12 Hour', id: 'Last12Hours' },
  { value: 'yesterday', label: 'Yesterday', id: 'yesterday' },
  { value: 'SpecificHourInterval', label: 'Specific Hour Interval', id: 'SpecificHourInterval' },
  { value: 'SpecificInterval', label: 'Specific Interval', id: 'SpecificInterval' },
  { value: 'maxTime', label: 'Max Time', id: 'maxTime' }
]

interface ConfigureKpiStatDataProps {
  statGridDataError: unknown
  isStatGridDataError: boolean
  network: string
  region: string
  vendor: keyof typeof API_Config
  mutate: UseMutateFunction<
    {
      headers: string[]
      data: {
        [key: string]: string | number
      }[]
    },
    unknown,
    MutateStatDataGridProps,
    unknown
  >
  clearChart: () => void
  isStatGridDataLoading: boolean
  timezone: Timezone | undefined
  username: string | null | undefined
  validationMessage: string
  isGetDataDisabled: boolean
  onClearFilter: (network: string) => void
  onToggleChanged: (value: string) => void
  showChartWarning: boolean
  setShowChartWarning: (newValue: boolean) => void
  currentView: View<StatView>
  updateView: <K extends keyof StatView>(
    componentName: K,
    settings: StatView[K],
    override?: boolean,
    setViewDirty?: boolean
  ) => void
  isViewLoaded: boolean
  totalCount: number
  setFwa: (value: boolean) => void
  selectedDefaultMarkets: number[]
}
function ConfigureKpiStatData({
  username,
  network,
  region,
  timezone,
  vendor,
  mutate,
  clearChart,
  isStatGridDataLoading,
  statGridDataError,
  isStatGridDataError,
  validationMessage,
  isGetDataDisabled,
  onClearFilter,
  onToggleChanged,
  showChartWarning,
  setShowChartWarning,
  currentView,
  updateView,
  isViewLoaded,
  totalCount,
  setFwa,
  selectedDefaultMarkets
}: ConfigureKpiStatDataProps) {
  const dispatch = useDispatch()
  const location = useLocation()
  const geoFenceCKArr = (location.state as { geoFenceCK?: any })?.geoFenceCK || null
  // const maxRecords = useSelector((state: IRootState) => state.StatReducer.maxRecords)
  const maxRecords = currentView.view.maxRecords ?? '5000'
  const filterData4Gor5G = network === '5G' ? filterConfig5G : filterConfig4G
  const [gotoGetData, setGotoGetData] = useState<boolean>(false)
  const [groupEnbBy, setGroupEnbBy] = useState<string>(currentView.view.setGroupENBsBy ?? getDefaultEnbGroupBy(network))
  const regionRef = useRef<string>(region)
  const viewnameRef = useRef(currentView.viewname)
  const mktEnbSectorCarrierRef = useRef(currentView.view.setMktEnbSectorCarrier)
  const networkRef = useRef(network)
  //User default market code
  const [prevNetwork, setPrevNetwork] = useState('')
  const [prevRegion, setPrevRegion] = useState('')
  const [prevDefaultMarkets, setPreviousDefaultMarkets] = useState(selectedDefaultMarkets)
  const kpiDrillDownMktValue = window.localStorage.getItem('kpiQueryDrillDownMkt')
  const chartGotoTimestamp = window.localStorage.getItem('chartGotoTimestamp')
  const [isFromStatSectorDetails, setIsFromStatSectorDetails] = useState<boolean>(false)

  // Single useEffect to update all refs
  useEffect(() => {
    viewnameRef.current = currentView.viewname
    mktEnbSectorCarrierRef.current = currentView.view.setMktEnbSectorCarrier
    if (network !== prevNetwork) {
      onToggleChanged(network)
    }
    networkRef.current = network
    regionRef.current = region
    //onToggleChanged(network)
  }, [currentView.viewname, currentView.view.setMktEnbSectorCarrier, network, region, selectedDefaultMarkets, vendor])

  //  New state to track the previous network and region
  // const [showRollUpError, setShowRollUpError] = useState<boolean>(false)
  // const [rollUpdays, setRollUpDays] = useState<string>('')
  // const [selectedHoursRollup, setSelectedHoursRollup] = useState<string>('')
  // const [fwaData, setfwaData] = useState(currentView?.view?.fwaData || false)
  const fwaData = currentView?.view?.fwaData || false

  // Markets dropdown state
  const [marketOptions, setMarketOptions] = useState<{ id: number; value: number; label: string }[]>([])
  const selectedMarkets = useMemo(() => currentView?.view?.selectedMarkets ?? [], [currentView?.view?.selectedMarkets])
  const prevRegionForMarkets = useRef(region)
  const prevNetworkForMarkets = useRef(network)

  const fetchMarketOptions = useCallback(async () => {
    try {
      const technology = network || '4G'
      const marketsUrl = API_Config[technology as keyof typeof API_Config]?.marketsUrl
      if (!marketsUrl) return
      const response = await fetchMarketData({}, marketsUrl, '_' + technology)
      const marketData = response[0] ? response[0].resultData[0] : null
      if (marketData && marketData.Market) {
        const options = marketData.Market.map((market: number) => ({
          id: market,
          value: market,
          label: market.toString()
        })).sort((a: { value: number }, b: { value: number }) => a.value - b.value)
        setMarketOptions(options)
      } else {
        setMarketOptions([])
      }
    } catch (error) {
      console.error('Error fetching market options:', error)
      setMarketOptions([])
    }
  }, [network])

  useEffect(() => {
    fetchMarketOptions()
  }, [fetchMarketOptions])

  // Reset selected markets when region or network changes (not on initial mount)
  useEffect(() => {
    if (region !== prevRegionForMarkets.current || network !== prevNetworkForMarkets.current) {
      prevRegionForMarkets.current = region
      prevNetworkForMarkets.current = network
      updateView('selectedMarkets', [])
    }
  }, [region, network])

  const onChangeMarketDropdown = (selectedValues: { value: number }[]) => {
    const markets = selectedValues.map((e) => e.value)
    updateView('selectedMarkets', markets)
    // Clear carrier key when markets are selected
    if (markets.length > 0) {
      updateView('setMktEnbSectorCarrier', '')
    }
  }

  const onMarketInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateView('setMktEnbSectorCarrier', e.target.value)
    // Clear selected markets when carrier key is entered
    if (e.target.value.trim() !== '') {
      updateView('selectedMarkets', [])
    }
  }

  const getSelectedMarketOptions = (markets: number[]) => {
    if (!markets || markets.length === 0) return []
    return marketOptions.filter((option) => markets.includes(option.value))
  }

  const isCarrierKeyDisabled = selectedMarkets.length > 0
  const isMarketsDisabled = (currentView.view.setMktEnbSectorCarrier ?? '').trim() !== ''

  const selectedGroupTimeOption = groupTimeOptions.find(
    (option) => option.value === currentView.view.setSelectedGroupTimeBy
  ) ?? { value: 'hour', label: 'Hourly', id: 'hour' }

  const selectedTimeOption = timeOptions.find((option) => option.value === currentView.view.setSelectedTimeFrame) ?? {
    value: 'today',
    label: 'Today',
    id: 'today'
  }

  const selected1Min5MinTimeOption = kpiDrillDownMktValue
    ? { value: '60min', label: 'Last 60 Minutes', id: '60min' }
    : (timeOptions1Min5MinRollup.find((option) => option.value === currentView.view.setSelectedTimeFrame) ?? {
        value: 'last12hour',
        label: 'Last 12 Hour',
        id: 'Last12Hours'
      })

  const selected15MinTimeOption = timeOptions15Minute.find(
    (option) => option.value === currentView.view.setSelectedTimeFrame
  ) ?? { value: 'today', label: 'Today', id: 'today' }

  // let delay = null
  // if (currentView.refresh === 'twomin') {
  //   delay = 120000
  // } else if (currentView.refresh === '5min') {
  //   delay = 300000
  // } else if (currentView.refresh === '15min') {
  //   delay = 900000
  // } else if (currentView.refresh === '30min') {
  //   delay = 1800000
  // } else if (currentView.refresh === '60min') {
  //   delay = 3600000
  // }

  // useInterval(() => {
  //   onSubmit()
  // }, delay)

  const setInterval = useCallback(
    (dates: [Moment | null, Moment | null] | null) => {
      if (dates && isValidTimeInterval(dates)) {
        const StartDate = dates[0]?.valueOf()
        const EndDate = dates[1]?.valueOf()
        let duration = (EndDate - StartDate) / 1000
        duration /= 60 * 60 // duration in hours
        // For 1Minute, 5Minutes, or 15Minutes, allow up to 96 hours (4 days)
        if (
          (currentView.view.setSelectedGroupTimeBy === '1Minute' ||
            currentView.view.setSelectedGroupTimeBy === '5Minutes' ||
            currentView.view.setSelectedGroupTimeBy === '15Minutes') &&
          duration > 96
        ) {
          toast(`Max 96 hr time interval allowed`, {
            position: 'top-center',
            type: 'info'
          })
          updateView('setSelectedTimeFrame', 'last12hour')
        } else {
          updateView('setTimeInterval', [dates[0].toString(), dates[1].toString()])
        }
      }
    },
    [updateView]
  )
  const setTimeIntervalRollup = useCallback(
    (dates: (Moment | null) | null) => {
      const momentDate = moment(dates?.toString())
      updateView('setHourTimeInterval', momentDate.hours() + '.' + momentDate.minutes())
    },
    [updateView]
  )

  useEffect(() => {
    let timeout: NodeJS.Timeout
    if (geoFenceCKArr && geoFenceCKArr.length > 0) {
      onToggleChanged((location.state as { network: string }).network)
      timeout = setTimeout(() => {
        updateView('setMktEnbSectorCarrier', geoFenceCKArr.toString())
      }, 100)
    }
    return () => {
      clearTimeout(timeout)
    }
  }, [geoFenceCKArr])

  const getDefaultValue = (markets: number[], technology: string) => {
    return formatMarketsForQuery(markets, technology)
  }

  // Use a single useEffect to handle all market-related logic
  // This should only run when isViewLoaded becomes true (first time view loads)
  useEffect(() => {
    const shouldDefaultMarketBeSet =
      currentView?.viewname === '' &&
      network === getCookie('defaultTechnology') &&
      region === getCookie('defaultRegion') &&
      !window.localStorage.getItem('StatSectorDetails')
    const mkt = getDefaultValue(selectedDefaultMarkets, getCookie('defaultTechnology'))

    // Check if the network or region has changed.
    if (currentView.technology !== prevNetwork || region !== prevRegion) {
      // updateView('mktEnbSectorCarrier', '')
      setPrevNetwork(network)
      setPrevRegion(region)
      if (shouldDefaultMarketBeSet) {
        setPreviousDefaultMarkets(selectedDefaultMarkets)
        updateView('setMktEnbSectorCarrier', mkt)
      }
      return // Exit early to avoid setting the default market right after clearing it
    }

    if (
      (prevDefaultMarkets !== selectedDefaultMarkets || mkt !== currentView?.view?.setMktEnbSectorCarrier) &&
      shouldDefaultMarketBeSet //&&
      //(!userView?.view?.mktEnbSectorCarrier || userView?.view?.mktEnbSectorCarrier.trim() === '')
    ) {
      setPreviousDefaultMarkets(selectedDefaultMarkets)
      if (mkt !== currentView?.view?.setMktEnbSectorCarrier) {
        updateView('setMktEnbSectorCarrier', mkt)
        // updateView('setMktEnbSectorCarrier', mkt)
      }
    }
  }, [selectedDefaultMarkets, currentView.technology, region, currentView.viewname])

  useEffect(() => {
    if (!isViewLoaded) return
    if (window.localStorage.getItem('chartGotoNetwork') && window.localStorage.getItem('chartGotoMarket')) {
      const savedNetwork = window.localStorage.getItem('chartGotoNetwork')
      const savedFilter = JSON.parse(window.localStorage.getItem('chartGotoMarket') || '')
      const kpiDrilldownValue = window.localStorage.getItem('kpiQueryDrillDown')
      if (savedNetwork && savedFilter) {
        setTimeout(() => {
          onToggleChanged(savedNetwork)
          updateView('setGroupENBsBy', savedNetwork === '5G' ? '5GMkt.gNB.DU.*.*' : '4GMkt.eNB.*.*')

          // Handle both new format (pre-formatted strings) and old format (individual properties)
          let carrierKeyValue = ''
          if (savedNetwork === '4G') {
            // Check for new format first, then fall back to old format
            carrierKeyValue =
              savedFilter.mktEnbSectorCarrier ||
              (savedFilter.market ? savedFilter.market + `.` + (savedFilter.eNB ? savedFilter.eNB : `*`) + `.*.*` : '')
          } else {
            // Check for new format first, then fall back to old format
            carrierKeyValue =
              savedFilter.mktGnbDuSectorCarrier ||
              (savedFilter.market
                ? savedFilter.market +
                  `.` +
                  (savedFilter.gNB ? savedFilter.gNB : `*`) +
                  `.` +
                  (savedFilter.DU ? savedFilter.DU : `*`) +
                  `.*.*`
                : '')
          }

          if (kpiDrilldownValue) {
            updateView('setSelectedTimeFrame', '7d')
            updateView('clientSelectedKPIs', [kpiDrilldownValue])
          }

          updateView('setMktEnbSectorCarrier', carrierKeyValue)
          if (kpiDrillDownMktValue) {
            updateView('setSelectedGroupTimeBy', '1Minute')
            updateView('clientSelectedKPIs', [kpiDrillDownMktValue])
            const rawTimestamp = String(chartGotoTimestamp || '').trim()
            const dateTime = moment(rawTimestamp, ['YYYY-MM-DD HH:mm:ss', 'YYYY-MM-DD HH:mm', 'YYYY-MM-DDTHH:mm:ss'], true)
            let minute = dateTime.isValid() ? dateTime.clone() : null
            if (!minute && rawTimestamp) {
              const timeOnly = moment(rawTimestamp, ['HH:mm', 'H:mm', 'HH:mm:ss'], true)
              if (timeOnly.isValid()) {
                minute = moment()
                  .hour(timeOnly.hour())
                  .minute(timeOnly.minute())
                  .second(0)
                  .millisecond(0)
                if (minute.isAfter(moment())) {
                  minute.subtract(1, 'day')
                }
              }
            }
            if (minute) {
              updateView('setSelectedTimeFrame', 'SpecificInterval')
              updateView('setTimeInterval', [
                minute.clone().startOf('minute').format('YYYY-MM-DD HH:mm:ss'),
                minute.clone().startOf('minute').add(59, 'seconds').format('YYYY-MM-DD HH:mm:ss')
              ])
            } else {
              updateView('setSelectedTimeFrame', '60min')
            }
          } else {
            updateView('setSelectedGroupTimeBy', 'hour')
          }
          setGotoGetData(true)
        }, 1000)
      }

      setTimeout(() => {
        window.localStorage.removeItem('chartGotoNetwork')
        window.localStorage.removeItem('chartGotoMarket')
        window.localStorage.removeItem('kpiQueryDrillDown')
        window.localStorage.removeItem('kpiQueryDrillDownMkt')
        window.localStorage.removeItem('chartGotoTimestamp')
      }, 500)
    }
    const savedNetwork = window.localStorage.getItem('StatNetworkDetails')
    const timezone = moment.tz.guess()
    const endTime = moment().tz(timezone)
    const startTime = moment(endTime).subtract(statHourlyDateLimit, 'day')
    if (savedNetwork) {
      onToggleChanged(savedNetwork)
      updateView(
        'setGroupENBsBy',
        savedNetwork === '5G' ? '5GMkt.gNB.DU.5GSector.5GCarrier' : '4GMkt.eNB.4GSector.4GCarrier'
      )

      window.localStorage.removeItem('StatNetworkDetails')
    }

    const savedFilter = window.localStorage.getItem('StatSectorDetails') || ''
    if (savedFilter && currentView?.view?.setMktEnbSectorCarrier !== savedFilter) {
      updateView('setMktEnbSectorCarrier', savedFilter)
      setIsFromStatSectorDetails(true)
      updateView('setSelectedGroupTimeBy', 'hour')

      setTimeout(() => {
        updateView('setSelectedTimeFrame', '30d')
        window.localStorage.removeItem('StatSectorDetails')
      }, 500)
    }
    const savedSectorDetails = window.localStorage.getItem('STATSECTORDETAILS') || ''
    const kpiBundling = window.localStorage.getItem('KpiBundling') || ''
    
    if (savedSectorDetails && savedSectorDetails.trim() !== '') {
        const parsedDetails = JSON.parse(savedSectorDetails)
        let carrierKeyValue = ''
        
        if (typeof parsedDetails === 'object' && parsedDetails !== null) {
          if (parsedDetails.carrier_key) {
            carrierKeyValue = parsedDetails.carrier_key
          }
        } else if (typeof parsedDetails === 'string') {
          carrierKeyValue = parsedDetails
        }
        
        if (carrierKeyValue && currentView?.view?.setMktEnbSectorCarrier !== carrierKeyValue) {
          const carrierPartCount = carrierKeyValue.split('.').length
          if (carrierPartCount === 5) {
            onToggleChanged('5G')
          } else if (carrierPartCount === 4) {
            onToggleChanged('4G')
          }
          
          updateView('setMktEnbSectorCarrier', carrierKeyValue)
          setIsFromStatSectorDetails(true)
          updateView('setSelectedGroupTimeBy', 'hour')
          
          if (kpiBundling && kpiBundling.trim() !== '') {
            updateView('clientSelectedKPIs', [kpiBundling])
            updateView('selectedChartKPIs', [kpiBundling])
            if (kpiBundling.toUpperCase().includes('FWA')) {
              updateView('fwaData', true)
              setFwa(true)
            }
          }
          
          setTimeout(() => {
            updateView('setSelectedTimeFrame', '7d')
            window.localStorage.removeItem('STATSECTORDETAILS')
            window.localStorage.removeItem('KpiBundling')
            setGotoGetData(true)
          }, 1500)
        } else {
           setTimeout(() => {
            updateView('setSelectedTimeFrame', 'today')
            window.localStorage.removeItem('STATSECTORDETAILS')
            window.localStorage.removeItem('KpiBundling')
          }, 500)
         
        }
      
    }

    // setShowRollUpError(false)
  }, [isViewLoaded, onToggleChanged, setInterval, updateView])

  const onMarketChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateView('setMktEnbSectorCarrier', e.target.value)
  }

  const disabledDate = (current: Moment) => {
    const selectedGroupTimeBy = currentView.view.setSelectedGroupTimeBy ?? 'hour'
    const today = moment().endOf('day')
    let minDate = moment()
    if (
      selectedGroupTimeBy === '1Minute' ||
      selectedGroupTimeBy === '5Minutes' ||
      selectedGroupTimeBy === '15Minutes'
    ) {
      minDate = today.clone().subtract(4, 'days') // 4 days total (today + 4 previous)
    } else if (selectedGroupTimeBy === 'hour') {
      minDate = today.clone().subtract(60, 'days') // 60 days (about 2 months)
    } else if (selectedGroupTimeBy === 'daily') {
      minDate = today.clone().subtract(365, 'days') // 365 days (about 1 year)
    }
    return current.isBefore(minDate) || current.isAfter(today)
  }
  // If TimeFrame is 'maxTime', auto-select the max allowed range for the group
  useEffect(() => {
    if (currentView.view.setSelectedTimeFrame === 'maxTime') {
      const selectedGroupTimeBy = currentView.view.setSelectedGroupTimeBy ?? 'hour'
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
      }
      const [currentStart, currentEnd] = currentView.view.setTimeInterval || []
      const isAlreadyMax =
        currentStart &&
        currentEnd &&
        moment(currentStart).isSame(minDate, 'day') &&
        moment(currentEnd).isSame(today, 'day')
      if (!isAlreadyMax) {
        updateView('setTimeInterval', [minDate.toString(), today.toString()])
      }
    }
  }, [
    currentView.view.setSelectedTimeFrame,
    currentView.view.setSelectedGroupTimeBy,
    currentView.view.setTimeInterval,
    updateView
  ])

  const handleGroupEnbBy = (value: string) => {
    updateView('setGroupENBsBy', value)
    setGroupEnbBy(value)
  }

  const onSubmit = () => {
    // setShowRollUpError(false)
    mutate({
      vendor,
      groupENBsBy: currentView.view.setGroupENBsBy ?? getDefaultEnbGroupBy(network),
      mktEnbSectorCarrier: currentView.view.setMktEnbSectorCarrier ?? '',
      network,
      selectedDays: currentView.view.setSelectedDays ?? [],
      selectedGroupTimeBy: currentView.view.setSelectedGroupTimeBy ?? 'hour',
      selectedHours: currentView.view.setSelectedHours ?? [],
      selectedKPIs: currentView.view.clientSelectedKPIs ?? [],
      selectedTimeFrame: isFromStatSectorDetails ? '30d' : (currentView.view.setSelectedTimeFrame ?? 'today'),
      timeInterval: currentView.view.setTimeInterval,
      region,
      timezone,
      username,
      maxRecords,
      setHourTimeInterval: currentView.view.setHourTimeInterval,
      fwaData,
      ...(selectedMarkets.length > 0 && { marketIds: selectedMarkets })
    })
    dispatch({
      type: SETSTATMAXRECORDS,
      payload: currentView.view.maxRecords ?? '5000'
    })
    setShowChartWarning(false)
    clearChart()
    setIsFromStatSectorDetails(false)
  }

  const savedNetwork = useRef(network)
  useEffect(() => {
    if (savedNetwork.current !== network) {
      savedNetwork.current = network
      if (network === '4G') {
        updateView('setGroupENBsBy', '4GMkt.eNB.4GSector.4GCarrier')
      } else {
        updateView('setGroupENBsBy', '5GMkt.gNB.DU.5GSector.5GCarrier')
      }
    }
  }, [network, updateView])

  useEffect(() => {
    if (gotoGetData && currentView.view.clientSelectedKPIs && currentView.view.clientSelectedKPIs?.length > 0) {
      mutate({
        vendor,
        groupENBsBy: currentView.view.setGroupENBsBy ?? getDefaultEnbGroupBy(network),
        mktEnbSectorCarrier: currentView.view.setMktEnbSectorCarrier ?? '',
        network,
        selectedDays: currentView.view.setSelectedDays ?? [],
        selectedGroupTimeBy: currentView.view.setSelectedGroupTimeBy ?? 'hour',
        selectedHours: currentView.view.setSelectedHours ?? [],
        selectedKPIs: currentView.view.clientSelectedKPIs ?? [],
        selectedTimeFrame: isFromStatSectorDetails ? '7d' : (currentView.view.setSelectedTimeFrame ?? 'today'),
        timeInterval: currentView.view.setTimeInterval,
        region,
        timezone,
        username,
        maxRecords,
        setHourTimeInterval: currentView.view.setHourTimeInterval,
        fwaData,
        ...(selectedMarkets.length > 0 && { marketIds: selectedMarkets })
      })
      dispatch({
        type: SETSTATMAXRECORDS,
        payload: currentView.view.maxRecords ?? '5000'
      })
      setShowChartWarning(false)
      clearChart()
      setGotoGetData(false)
    }
  }, [
    clearChart,
    currentView.view,
    dispatch,
    gotoGetData,
    maxRecords,
    mutate,
    network,
    region,
    setShowChartWarning,
    timezone,
    username,
    vendor,
    fwaData
  ])

  useEffect(() => {
    if (isViewLoaded && (currentView.viewname !== viewnameRef.current || region !== regionRef.current)) {
      // if (currentView.viewname !== viewnameRef.current)
      //   console.log(`viewname changed: ${viewnameRef.current} -> ${currentView.viewname} `)
      // if (region !== regionRef.current) console.log(`region changed: ${regionRef.current} => ${region}`)

      viewnameRef.current = currentView.viewname
      regionRef.current = region
      onToggleChanged(network)

      if (window.localStorage.getItem('StatNetworkDetails')) {
        return
      }

      if (window.localStorage.getItem('chartGotoNetwork') && window.localStorage.getItem('chartGotoMarket')) {
        return
      }

      if (
        currentView.viewname &&
        currentView.view.setMktEnbSectorCarrier &&
        currentView.view.clientSelectedKPIs &&
        currentView.view.clientSelectedKPIs.length > 0
      ) {
        mutate({
          vendor,
          groupENBsBy: currentView.view.setGroupENBsBy ?? getDefaultEnbGroupBy(network),
          mktEnbSectorCarrier: currentView.view.setMktEnbSectorCarrier ?? '',
          network,
          selectedDays: currentView.view.setSelectedDays ?? [],
          selectedGroupTimeBy: currentView.view.setSelectedGroupTimeBy ?? 'hour',
          selectedHours: currentView.view.setSelectedHours ?? [],
          selectedKPIs: currentView.view.clientSelectedKPIs ?? [],
          selectedTimeFrame: currentView.view.setSelectedTimeFrame ?? 'today',
          timeInterval: currentView.view.setTimeInterval,
          region,
          timezone,
          username,
          maxRecords,
          setHourTimeInterval: currentView.view.setHourTimeInterval,
          fwaData,
          ...(selectedMarkets.length > 0 && { marketIds: selectedMarkets })
        })
        dispatch({
          type: SETSTATMAXRECORDS,
          payload: currentView.view.maxRecords ?? '5000'
        })
        setShowChartWarning(false)
        clearChart()
      }
    }
  }, [
    onToggleChanged,
    clearChart,
    currentView,
    dispatch,
    isViewLoaded,
    maxRecords,
    mutate,
    network,
    region,
    setShowChartWarning,
    timezone,
    username,
    vendor,
    fwaData
  ])

  useEffect(() => {
    if (isViewLoaded) {
      const getGroupTimeBy = currentView.view.setSelectedGroupTimeBy ?? 'hour'
      const getSelectedTimeFrame = currentView.view.setSelectedTimeFrame
      if (getGroupTimeBy === 'hour') {
        const checkIfTimeOptionExist = timeOptions?.find((option) => option.value === getSelectedTimeFrame)
        if (checkIfTimeOptionExist === undefined) {
          updateView('setSelectedTimeFrame', 'today')
        }
      }
      const setViewDirty = currentView.view.setSelectedGroupTimeBy ? true : false
      updateView('setTimeInterval', ['', ''], false, setViewDirty)
    }
  }, [currentView.view.setSelectedGroupTimeBy])

  const updateGroupByTimeDD = (groupTimeByVal: string) => {
    updateView('setSelectedGroupTimeBy', groupTimeByVal)

    // default time frame if new group time by doesn't allow the current time frame
    const currentTimeFrame = currentView.view.setSelectedTimeFrame
    const [currentStart, currentEnd] = currentView.view.setTimeInterval || []
    const today = moment().endOf('day')
    let minDate = moment()
    let maxDuration = null
    if (groupTimeByVal === '1Minute' || groupTimeByVal === '5Minutes' || groupTimeByVal === '15Minutes') {
      if (
        !timeOptions1Min5MinRollup.find((option) => option.value === currentTimeFrame) &&
        groupTimeByVal !== '15Minutes'
      ) {
        updateView('setSelectedTimeFrame', 'last12hour')
      } else if (
        !timeOptions15Minute.find((option) => option.value === currentTimeFrame) &&
        groupTimeByVal === '15Minutes'
      ) {
        updateView('setSelectedTimeFrame', 'last12hour')
      }
      minDate = today.clone().subtract(4, 'days')
      maxDuration = 96 // hours
    } else if (groupTimeByVal === 'hour') {
      minDate = today.clone().subtract(59, 'days')
      maxDuration = 24 * 60
      if (!timeOptions.find((option) => option.value === currentTimeFrame)) {
        updateView('setSelectedTimeFrame', 'today')
      }
    } else if (groupTimeByVal === 'daily') {
      minDate = today.clone().subtract(364, 'days')
      maxDuration = 24 * 365
      if (!timeOptions.find((option) => option.value === currentTimeFrame)) {
        updateView('setSelectedTimeFrame', 'today')
      }
    }

    // If current interval is set and exceeds the new max, reset to max allowed
    if (currentStart && currentEnd) {
      const start = moment(currentStart)
      const end = moment(currentEnd)
      const duration = end.diff(start, 'hours')
      if (maxDuration !== null && duration > maxDuration) {
        // For minute groups, set end to now and start to now - maxDuration
        let newEnd = moment()
        let newStart = moment().subtract(maxDuration, 'hours')
        // For hour/daily, keep previous logic (minDate/today)
        if (!(groupTimeByVal === '1Minute' || groupTimeByVal === '5Minutes' || groupTimeByVal === '15Minutes')) {
          newStart = minDate
          newEnd = today
        }
        updateView('setTimeInterval', [newStart.toString(), newEnd.toString()])
        toast(`Time interval reset: Max allowed for this group is ${maxDuration} hours.`, {
          position: 'top-center',
          type: 'info'
        })
      }
    }
  }

  const clientSelectedKPIs = currentView.view.clientSelectedKPIs ?? []
  const [startTime, endTime] = currentView.view.setTimeInterval ?? []
  const timeInterval: [Moment, Moment] = [moment(startTime), moment(endTime)]

  return (
    <Grid centered style={{ margin: '0.5rem 0.5rem' }}>
      <span
        style={{
          fontWeight: 'bold',
          padding: '0px',
          marginTop: '0.5rem',
          marginBottom: '0.5rem',
          fontFamily: '"nhg-text-roman"'
        }}
      >
        Key Fields
      </span>
      <Grid.Row md={1} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
        {filterData4Gor5G.map((each, index) => {
          if (each.type === 'input') {
            return (
              <Grid.Column width={16} key={index}>
                <Label>{each.label}</Label>
                <Input
                  id='statsCarrierKey'
                  placeholder='Enter Value'
                  value={currentView.view.setMktEnbSectorCarrier ?? ''}
                  onChange={onMarketInputChange}
                  disabled={isCarrierKeyDisabled}
                />
              </Grid.Column>
            )
          } else if (each.type === 'select' && each.options) {
            let selectedOption = each.options.find((option) => option.value === currentView.view.setGroupENBsBy)
            if (!selectedOption) {
              selectedOption =
                network === '4G'
                  ? {
                      id: 'mktEnbSectorCarrier',
                      label: 'Mkt_4G.eNB.Sector_4G.Carrier_4G',
                      value: '4GMkt.eNB.4GSector.4GCarrier'
                    }
                  : {
                      id: 'mktEnbSectorCarrier',
                      label: 'Mkt_5G.gNB.DU.Sector_5G.Carrier_5G',
                      value: '5GMkt.gNB.DU.5GSector.5GCarrier'
                    }
            }
            return (
              <Grid.Column
                width={16}
                key={index}
                style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}
              >
                <Label>{each.label}</Label>
                <Select
                  value={selectedOption}
                  options={each.options}
                  onChange={(option) => {
                    if (option) {
                      handleGroupEnbBy(option.value)
                    }
                  }}
                  placeholder='Choose'
                />
              </Grid.Column>
            )
          } else {
            return null
          }
        })}
      </Grid.Row>
      <Grid.Row md={1} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
        <Grid.Column width={16}>
          <Label>Markets</Label>
          <CheckboxMultiSelect
            name='stat-markets'
            placeholder='Markets'
            options={marketOptions}
            value={getSelectedMarketOptions(selectedMarkets)}
            onChange={(values) => onChangeMarketDropdown(values.map((e) => ({ value: e.value })))}
            labelKey='label'
            valueKey='value'
            id='stat-markets'
            disabled={isMarketsDisabled}
          />
        </Grid.Column>
      </Grid.Row>
      <span
        style={{
          fontWeight: 'bold',
          padding: '0px',
          marginTop: '0.5rem',
          marginBottom: '0.5rem',
          fontFamily: '"nhg-text-roman"'
        }}
      >
        Time Fields
      </span>
      <Grid.Row md={2} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
        <Grid.Column width={8}>
          <Label>Days</Label>
          <CheckboxMultiSelect
            name='days'
            labelKey='value'
            valueKey='value'
            value={currentView.view.setSelectedDays?.map((value) => ({ value })) ?? []}
            onChange={(option) => {
              updateView(
                'setSelectedDays',
                option.map((e) => e.value)
              )
            }}
            options={daysOptions}
            disabled={currentView.view.setSelectedTimeFrame !== 'SpecificInterval'}
          />
        </Grid.Column>
        <Grid.Column width={8}>
          <Label>Hours</Label>
          <CheckboxMultiSelect
            name='hours'
            labelKey='value'
            valueKey='value'
            value={currentView.view.setSelectedHours?.map((value) => ({ value })) ?? []}
            onChange={(option) => {
              updateView(
                'setSelectedHours',
                option.map((e) => e.value)
              )
            }}
            options={hoursOptions}
            disabled={
              currentView.view.setSelectedGroupTimeBy === 'daily' ||
              currentView.view.setSelectedTimeFrame !== 'SpecificInterval'
            }
          />
        </Grid.Column>
      </Grid.Row>
      <Grid.Row style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
        <Grid.Column width={16}>
          <Label>Group Time By</Label>
          <Select
            value={selectedGroupTimeOption}
            options={groupTimeOptions}
            onChange={(option) => {
              updateGroupByTimeDD(option?.value ?? '')
            }}
            placeholder='Choose GroupTimeBy'
          />
        </Grid.Column>
      </Grid.Row>
      <Grid.Row
        style={{
          marginBottom: '0.5px',
          marginTop: '0.5px',
          padding: '0px'
        }}
      >
        <Grid.Column>
          <Checkbox
            style={{
              margin: '10px'
            }}
            name='checkbox'
            id='statsfwa'
            onCheckedChange={(checked) => {
              checked = Boolean(checked)
              setFwa(checked)
              updateView('fwaData', checked)
            }}
            checked={fwaData}
          ></Checkbox>
          <CheckboxLabel>Only FWA</CheckboxLabel>
        </Grid.Column>
      </Grid.Row>
      <span
        style={{
          fontWeight: 'bold',
          padding: '0px',
          marginTop: '0.5rem',
          marginBottom: '0.5rem',
          fontFamily: '"nhg-text-roman"'
        }}
      >
        Grid Configuration
      </span>
      <Grid.Row md={2} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
        <Grid.Column width={8}>
          <Label>TimeFrame</Label>
          <Select
            value={
              currentView.view.setSelectedGroupTimeBy === '1Minute' ||
              currentView.view.setSelectedGroupTimeBy === '5Minutes'
                ? selected1Min5MinTimeOption
                : currentView.view.setSelectedGroupTimeBy === '15Minutes'
                  ? selected15MinTimeOption
                  : selectedTimeOption
            }
            options={
              currentView.view.setSelectedGroupTimeBy === '1Minute' ||
              currentView.view.setSelectedGroupTimeBy === '5Minutes'
                ? timeOptions1Min5MinRollup
                : currentView.view.setSelectedGroupTimeBy === '15Minutes'
                  ? timeOptions15Minute
                  : timeOptions
            }
            onChange={(option) => updateView('setSelectedTimeFrame', option?.value)}
          />
        </Grid.Column>
        <Grid.Column width={8}>
          <Label>
            Max Records <Asterisk />
          </Label>
          <Input
            required
            value={maxRecords}
            onChange={(e) => {
              updateView('maxRecords', e.target.value)
              dispatch({
                type: SETSTATMAXRECORDS,
                payload: e.target.value
              })
            }}
          />
          {maxRecords.length >= maxRecordsLength && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              Max Records should be less than or equal to {maxRecordsLength - 1} digits.
            </span>
          )}
        </Grid.Column>
      </Grid.Row>
      <Grid.Row columns={1} style={{ margin: '1px', padding: '5px 0px' }}>
        <Grid.Column width={16}>
          {currentView.view.setSelectedTimeFrame === 'SpecificHourInterval' && (
            <TimePicker
              format={'HH:mm'}
              showNow={false}
              onOk={setTimeIntervalRollup}
              disabledTime={() => {
                if (currentView.view.setSelectedGroupTimeBy !== '15Minutes') {
                  return { disabledHours: () => [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23] }
                }
                return {}
              }}
              size='middle'
              value={
                currentView?.view?.setHourTimeInterval ? moment(currentView?.view?.setHourTimeInterval, 'HH:mm') : null
              }
            />
          )}
          {currentView.view.setSelectedTimeFrame === 'SpecificInterval' && (
            <RangePicker
              style={{ width: 'inherit' }}
              value={
                currentView.view.setTimeInterval &&
                currentView.view.setTimeInterval[0] &&
                currentView.view.setTimeInterval[1]
                  ? [moment(currentView.view.setTimeInterval[0]), moment(currentView.view.setTimeInterval[1])]
                  : [null, null]
              }
              disabledDate={disabledDate}
              onOk={setInterval}
              showTime={{
                hideDisabledOptions: true
              }}
              format={currentView.view.setSelectedGroupTimeBy === 'daily' ? 'YYYY-MM-DD' : 'YYYY-MM-DD HH'}
            />
          )}
        </Grid.Column>
      </Grid.Row>

      <Grid.Row columns={2} style={{ margin: 0, padding: 0 }}>
        <Grid.Column style={{ textAlign: 'center' }}>
          <Button disabled={isGetDataDisabled || isStatGridDataLoading} onClick={onSubmit}>
            Get Data
          </Button>
        </Grid.Column>
        <Grid.Column style={{ textAlign: 'center' }}>
          <Button onClick={() => onClearFilter(network)}>Clear Filter</Button>
        </Grid.Column>
      </Grid.Row>
      <Grid.Row
        columns={1}
        style={{ marginBottom: '15px', paddingBottom: '0px', paddingTop: '0px', marginTop: '15px' }}
      >
        <Grid.Column style={{ textAlign: 'center' }}>
          <Message
            hidden={currentView.view.setMktEnbSectorCarrier === '' || validationMessage === ''}
            style={{ textAlign: 'center' }}
          >
            <p>{validationMessage}</p>
          </Message>
          <Message hidden={clientSelectedKPIs?.length > 0} negative={true}>
            <p>Please select at least one or more KPIs from KPIs tab</p>
          </Message>
          {showChartWarning && (
            <Message negative>
              <p style={{ fontSize: 'medium' }}>
                Warning: The chart cannot plot this many records and KPIs. Please narrow search and / or select fewer
                KPIs.
              </p>
            </Message>
          )}
          {/* <Message hidden={!showRollUpError} negative={true}>
            <p style={{ fontSize: 'medium' }}>
              Warning: The total hours for the selected timeframe is <b>{selectedHoursRollup}</b>. For{' '}
              {currentView.view.setSelectedGroupTimeBy} rollup the hours should be lesser than or equal to{' '}
              <b>{rollUpdays}</b> hours. Please adjust the date and time accordingly{' '}
            </p>
          </Message> */}
          {isStatGridDataError && statGridDataError instanceof Error && (
            <Message negative>{statGridDataError.message}</Message>
          )}
        </Grid.Column>
      </Grid.Row>
    </Grid>
  )
}

export default ConfigureKpiStatData
