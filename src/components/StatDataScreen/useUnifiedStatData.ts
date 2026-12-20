import { useState, useCallback, useEffect, useRef } from 'react'
import { UnifiedFilterState } from './UnifiedFilters'
import { useFetchStatDataGrid } from './useFetchStatGridData'
import type { Vendor } from 'components/UserView/UserViews'
import type { Timezone } from 'config/RegionConfig'
import { regExpreesionPatternCheck } from 'Utils/CommonUtils'

interface UseUnifiedStatDataProps {
  vendor: Vendor
  region: string
  timezone: Timezone | undefined
  username: string | null | undefined
}

// Validation patterns - fixed regex patterns (allowing * as single character)
// const validateMarketField4G = RegExp(/^([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)(,([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*))*$/)
// const validateMarketField4G_1M_5M_15M = RegExp(/^\d+\.[\d*]*\.[\d*]*\.[\d*]*$/)
// const validateMarketField5G = RegExp(/^([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)(,([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*)\.([0-9]+|\*))*$/)
// const validateMarketField5G_1M_5M_15M = RegExp(/^\d+\.[\d*]*\.[\d*]*\.[\d*]*\.[\d*]*$/)

const validateMarketField4G = RegExp(/^([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+(|[,]{1}))/)
const validateMarketField4G_1M_5M_15M = RegExp(/^[\d*]+\.[\d*]+\.[\d*]+\.[\d*]+/)
const validateMarketField5G = RegExp(/^([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+(|[,]{1}))/)
const validateMarketField5G_1M_5M_15M = RegExp(/^[\d*]+\.[\d*]+\.[\d*]+\.[\d*]+\.[\d*]+/)

export const useUnifiedStatData = ({ vendor, region, timezone, username }: UseUnifiedStatDataProps) => {
  // Track previous vendor to detect changes
  const prevVendorRef = useRef<Vendor>(vendor)
  
  // Initialize two instances of the stat data hook - one for 4G and one for 5G
  const {
    statGridData: statGridData4G,
    isStatGridDataLoading: isStatGridDataLoading4G,
    statGridDataError: statGridDataError4G,
    isStatGridDataError: isStatGridDataError4G,
    mutateAsync: mutateAsync4G,
    resetStatGridData: resetStatGridData4G
  } = useFetchStatDataGrid()

  const {
    statGridData: statGridData5G,
    isStatGridDataLoading: isStatGridDataLoading5G,
    statGridDataError: statGridDataError5G,
    isStatGridDataError: isStatGridDataError5G,
    mutateAsync: mutateAsync5G,
    resetStatGridData: resetStatGridData5G
  } = useFetchStatDataGrid()

  // Filter state management
  const [filterState, setFilterState] = useState<UnifiedFilterState>({
    '4G': {
      mktEnbSectorCarrier: '',
      groupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
      clientSelectedKPIs: [],
      selectedChartKPIs: []
    },
    '5G': {
      mktGnbDUSectorCarrier: '',
      groupGNBsBy: '5GMkt.gNB.DU.5GSector.5GCarrier',
      clientSelectedKPIs: [],
      selectedChartKPIs: []
    },
    common: {
      setSelectedGroupTimeBy: 'hour',
      setSelectedTimeFrame: 'today',
      maxRecords: '5000',
      setTimeInterval: ['', ''],
      setSelectedHours: [],
      setSelectedDays: [],
      fwaData: false
    }
  })

  // Validation messages state
  const [validationMessages, setValidationMessages] = useState({
    '4G': '',
    '5G': ''
  })

  // Validation function
  // Sync incoming filter values from navigation state (when navigating back from other screens)
  const syncIncomingFilters = useCallback((incomingState: any) => {
    if (!incomingState) return

    const newFilterState = { ...filterState }
    let needsUpdate = false

    // Handle 4G incoming navigation
    if (incomingState.mktEnbSectorCarrier && incomingState.mktEnbSectorCarrier !== filterState['4G'].mktEnbSectorCarrier) {
      newFilterState['4G'] = {
        ...newFilterState['4G'],
        mktEnbSectorCarrier: incomingState.mktEnbSectorCarrier
      }
      needsUpdate = true
    }

    // Handle 5G incoming navigation
    if (incomingState.mktGnbDUSectorCarrier && incomingState.mktGnbDUSectorCarrier !== filterState['5G'].mktGnbDUSectorCarrier) {
      newFilterState['5G'] = {
        ...newFilterState['5G'],
        mktGnbDUSectorCarrier: incomingState.mktGnbDUSectorCarrier
      }
      needsUpdate = true
    }

    if (needsUpdate) {
      setFilterState(newFilterState)
    }
  }, [filterState])

  const validatePatternOnChange = useCallback(
    (val: string, technology: '4G' | '5G', groupTimeBy?: string) => {
      // Use the passed groupTimeBy parameter or get from current state
      const selectedGroupTimeBy = groupTimeBy || filterState.common.setSelectedGroupTimeBy
      
      let validateMarketField
      if (
        selectedGroupTimeBy === '1Minute' ||
        selectedGroupTimeBy === '5Minutes' ||
        selectedGroupTimeBy === '15Minutes'
      ) {
        validateMarketField = technology === '4G' ? validateMarketField4G_1M_5M_15M : validateMarketField5G_1M_5M_15M
      } else {
        validateMarketField = technology === '4G' ? validateMarketField4G : validateMarketField5G
      }
      const screenName = 'Statistics'
      return regExpreesionPatternCheck(screenName, val, validateMarketField, technology)
    },
    [filterState.common.setSelectedGroupTimeBy]
  )

  // Update validation messages when filter patterns, KPIs, or group time by changes
  useEffect(() => {
    const messages = { '4G': '', '5G': '' }

    // Extract values to avoid complex expressions in dependency array
    const pattern4G = filterState['4G'].mktEnbSectorCarrier
    const pattern5G = filterState['5G'].mktGnbDUSectorCarrier
    const kpis4G = filterState['4G'].clientSelectedKPIs
    const kpis5G = filterState['5G'].clientSelectedKPIs
    const groupTimeBy = filterState.common.setSelectedGroupTimeBy

    if (pattern4G) {
      const isValid4G = validatePatternOnChange(pattern4G, '4G', groupTimeBy)
      if (!isValid4G) {
        messages['4G'] = 'Pattern is wrong, please retry eg) 300.50.*.* or *.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By'
      } else if (kpis4G.length === 0) {
        messages['4G'] = 'Please enter 4G KPIs from 4G KPI Selection tab'
      }
    }

    if (pattern5G) {
      const isValid5G = validatePatternOnChange(pattern5G, '5G', groupTimeBy)
      if (!isValid5G) {
        messages['5G'] = 'Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.* OR Please enter market in carrier key if 1,5 or 15 minute is selected as Group Time By'
      } else if (kpis5G.length === 0) {
        messages['5G'] = 'Please enter 5G KPIs from 5G KPI Selection tab'
      }
    }

    setValidationMessages(messages)
  }, [filterState, validatePatternOnChange])

  // Submit function to fetch data for both 4G and 5G
  const submitUnifiedQuery = useCallback(async (options?: { refreshOffsetMinutes?: number }) => {
    const refreshOffsetMinutes = options?.refreshOffsetMinutes
    const pattern4G = filterState['4G'].mktEnbSectorCarrier?.trim() ?? ''
    const pattern5G = filterState['5G'].mktGnbDUSectorCarrier?.trim() ?? ''
    const selectedKPIs4G = filterState['4G'].clientSelectedKPIs
    const selectedKPIs5G = filterState['5G'].clientSelectedKPIs
    const markets4G = filterState['4G'].selectedMarkets ?? []
    const markets5G = filterState['5G'].selectedMarkets ?? []

    const should4G =
      selectedKPIs4G.length > 0 && (markets4G.length > 0 || (!!pattern4G && validatePatternOnChange(pattern4G, '4G')))
    const should5G =
      selectedKPIs5G.length > 0 && (markets5G.length > 0 || (!!pattern5G && validatePatternOnChange(pattern5G, '5G')))

    // Fetch 4G data if pattern and KPIs are provided
    // Wait for 4G to complete before starting 5G to prevent backend conflicts
    if (should4G) {
      try {
        await mutateAsync4G({
          vendor,
          groupENBsBy: filterState['4G'].groupENBsBy,
          mktEnbSectorCarrier: pattern4G,
          network: '4G',
          selectedDays: filterState.common.setSelectedDays,
          selectedGroupTimeBy: filterState.common.setSelectedGroupTimeBy,
          selectedHours: filterState.common.setSelectedHours,
          selectedKPIs: selectedKPIs4G,
          selectedTimeFrame: filterState.common.setSelectedTimeFrame,
          timeInterval: filterState.common.setTimeInterval,
          region,
          timezone,
          username,
          maxRecords: filterState.common.maxRecords,
          setHourTimeInterval: filterState.common.setHourTimeInterval,
          fwaData: filterState.common.fwaData,
          refreshOffsetMinutes,
          ...(markets4G.length > 0 && { marketIds: markets4G })
        })
      } catch (error) {
        console.error('4G API call failed:', error)
      }
    }

    // Fetch 5G data after 4G completes (if both are requested)
    // This prevents KPI mixup on the backend when multiple users are querying
    if (should5G) {
      try {
        await mutateAsync5G({
        vendor,
        groupENBsBy: filterState['5G'].groupGNBsBy,
        mktEnbSectorCarrier: pattern5G,
        network: '5G',
        selectedDays: filterState.common.setSelectedDays,
        selectedGroupTimeBy: filterState.common.setSelectedGroupTimeBy,
        selectedHours: filterState.common.setSelectedHours,
        selectedKPIs: selectedKPIs5G,
        selectedTimeFrame: filterState.common.setSelectedTimeFrame,
        timeInterval: filterState.common.setTimeInterval,
        region,
        timezone,
        username,
        maxRecords: filterState.common.maxRecords,
        setHourTimeInterval: filterState.common.setHourTimeInterval,
        fwaData: filterState.common.fwaData,
        refreshOffsetMinutes,
        ...(markets5G.length > 0 && { marketIds: markets5G })
        })
      } catch (error) {
        console.error('5G API call failed:', error)
      }
    }
  }, [
    filterState,
    vendor,
    region,
    timezone,
    username,
    mutateAsync4G,
    mutateAsync5G,
    validatePatternOnChange
  ])

  // Clear function to reset all data
  const clearAllData = useCallback(() => {
    resetStatGridData4G()
    resetStatGridData5G()
    setValidationMessages({ '4G': '', '5G': '' })
  }, [resetStatGridData4G, resetStatGridData5G])

  // Function to reset entire filter state to defaults (used for vendor change)
  const resetToDefaults = useCallback(() => {
    const defaultState: UnifiedFilterState = {
      '4G': {
        mktEnbSectorCarrier: '',
        groupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      '5G': {
        mktGnbDUSectorCarrier: '',
        groupGNBsBy: '5GMkt.gNB.DU.5GSector.5GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      common: {
        setSelectedGroupTimeBy: 'hour',
        setSelectedTimeFrame: 'today',
        maxRecords: '5000',
        setTimeInterval: ['', ''],
        setSelectedHours: [],
        setSelectedDays: [],
        fwaData: false
      }
    }
    
    setFilterState(defaultState)
    clearAllData()
  }, [clearAllData])

  // Effect to detect vendor changes and reset everything
  useEffect(() => {
    if (prevVendorRef.current !== vendor) {
      resetToDefaults()
      prevVendorRef.current = vendor
    }
  }, [vendor, resetToDefaults])

  // Update filter state
  const updateFilterState = useCallback(
    (newState: UnifiedFilterState | ((prev: UnifiedFilterState) => UnifiedFilterState)) => {
      setFilterState((prev) => ({ ...(typeof newState === 'function' ? newState(prev) : newState) }))
    },
    []
  )

  return {
    // Filter state
    filterState,
    updateFilterState,
    validationMessages,
    syncIncomingFilters,

    // 4G data
    statGridData4G: statGridData4G || null, // Return null to show "no rows" by default
    isStatGridDataLoading4G,
    isStatGridDataError4G,
    statGridDataError4G,

    // 5G data
    statGridData5G: statGridData5G || null, // Return null to show "no rows" by default  
    isStatGridDataLoading5G,
    isStatGridDataError5G,
    statGridDataError5G,

    // Actions
    handleSubmit: submitUnifiedQuery,
    handleClear: clearAllData,
    resetStatGridData: clearAllData // Alias for consistency
  }
}

export default useUnifiedStatData
