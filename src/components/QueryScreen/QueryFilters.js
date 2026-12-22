import React, { Component, Fragment } from 'react'
import { unstable_batchedUpdates } from 'react-dom'
import PropTypes from 'prop-types'
import { Grid, Message } from 'semantic-ui-react'
import { connect } from 'react-redux'
import { DatePicker } from 'antd'
import moment from 'moment'
import axios from 'axios'
import { fetchMarketData } from '../../api/actions'
import { Switch } from 'components/ui/Switch'
import CellSiteSearch from './CellSiteSearch'
import exportFromJSON from 'export-from-json'
import { getStartAndEndTime } from 'Utils/CommonUtils'
import { getIsGsamDataAllowed } from '../../Utils/UserDataRoleUtil'
import {
  defaultEricssonFilterConfig,
  defaultDmcEricssonFilterConfig,
  defaultEricssonFilterConfigWithGeobin,
  defaultNokiaFilterConfig,
  Northern_California_NevadaOptions
} from '../../config/QuickFilters'
import {
  setQueryFilters,
  setChartType,
  setQueryColumns,
  setQueryConfigurations,
  setFilterFlag,
  setQueryOnClearFilter,
  setSimpleQueryConditionsDraft,
  setGoToFlag,
  setDoubleClickValue
} from '../../store/actions/QueryActions'
import { SetresetToStandardView } from '../../store/actions/UserActions'
import { regExpreesionPatternCheck } from '../../Utils/CommonUtils'
import { getCookie } from '../../Utils/http_utils'
import {
  hourlyDateLimit,
  failurehourlyDateLimit,
  WLIhourlyDateLimit,
  tooltipConstants,
  gotoConstants,
  GEOLOCATION_REGION
} from '../../Constants'
import * as _ from 'lodash'
import '../../App.css'
import { QuestionTooltip } from 'components/ui/Tooltip'
import { Input } from 'components/ui/Input'
import ColoredInput from './ColoredInput'
import BufferedFilterInput from './BufferedFilterInput'
import { Button } from 'components/ui/Button'
import { Label } from 'components/ui/Label'
import { Select } from 'components/ui/Select'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { Checkbox } from 'components/ui/Checkbox'
import { CheckboxLabel } from 'components/ui/CheckboxLabel'
import { FunnelIcon } from 'components/ui/icons/FunnelIcon'
import { getMaxRecords, getCSVMaxRecords } from './QueryAdditionalColumnsModal'
import { SETDEFAULTREGION } from 'store/actions/ActionTypes'
import { hostName, ssl } from 'config/Config'
import { region_config } from '../../config/RegionConfig'
import { QueryClient } from '@tanstack/react-query'
import { withRouter } from 'react-router-dom'
import { API_Config } from '../../config/APIConfig'
import { QueryBuilder } from 'react-querybuilder'
import { QueryBuilderDnD } from '@react-querybuilder/dnd'
import * as ReactDnD from 'react-dnd'
import * as ReactDndHtml5Backend from 'react-dnd-html5-backend'
import 'react-querybuilder/dist/query-builder.css'
import { getQueryBuilderConfig } from '../../Utils/QueryUtils'

const marketKeySegmentPattern = '[0-9*]+'
const marketKeySeparator = '\\s*\\.\\s*'
const marketKeySegmentWithOptionalSpaces = `\\s*${marketKeySegmentPattern}\\s*`
const validateMarketField4G = RegExp(
  `^${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}(?:\\s*,\\s*${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces})*$`
)
const validateMarketField5G = RegExp(
  `^${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}(?:\\s*,\\s*${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces}${marketKeySeparator}${marketKeySegmentWithOptionalSpaces})*$`
)
const specChar = new RegExp(/[~`!#$%^&+=\-[\]\\';,/{}|\\":<>?]/)

const { RangePicker } = DatePicker
const queryClient = new QueryClient()

const QueryBuilderFieldSelector = ({ className, options = [], value, handleOnChange, disabled, title }) => {
  const [searchTerm, setSearchTerm] = React.useState('')
  const [isFocused, setIsFocused] = React.useState(false)
  const [activeSuggestionIndex, setActiveSuggestionIndex] = React.useState(0)

  const isPlaceholderFieldValue = React.useCallback((rawValue) => {
    const normalizedValue = String(rawValue ?? '').trim()
    if (!normalizedValue) return true
    if (/^-+$/.test(normalizedValue)) return true
    return normalizedValue.toLowerCase() === 'select field'
  }, [])

  const normalizedGroups = React.useMemo(() => {
    const groups = []
    const ungrouped = []

    ;(options || []).forEach((option) => {
      if (Array.isArray(option?.options)) {
        groups.push({
          label: option.label || '',
          options: option.options || []
        })
      } else if (option) {
        ungrouped.push(option)
      }
    })

    if (ungrouped.length > 0) {
      groups.unshift({ label: '', options: ungrouped })
    }

    return groups
  }, [options])

  const selectedValueRaw = value !== null && value !== undefined ? String(value) : ''
  const selectedValue = isPlaceholderFieldValue(selectedValueRaw) ? '' : selectedValueRaw
  const normalizedSearchTerm = searchTerm.trim().toLowerCase()

  const flatOptions = React.useMemo(() => {
    return normalizedGroups.flatMap((group) => group.options || [])
  }, [normalizedGroups])

  const validFlatOptions = React.useMemo(() => {
    return flatOptions.filter((fieldOption) => {
      const optionName = String(fieldOption?.name || '')
      const optionLabel = String(fieldOption?.label || fieldOption?.name || '')
      return !isPlaceholderFieldValue(optionName) && !isPlaceholderFieldValue(optionLabel)
    })
  }, [flatOptions, isPlaceholderFieldValue])

  const selectedOptionLabel = React.useMemo(() => {
    if (!selectedValue) return ''
    const selectedOption = validFlatOptions.find((fieldOption) => {
      const optionName = String(fieldOption?.name || '')
      return optionName !== '' && optionName === selectedValue
    })
    return String(selectedOption?.label || selectedOption?.name || '')
  }, [validFlatOptions, selectedValue])

  const typeaheadMatches = React.useMemo(() => {
    if (!normalizedSearchTerm) {
      return validFlatOptions
    }

    const matches = validFlatOptions.filter((fieldOption) => {
      const optionNameRaw = String(fieldOption?.name || '')
      if (!optionNameRaw) return false
      const optionName = optionNameRaw.toLowerCase()
      const optionLabel = String(fieldOption?.label || fieldOption?.name || '').toLowerCase()
      return optionName.includes(normalizedSearchTerm) || optionLabel.includes(normalizedSearchTerm)
    })

    // Rank exact (case-insensitive) matches first, then prefix matches, so a field like "eNB"
    // isn't buried under dozens of unrelated "contains" results. Array.prototype.sort is stable,
    // so matches within the same rank keep their original relative order.
    const getMatchRank = (fieldOption) => {
      const optionName = String(fieldOption?.name || '').toLowerCase()
      const optionLabel = String(fieldOption?.label || fieldOption?.name || '').toLowerCase()
      if (optionName === normalizedSearchTerm || optionLabel === normalizedSearchTerm) return 0
      if (optionName.startsWith(normalizedSearchTerm) || optionLabel.startsWith(normalizedSearchTerm)) return 1
      return 2
    }

    return [...matches].sort((a, b) => getMatchRank(a) - getMatchRank(b))
  }, [validFlatOptions, normalizedSearchTerm])

  React.useEffect(() => {
    setActiveSuggestionIndex(0)
  }, [normalizedSearchTerm, isFocused])

  React.useEffect(() => {
    if (!isFocused || disabled || !normalizedSearchTerm) return
    if (typeaheadMatches.length !== 1) return

    const singleMatchName = String(typeaheadMatches[0]?.name || '')
    if (!singleMatchName || singleMatchName === selectedValue) return

    handleOnChange(singleMatchName)
  }, [typeaheadMatches, isFocused, normalizedSearchTerm, disabled, selectedValue, handleOnChange])

  React.useEffect(() => {
    if (!isFocused) {
      setSearchTerm(selectedOptionLabel || '')
    }
  }, [selectedOptionLabel, isFocused])

  return (
    <div className={className}>
      <input
        type='text'
        value={searchTerm}
        placeholder='Type to search fields, Enter to pick first match'
        onChange={(event) => {
          const nextSearchTerm = event.target.value
          setSearchTerm(nextSearchTerm)
          setIsFocused(true)
          if (nextSearchTerm.trim() === '') {
            handleOnChange('')
          }
        }}
        onFocus={() => {
          setIsFocused(true)
          setSearchTerm('')
        }}
        onBlur={() => {
          setTimeout(() => {
            setIsFocused(false)
            setSearchTerm(selectedOptionLabel || '')
          }, 120)
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && typeaheadMatches.length > 0) {
            event.preventDefault()
            setActiveSuggestionIndex((prevIndex) => Math.min(prevIndex + 1, typeaheadMatches.length - 1))
            return
          }

          if (event.key === 'ArrowUp' && typeaheadMatches.length > 0) {
            event.preventDefault()
            setActiveSuggestionIndex((prevIndex) => Math.max(prevIndex - 1, 0))
            return
          }

          if (event.key === 'Escape') {
            event.preventDefault()
            setIsFocused(false)
            setSearchTerm('')
            return
          }

          if (event.key === 'Tab' && normalizedSearchTerm && typeaheadMatches.length > 0) {
            const matchedOption = typeaheadMatches[activeSuggestionIndex] || typeaheadMatches[0]
            const matchedOptionName = String(matchedOption?.name || '')
            if (matchedOptionName) {
              handleOnChange(matchedOptionName)
              setSearchTerm(String(matchedOption?.label || matchedOptionName))
              setIsFocused(false)
            }
            return
          }

          if (event.key === 'Enter' && normalizedSearchTerm && typeaheadMatches.length > 0) {
            event.preventDefault()
            const matchedOption = typeaheadMatches[activeSuggestionIndex] || typeaheadMatches[0]
            const matchedOptionName = String(matchedOption?.name || '')
            if (matchedOptionName) {
              handleOnChange(matchedOptionName)
              setSearchTerm(String(matchedOption?.label || matchedOptionName))
              setIsFocused(false)
            }
          }
        }}
        disabled={disabled}
        title='Search and pick a field for this rule'
      />
      {isFocused && typeaheadMatches.length > 0 && (
        <div className='query-builder-field-typeahead'>
          {typeaheadMatches.map((fieldOption, optionIndex) => {
            const optionName = String(fieldOption?.name || '')
            const optionLabel = String(fieldOption?.label || fieldOption?.name || '')
            const isActive = optionIndex === activeSuggestionIndex

            return (
              <button
                key={optionName}
                type='button'
                className={`query-builder-field-typeahead-item ${isActive ? 'active' : ''}`}
                onMouseEnter={() => setActiveSuggestionIndex(optionIndex)}
                onMouseDown={(event) => {
                  event.preventDefault()
                  handleOnChange(optionName)
                  setSearchTerm(optionLabel)
                  setIsFocused(false)
                }}
                disabled={disabled}
                title={optionName}
              >
                <span>{optionLabel}</span>
              </button>
            )
          })}
        </div>
      )}
      <select
        value={selectedValue}
        onChange={(event) => handleOnChange(event.target.value)}
        disabled={disabled}
        title={title}
        aria-hidden='true'
        tabIndex={-1}
        style={{ display: 'none' }}
      >
        <option value=''>Select field</option>
        {normalizedGroups.map((group, groupIndex) => {
          const groupOptions = (group.options || []).filter((fieldOption) => {
            const optionName = String(fieldOption?.name || '')
            const optionLabel = String(fieldOption?.label || fieldOption?.name || '')
            return !isPlaceholderFieldValue(optionName) && !isPlaceholderFieldValue(optionLabel)
          })

          if (groupOptions.length === 0) return null

          if (group.label) {
            return (
              <optgroup key={`${group.label}-${groupIndex}`} label={group.label}>
                {groupOptions.map((fieldOption) => (
                  <option key={String(fieldOption?.name || '')} value={String(fieldOption?.name || '')}>
                    {String(fieldOption?.label || fieldOption?.name || '')}
                  </option>
                ))}
              </optgroup>
            )
          }

          return groupOptions.map((fieldOption) => (
            <option key={String(fieldOption?.name || '')} value={String(fieldOption?.name || '')}>
              {String(fieldOption?.label || fieldOption?.name || '')}
            </option>
          ))
        })}
      </select>
    </div>
  )
}

export class QueryFilters extends Component {
  constructor(props) {
    super(props)
    this.isApplyingQueryBuilderChange = false
    // Fields the user explicitly cleared via the Query Builder (removed the rule/value). Prevents
    // getMultiSelectConditionValue's saved-view fallback from resurrecting a value the user just
    // removed; reset whenever a new saved view is loaded (see componentDidUpdate).
    this.queryBuilderClearedFields = new Set()
    // The full Query Builder -> Quick Filters sync (rebuilds conditions, jsonCondition/sqlCondition,
    // and fires several prop updates) is expensive; debounce it so typing/dragging in the builder
    // stays responsive instead of doing that work on every keystroke. See onQueryBuilderChange.
    this.debouncedSyncQueryBuilderToFilters = _.debounce(this.syncQueryBuilderToFilters, 350)
    // updateView/setQueryFilterConditions re-render the whole app; while typing, batch them per pause.
    this.pendingParentUpdates = new Map()
    this.debouncedFlushParentUpdates = _.debounce(this.flushParentUpdates, 300)
    const currentView = this.props.currentView || {}
    const initialConditions =
      this.props.queryViewFilterConditions ||
      currentView?.conditions ||
      currentView?.view?.conditions ||
      {}
    const initialGeoLocation = Array.isArray(initialConditions?.geoLocation)
      ? initialConditions.geoLocation.join(', ')
      : initialConditions?.geoLocation || ''
    const initialGeoLocationBox =
      typeof initialConditions?.geoLocationBox === 'boolean'
        ? initialConditions.geoLocationBox
        : Boolean(initialGeoLocation && String(initialGeoLocation).trim() !== '')

    this.state = {
      isApiLoading: false,
      conditions: {
        ...initialConditions,
        ...(initialGeoLocation ? { geoLocation: initialGeoLocation } : {}),
        ...(initialGeoLocationBox ? { geoLocationBox: true } : {})
      },
      geoLocationBox: initialGeoLocationBox,
      fwa_violator: Boolean(initialConditions?.fwa_violator),
      timeFrame: this.props.queryTimeFrame || 'last60min',
      timeZone: this.props.queryTimeZone,
      timeInterval: [],
      valid4GField: true,
      valid5GField: true,
      errormsg: '',
      count: '',
      failurRecordValue: false,
      rootOnlyDeviceChecked: false,
      sipValue: false,
      noSipValue: false,
      fwaChecked: false,
      sipErrmsg: '',
      ismarketFieldValid: false,
      validationMsg: '',
      validationMsg5G: '',
      validationMessage: '',
      validationMessage5G: '',
      disableWildCardfields: false,
      disablecarrierkeyfields: false,
      disablehexids: false,
      diable5ghexids: false,
      only911Calls: false,
      femtoSeach: false,
      only5gSAReducer: false,
      timeFrameOptions:
        window.sessionStorage.getItem('region') === 'WLI_MNI' || window.sessionStorage.getItem('region') === 'WLI_Ecds'
          ? this.timeForWLIOptions
          : this.timeOptions,
      downloadCsvStatus: '',
      showDownloadCsvMessage: false,
      filterChanged: false,
      marketOptions4G: [],
      selectedMarkets4G: [],
      marketOptions5G: [],
      selectedMarkets5G: [],
      showAdvancedFilters:
        typeof currentView.showAdvancedFilters === 'boolean' ? currentView.showAdvancedFilters : false,
      showBasicFilters: typeof currentView.showBasicFilters === 'boolean' ? currentView.showBasicFilters : true,
      showNetworkFlags: typeof currentView.showNetworkFlags === 'boolean' ? currentView.showNetworkFlags : false,
      showQueryBuilder: typeof currentView.showQueryBuilder === 'boolean' ? currentView.showQueryBuilder : false,
      showAdvancedFilters_beforeNetworkFlags: true,
      lastQueryRunAt: null,
      queryBuilderQuery: { combinator: 'and', rules: [] }
    }
    // this.refreshInterval = null
  }

  setAccordionVisibility = (stateKey, showValue) => {
    this.setState({ [stateKey]: showValue })
    this.props.updateView(stateKey, showValue)
  }

  setAdvancedFiltersVisibility = (showAdvancedFilters) => {
    this.setAccordionVisibility('showAdvancedFilters', showAdvancedFilters)
  }

  // Clear an individual filter
  clearIndividualFilter = (filterKey) => {
    const conditions = { ...this.state.conditions }
    if (filterKey === 'timeInterval') {
      this.setState({ timeInterval: [] })
      this.props.updateView('timeInterval', [])
      this.props.setQueryConfigurations({ timeInterval: [] })
    } else if (
      [
        'only_FWA',
        'no_sip',
        'only_sip',
        'only_Failures',
        'only_911_calls',
        'geoLocationBox',
        'only_5G_SA',
        'failureRecordReducer',
        'rootOnlyDevice'
      ].includes(filterKey)
    ) {
      const stateUpdate = { [filterKey]: false }
      const viewKey = filterKey === 'rootOnlyDevice' ? 'rootOnlyDevices' : filterKey
      this.setState(stateUpdate)
      this.props.updateView(viewKey, false)

      if (filterKey === 'failureRecordReducer') {
        this.props.setFailureRecord(false)
      } else if (filterKey === 'rootOnlyDevice') {
        this.props.setRootOnlyDevice(false)
      } else if (filterKey === 'only_FWA') {
        this.props.setFwaValue(false)
      } else if (filterKey === 'only_sip') {
        this.props.setSipValue(false)
      } else if (filterKey === 'no_sip') {
        this.props.setNoSipValue(false)
      } else if (filterKey === 'only_911_calls') {
        this.props.setOnly911Calls(false)
      } else if (filterKey === 'only_5G_SA') {
        this.props.set5gSAonlyValue(false)
      } else if (filterKey === 'geoLocationBox') {
        conditions.geoLocationBox = false
        this.setState({ conditions })
        this.props.updateView('conditions', conditions)
        this.props.setQueryFilterConditions(conditions)
      }
    } else {
      delete conditions[filterKey]
      this.setState({ conditions })
      this.props.updateView('conditions', conditions)
      this.props.setQueryFilterConditions(conditions)
    }
  }

  // Check if basic filters section has any applied filters
  getBasicFiltersApplied = () => {
    const { conditions } = this.state
    const basicFilterKeys = [
      'Session_Status',
      'mktEnbSectorCarrier',
      'Market_4G',
      'Sector_4G',
      'eNB',
      'Carrier_4G',
      'mktGnbDuSectorCarrier',
      'Market_5G',
      'Sector_5G',
      'gNB',
      'Carrier_5G',
      'DU',
      'Event_Category',
      'VoLTE_VoNR_Category',
      'RRCCategory',
      'VoLTE_Category',
      '4G_CSL_Event',
      '5G_CSL_Event',
      '5G_Event_Category',
      '5G_Release_Reason',
      'ProcCategory1',
      'ProcCategory2',
      'ProcCategory3'
    ]
    return basicFilterKeys.some((key) => {
      const value = conditions?.[key]
      return (Array.isArray(value) && value.length > 0) || (typeof value === 'string' && value.trim() !== '')
    })
  }

  // Check if advanced filters section has any applied filters
  getAdvancedFiltersApplied = () => {
    const { conditions } = this.state
    return (
      (conditions?.IMEI && conditions.IMEI.trim() !== '') ||
      (conditions?.IMSI && conditions.IMSI.trim() !== '') ||
      (conditions?.Subscriber_MSISDN && conditions.Subscriber_MSISDN.trim() !== '') ||
      (conditions?.h3_geobin_res7 && conditions.h3_geobin_res7.trim() !== '')
    )
  }

  // Check if network flags section has any applied filters
  getNetworkFlagsApplied = () => {
    return (
      this.props.failureRecordReducer ||
      this.props.rootOnlyDeviceReducer ||
      this.props.fwaDataReducer ||
      this.props.sipValueReducer ||
      this.props.noSipValueReducer ||
      this.props.only911CallsReducer ||
      this.props.only5gSAReducer ||
      this.state.geoLocationBox ||
      this.state.fwa_violator ||
      (this.state.timeInterval && this.state.timeInterval.length > 0)
    )
  }

  timeOptions = [
    { value: 'last60min', label: 'Last 60 Minutes' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'maxweek', label: 'Max Time (Last Week)' },
    { value: 'SpecificInterval', label: 'Specific Interval' }
  ]
  timeForWLIOptions = [
    { value: 'last120min', label: 'Last 120 Minutes' },
    { value: 'last60min', label: 'Last 60 Minutes' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'maxweek', label: 'Max Time (Last Week)' },
    { value: 'SpecificInterval', label: 'Specific Interval' }
  ]
  timeZoneOptions = [
    { value: 'US/Central', label: 'US/Central' },
    { value: 'US/Eastern', label: 'US/Eastern' },
    { value: 'US/Pacific', label: 'US/Pacific' },
    { value: 'US/Mountain', label: 'US/Mountain' }
  ]

  UNSAFE_componentWillMount() {
    if (Object.keys(this.props.queryViewFilterConditions).length > 0) {
      this.setState({ conditions: this.props.queryViewFilterConditions })
    }
    this.setFilterConfig(this.props.vendor)
    this.setSpecificInterval()
  }

  componentDidMount() {
    this.fetchMarketOptions4G()
    this.fetchMarketOptions5G()
    if (this.props.carrier_key) {
      const obj = { mktEnbSectorCarrier: this.props.carrier_key }
      this.setState({ conditions: { mktEnbSectorCarrier: this.props.carrier_key }, disableGetData: false })
      this.props.setQueryFilterConditions(obj)
      this.props.updateView('conditions', obj)
      // KPI Drilldown remounts this panel once the carrier key arrives, which skips the
      // QuerySectorDetails submit below. Run Get Data on the instance that stays mounted.
      if (localStorage.getItem('kpiQueryDrillDown')) {
        this.props.updateView('timeFrame', 'last60min')
        this.scheduleDrilldownQuerySubmit(true)
      }
      return
    }
    // if (
    //   this.props.selectedDefaultMarkets &&
    //   this.props.viewName === '' &&
    //   this.props.region === getCookie('defaultRegion')
    // ) {
    //   let conditions
    //   if (this.props.technology === '4G') {
    //     conditions = {
    //       mktEnbSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
    //     }
    //   } else {
    //     conditions = {
    //       mktGnbDuSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
    //     }
    //   }
    //   this.props.setQueryFilterConditions(conditions)
    //   this.props.updateView('conditions', conditions)

    //   this.setState({ conditions: conditions })
    // }
    const viewConditions = this.getSavedViewConditions(this.props.currentView)
    const mergedInitialConditions = {
      ...viewConditions,
      ...(this.props.queryViewFilterConditions || {})
    }

    if (Object.keys(mergedInitialConditions).length > 0) {
      let geoLocationVal = mergedInitialConditions.geoLocation
      if (Array.isArray(geoLocationVal)) {
        geoLocationVal = geoLocationVal.join(', ')
      }
      const hasGeoBox =
        typeof mergedInitialConditions.geoLocationBox === 'boolean'
          ? mergedInitialConditions.geoLocationBox
          : Boolean(geoLocationVal && String(geoLocationVal).trim() !== '')

      const normalizedConditions = {
        ...mergedInitialConditions,
        ...(geoLocationVal ? { geoLocation: geoLocationVal } : {}),
        geoLocationBox: hasGeoBox
      }

      this.setState({
        conditions: normalizedConditions,
        geoLocationBox: hasGeoBox,
        fwa_violator: Boolean(normalizedConditions.fwa_violator)
      })
      this.props.setQueryFilterConditions(normalizedConditions)
      this.props.updateView('conditions', normalizedConditions)
    }

    if (this.props.additionalColumns.length !== 0) {
      this.checkThreshold()
      this.checkCSVThreshold()
    }

    this.fetchMarketOptions4G()
    this.fetchMarketOptions5G()

    const { savedMarkets4G, savedMarkets5G } = this.getSavedMarketsFromView(this.props.currentView)
    if (savedMarkets4G.length > 0 || savedMarkets5G.length > 0) {
      this.setState({ selectedMarkets4G: savedMarkets4G, selectedMarkets5G: savedMarkets5G }, () => {
        this.syncCarrierKeyFromSavedMarkets(savedMarkets4G, savedMarkets5G)
      })
    }

    if (localStorage.getItem('chartGotoCarrier') && localStorage.getItem('chartGotoCarrierNetwork')) {
      let gotoCarrier
      if (localStorage.getItem('chartGotoCarrierNetwork') === '4G') {
        gotoCarrier = {
          mktEnbSectorCarrier: localStorage.getItem('chartGotoCarrier')
        }
      } else {
        gotoCarrier = {
          mktGnbDuSectorCarrier: localStorage.getItem('chartGotoCarrier')
        }
      }
      this.setState({ conditions: gotoCarrier, disableGetData: false })
      this.props.setQueryFilterConditions(gotoCarrier)
      this.props.updateView('conditions', gotoCarrier)
      this.props.setGoToFlag(true)
      setTimeout(() => {
        this.onSubmit()
        this.props.setGoToFlag(false)
        localStorage.removeItem('chartGotoCarrier')
        localStorage.removeItem('chartGotoCarrierNetwork')
      }, 2000)
    }

    if (localStorage.getItem('selectedRegionDoubleClick') && localStorage.getItem('DoubleClickMobileNumber')) {
      const setMobileNODoubleData = JSON.parse(localStorage.getItem('DoubleClickMobileNumber'))
      const setRegionFromLocal = localStorage.getItem('selectedRegionDoubleClick')
      this.props.setRegion(setRegionFromLocal)
      this.onChangeConfigFilters(setMobileNODoubleData.timeFrame, 'timeFrame')
      const [firstKeyValue, SSKeyValue] = Object.entries(setMobileNODoubleData)[0]
      const newObject = { [firstKeyValue]: SSKeyValue }
      this.setState({ conditions: newObject, disableGetData: false, disabledCSVBtn: false })
      this.props.setQueryFilterConditions(newObject)
      this.props.updateView('conditions', newObject)
      this.props.setGoToFlag(true)
      setTimeout(() => {
        this.onSubmit()
        this.props.setGoToFlag(false)
        this.props.setDoubleClickValue(false)
        localStorage.removeItem('DoubleClickMobileNumber')
        localStorage.removeItem('selectedRegionDoubleClick')
      }, 7000)

      // this.props.setRegion(setRegionFromLocal)
    }
    if (localStorage.getItem('selectedRegionDoubleClick') && localStorage.getItem('DoubleClickMobileNumber')) {
      const setMobileNODoubleData = JSON.parse(localStorage.getItem('DoubleClickMobileNumber'))
      const setRegionFromLocal = localStorage.getItem('selectedRegionDoubleClick')
      this.props.setRegion(setRegionFromLocal)
      this.onChangeConfigFilters(setMobileNODoubleData.timeFrame, 'timeFrame')
      const [firstKeyValue, SSKeyValue] = Object.entries(setMobileNODoubleData)[0]
      const newObject = { [firstKeyValue]: SSKeyValue }
      this.setState({ conditions: newObject, disableGetData: false, disabledCSVBtn: false })
      this.props.setQueryFilterConditions(newObject)
      this.props.updateView('conditions', newObject)
      this.props.setGoToFlag(true)
      setTimeout(() => {
        this.onSubmit()
        this.props.setGoToFlag(false)
        this.props.setDoubleClickValue(false)
        localStorage.removeItem('DoubleClickMobileNumber')
        localStorage.removeItem('selectedRegionDoubleClick')
      }, 7000)

      // this.props.setRegion(setRegionFromLocal)
    }
    if (localStorage.getItem('QuerySectorDetails')) {
      const inputCondition = JSON.parse(localStorage.getItem('QuerySectorDetails'))
      if (inputCondition['IMSI']) {
        localStorage.setItem('showCPNIDialog', true)
      }
      if (inputCondition['IMEI']) {
        localStorage.setItem('showCPNIDialog', true)
      }
      if (inputCondition['Subscriber_MSISDN']) {
        localStorage.setItem('showCPNIDialog', true)
      }
      const isKpiQueryDrillDown = Boolean(localStorage.getItem('kpiQueryDrillDown'))
      const carrierCondition = isKpiQueryDrillDown ? this.buildDrilldownCarrierCondition(inputCondition) : null
      const nextConditions = carrierCondition ? { ...inputCondition, ...carrierCondition } : inputCondition
      this.setState({ conditions: nextConditions, disableGetData: false })
      this.props.setQueryFilterConditions(nextConditions)
      this.props.updateView('conditions', nextConditions)
      this.props.updateView('timeFrame', 'last60min')
      this.scheduleDrilldownQuerySubmit(isKpiQueryDrillDown)
    }

    if (this.props?.viewName === '' || this.props?.viewName === undefined || this.isChartKpiDrillDown()) {
      this.setChartgotoData()
    }
    if (!this.isChartKpiDrillDown()) {
      this.props.updateView('timeFrame', this.props?.currentView?.timeFrame || 'last60min')
      this.setSpecificInterval()
    }
    //On first load, make sure default timezone is set
    const sessionStorageTimezone = window.sessionStorage.getItem('timezoneselected')
    if (
      ((window.sessionStorage.getItem('region') === 'WLI_MNI' ||
        window.sessionStorage.getItem('region') === 'WLI_Ecds') &&
        this.state.timeZone &&
        sessionStorageTimezone === null) ||
      this.state.timeZone !== sessionStorageTimezone
    ) {
      window.sessionStorage.setItem('timezoneselected', this.state.timeZone)
    }

    const accordionStateFromView = {
      showBasicFilters:
        typeof this.props.currentView?.showBasicFilters === 'boolean' ? this.props.currentView.showBasicFilters : true,
      showAdvancedFilters:
        typeof this.props.currentView?.showAdvancedFilters === 'boolean'
          ? this.props.currentView.showAdvancedFilters
          : false,
      showNetworkFlags:
        typeof this.props.currentView?.showNetworkFlags === 'boolean' ? this.props.currentView.showNetworkFlags : false,
      showQueryBuilder:
        typeof this.props.currentView?.showQueryBuilder === 'boolean' ? this.props.currentView.showQueryBuilder : false
    }
    this.setState(accordionStateFromView)
    const { id } = this.props.match.params
    const params = new URLSearchParams(this.props.location.search)
    const market = params.get('market') // "70,71"
    const rootDevice = params.get('rootDevice')
    const technology = params.get('technology') ?? '4G'
    const region = params.get('region')
    const timezone =
      window.sessionStorage.getItem('region') === 'WLI_MNI' || window.sessionStorage.getItem('region') === 'WLI_Ecds'
        ? window.sessionStorage.getItem('timezoneselected') || 'US/Central'
        : region_config[window.sessionStorage.getItem('region')].timeZone
    const startDate = moment(params.get('startDate')).tz(timezone)
    const endDate = moment(params.get('endDate')).tz(timezone)

    if (this.props.region !== region) {
      this.pendingUrlParamConditions = { technology, market, rootDevice, startDate, endDate }
      this.props.setRegion(region)
    } else {
      // Region already matches, apply immediately
      this.applyUrlParamConditions(technology, market, rootDevice, startDate, endDate)
    }

    this.props.updateView('showBasicFilters', accordionStateFromView.showBasicFilters)
    this.props.updateView('showAdvancedFilters', accordionStateFromView.showAdvancedFilters)
    this.props.updateView('showNetworkFlags', accordionStateFromView.showNetworkFlags)
    this.props.updateView('showQueryBuilder', accordionStateFromView.showQueryBuilder)
    const queryBuilderQueryFromView = this.getQueryBuilderQueryFromView(
      this.props.currentView,
      this.props.queryViewFilterConditions || {}
    )
    this.hydrateQueryBuilderFromView(
      queryBuilderQueryFromView,
      !this.props.carrier_key && !market && !this.hasPendingGotoConditions()
    )

    const currentAdhocQueryConditions = this.props.currentView?.adhocQueryConditions || {}
    const hasLegacyAdhocLogic = Boolean(currentAdhocQueryConditions?.jsonCondition?.logic)
    const hasPersistedQueryBuilder = Array.isArray(currentAdhocQueryConditions?.queryBuilderQuery?.rules)
    if (hasLegacyAdhocLogic && !hasPersistedQueryBuilder) {
      this.props.updateView('adhocQueryConditions', {
        ...currentAdhocQueryConditions,
        queryBuilderQuery: queryBuilderQueryFromView
      })
    }
  }
  applyUrlParamConditions = (technology, market, rootDevice, startDate, endDate) => {
    const markets = market?.split(',').map((m) => m.trim())
    if (markets?.length > 0 && technology) {
      if (rootDevice) {
        const rootDeviceBool = rootDevice === 'true'
        this.setState({ rootOnlyDeviceChecked: rootDeviceBool })
        this.props.setRootOnlyDevice(rootDeviceBool)
        this.props.updateView('rootOnlyDevices', rootDeviceBool)
      }
      const existingGeoAndFwa = _.pick(this.state.conditions || {}, ['geoLocation', 'geoLocationBox', 'fwa_violator'])
      let conditions
      if (technology === '4G') {
        conditions = { ...existingGeoAndFwa, mktEnbSectorCarrier: market }
        this.onChangeMarketDropdown4G(markets)
      } else if (technology === '5G') {
        conditions = { ...existingGeoAndFwa, mktGnbDuSectorCarrier: market }
        this.onChangeMarketDropdown5G(markets)
      }
      this.props.setQueryFilterConditions(conditions)
      this.props.updateView('conditions', conditions)
      this.setInterval([startDate, endDate])
      this.setState({ timeFrame: 'SpecificInterval' })
      this.props.updateView('timeFrame', 'SpecificInterval')
      this.props.updateView('timeInterval', [startDate, endDate])
    }
  }

  getQueryBuilderNestingDepth = (query = {}) => {
    const walk = (group, depth = 0) => {
      if (!group?.rules || group.rules.length === 0) return depth
      let maxDepth = depth
      for (const rule of group.rules) {
        if (rule.rules) {
          const nestedDepth = walk(rule, depth + 1)
          maxDepth = Math.max(maxDepth, nestedDepth)
        }
      }
      return maxDepth
    }
    return walk(query)
  }

  clonePlainObject = (value) => JSON.parse(JSON.stringify(value || {}))

  mergeNewConditionsIntoQueryBuilder = (prevConditions, nextConditions, queryBuilderQuery) => {
    // Find new or changed conditions that aren't already in the queryBuilder
    const newRules = []
    const cpniUpdates = []
    const ignoredKeys = new Set(this.getQueryBuilderIgnoredConditionKeys())
    const existingRules = this.collectQueryBuilderRules(queryBuilderQuery)

    Object.entries(nextConditions || {}).forEach(([field, value]) => {
      if (ignoredKeys.has(field) || this.getIsQueryBuilderEmptyValue(value)) return

      const prevValue = prevConditions?.[field]
      // Only add if the value is new or changed
      if (!_.isEqual(prevValue, value)) {
        if (this.shouldSyncCpniFieldAsGroup(queryBuilderQuery, field, value)) {
          if (!this.hasSameCpniValues(queryBuilderQuery, field, value)) cpniUpdates.push([field, value])
          return
        }

        const existingCompleteRule = existingRules.find(
          (rule) =>
            rule?.field === field &&
            !this.getIsQueryBuilderDraftRule(rule) &&
            _.isEqual(this.getQueryBuilderValueForCondition(value), this.normalizeAdhocRuleValue(rule))
        )
        if (existingCompleteRule) return

        const rule = {
          field,
          operator: Array.isArray(value) ? 'in' : '=',
          value: this.getQueryBuilderValueForCondition(value)
        }
        newRules.push(rule)
      }
    })

    if (newRules.length === 0 && cpniUpdates.length === 0) return queryBuilderQuery

    // Create a copy of the existing query and add new rules at the top level
    const mergedQuery = this.clonePlainObject(queryBuilderQuery)
    if (!mergedQuery.rules) mergedQuery.rules = []

    // Update a field's rule wherever it currently lives (including inside a nested and/or group)
    // instead of only checking the top level, so a rule the user dragged into a group doesn't end
    // up duplicated at the root when its value changes.
    const replaceFieldRuleInPlace = (node, fieldName, newRule) => {
      if (!node || !Array.isArray(node.rules)) return { found: false, node }

      let found = false
      const rules = node.rules.map((rule) => {
        if (rule?.rules) {
          const nested = replaceFieldRuleInPlace(rule, fieldName, newRule)
          if (nested.found) found = true
          return nested.node
        }

        if (rule?.field === fieldName && !this.getIsQueryBuilderDraftRule(rule)) {
          found = true
          return this.mergeExistingRuleOperator(rule, newRule)
        }

        return rule
      })

      return { found, node: { ...node, rules } }
    }

    let nextMergedQuery = mergedQuery
    newRules.forEach((rule) => {
      const replaced = replaceFieldRuleInPlace(nextMergedQuery, rule.field, rule)
      if (replaced.found) {
        nextMergedQuery = replaced.node
        return
      }

      if (!Array.isArray(nextMergedQuery.rules)) {
        nextMergedQuery.rules = []
      }
      nextMergedQuery.rules.push(rule)
    })

    cpniUpdates.forEach(([field, value]) => {
      nextMergedQuery = this.replaceCpniFieldRules(nextMergedQuery, field, value)
    })

    return nextMergedQuery
  }

  // Keep the user's chosen operator when a filter change only updates a rule's value.
  mergeExistingRuleOperator = (existingRule, newRule) => {
    if (!existingRule?.operator) return newRule
    const isListOperator = existingRule.operator === 'in' || existingRule.operator === 'notIn'
    if (isListOperator !== Array.isArray(newRule.value)) return newRule
    return { ...newRule, operator: existingRule.operator }
  }

  // Flat rebuilds from Quick Filters must keep the root AND/OR, NOT toggle and per-rule operators.
  // Rules Quick Filters can't express (unknown/not-yet-loaded fields, is_empty/is_not_empty) are kept as-is.
  rebuildFlatQueryBuilderQuery = (conditions = {}, currentQuery = {}) => {
    const rebuiltQuery = this.getQueryBuilderQueryFromConditions(conditions)
    const rebuiltRulesByField = new Map(rebuiltQuery.rules.map((rule) => [rule.field, rule]))
    const representableFields = new Set([
      ...this.getQueryBuilderFieldNames(),
      'mktEnbSectorCarrier',
      'mktGnbDuSectorCarrier',
      'selectedMarkets4G',
      'selectedMarkets5G'
    ])
    const usedFields = new Set()
    const rules = []

    ;(currentQuery?.rules || []).forEach((rule) => {
      if (!rule?.field || rule.rules) return
      const isRepresentable =
        representableFields.has(rule.field) && rule.operator !== 'null' && rule.operator !== 'notNull'
      if (!isRepresentable) {
        rules.push(rule)
        return
      }
      if (this.shouldSyncCpniFieldAsGroup(currentQuery, rule.field, conditions[rule.field])) {
        if (this.hasSameCpniValues(currentQuery, rule.field, conditions[rule.field])) {
          rules.push(rule)
          usedFields.add(rule.field)
        }
        return
      }
      const rebuiltRule = rebuiltRulesByField.get(rule.field)
      if (!rebuiltRule || usedFields.has(rule.field)) return
      usedFields.add(rule.field)
      const mergedRule = this.mergeExistingRuleOperator(rule, rebuiltRule)
      rules.push(rule.id ? { ...mergedRule, id: rule.id } : mergedRule)
    })

    rebuiltQuery.rules.forEach((rule) => {
      if (!usedFields.has(rule.field || rule.rules?.[0]?.field)) rules.push(rule)
    })

    return {
      ...rebuiltQuery,
      ...(currentQuery?.id ? { id: currentQuery.id } : {}),
      combinator: ['or', 'not'].includes(currentQuery?.combinator) ? currentQuery.combinator : 'and',
      ...(currentQuery?.not ? { not: true } : {}),
      rules
    }
  }

  hasPersistedQueryBuilderRules = (view = {}) => {
    const rules = this.getSavedViewData(view)?.adhocQueryConditions?.queryBuilderQuery?.rules
    return Array.isArray(rules) && rules.length > 0
  }

  hasPendingGotoConditions = () =>
    ['chartGotoCarrier', 'selectedRegionDoubleClick', 'QuerySectorDetails', 'chartGotoMarket'].some((key) =>
      Boolean(localStorage.getItem(key))
    )

  // A saved view's query builder is the source of truth: derive filters from it so later
  // filter->builder syncs (driven by stale saved conditions) don't overwrite the loaded query.
  hydrateQueryBuilderFromView = (queryBuilderQuery, canSyncFilters) => {
    if (canSyncFilters && this.hasPersistedQueryBuilderRules(this.props.currentView)) {
      this.debouncedSyncQueryBuilderToFilters.cancel()
      this.syncQueryBuilderToFilters(queryBuilderQuery)
    } else if (!_.isEqual(queryBuilderQuery, this.state.queryBuilderQuery)) {
      this.setState({ queryBuilderQuery })
    }
  }

  persistQueryBuilderViewState = (queryBuilderQuery) => {
    const normalizedQuery = this.normalizeLegacyNotCombinator(queryBuilderQuery)
    const fixedQuery = this.fixNetworkFlagRuleValues(normalizedQuery)
    const queryFilterConditions = this.buildQueryFilterConditionsWithoutNetworkFlags(fixedQuery)
    const queryBuilderViewState = {
      ...queryFilterConditions,
      queryBuilderQuery: fixedQuery
    }
    this.setState({ queryBuilderQuery: fixedQuery })
    if (this.pendingParentUpdates.size > 0) {
      this.deferParentUpdate('adhocQueryConditions', () =>
        this.props.updateView('adhocQueryConditions', queryBuilderViewState, true)
      )
    } else {
      this.props.updateView('adhocQueryConditions', queryBuilderViewState, true)
    }
  }

  deferParentUpdate = (key, apply) => {
    this.pendingParentUpdates.set(key, apply)
    this.debouncedFlushParentUpdates()
  }

  flushParentUpdates = () => {
    this.debouncedFlushParentUpdates.cancel()
    if (this.pendingParentUpdates.size === 0) return
    const updates = Array.from(this.pendingParentUpdates.values())
    this.pendingParentUpdates.clear()
    unstable_batchedUpdates(() => updates.forEach((apply) => apply()))
  }

  cancelParentUpdates = () => {
    this.debouncedFlushParentUpdates.cancel()
    this.pendingParentUpdates.clear()
  }

  syncQueryBuilderFromFilters = (
    prevConditions = {},
    nextConditions = {},
    prevSelectedMarkets = {},
    nextSelectedMarkets = {},
    prevNetworkFlags = {},
    nextNetworkFlags = {}
  ) => {
    if (this.isApplyingQueryBuilderChange) return

    const currentQuery = this.state.queryBuilderQuery || { combinator: 'and', rules: [] }
    const validFieldNames = new Set(this.getQueryBuilderFieldNames())
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())
    const currentNestingDepth = this.getQueryBuilderNestingDepth(currentQuery)
    const hasPendingMarketSelection = this.hasPendingMarketSelectionRule(currentQuery)

    if (currentNestingDepth === 0 && !hasPendingMarketSelection && !this.hasQueryBuilderDraftRules(currentQuery)) {
      const rebuiltQuery = this.rebuildFlatQueryBuilderQuery(nextConditions || {}, currentQuery)
      if (!_.isEqual(rebuiltQuery, currentQuery)) {
        this.persistQueryBuilderViewState(rebuiltQuery)
      }
      return
    }

    const conditionFields = Array.from(
      new Set([...(Object.keys(prevConditions || {}) || []), ...(Object.keys(nextConditions || {}) || [])])
    ).filter((field) => validFieldNames.has(field) && !_.isEqual(prevConditions?.[field], nextConditions?.[field]))

    const selectedMarketFields = ['selectedMarkets4G', 'selectedMarkets5G'].filter(
      (field) =>
        validFieldNames.has(field) && !_.isEqual(prevSelectedMarkets?.[field] || [], nextSelectedMarkets?.[field] || [])
    )

    const changedNetworkFlagFields = Array.from(
      new Set([...(Object.keys(prevNetworkFlags || {}) || []), ...(Object.keys(nextNetworkFlags || {}) || [])])
    ).filter((field) => validFieldNames.has(field) && !_.isEqual(prevNetworkFlags?.[field], nextNetworkFlags?.[field]))

    const changedFields = Array.from(
      new Set([...conditionFields, ...selectedMarketFields, ...changedNetworkFlagFields])
    )

    if (changedFields.length === 0) return

    const removeFieldRules = (node, fieldName) => {
      if (!node || !Array.isArray(node.rules)) return node

      const filteredRules = node.rules
        .map((rule) => {
          if (rule?.rules) {
            return removeFieldRules(rule, fieldName)
          }

          if (rule?.field === fieldName && !this.getIsQueryBuilderDraftRule(rule)) {
            return null
          }

          return rule
        })
        .filter(Boolean)

      return { ...node, rules: filteredRules }
    }

    // Update a field's rule wherever it currently lives in the tree (including inside a nested
    // and/or group) instead of removing + re-adding it at the top level, so a rule the user dragged
    // into a group stays there no matter which other field triggers this resync.
    const replaceFieldRuleInPlace = (node, fieldName, newRule) => {
      if (!node || !Array.isArray(node.rules)) return { found: false, node }

      let found = false
      const rules = node.rules.map((rule) => {
        if (rule?.rules) {
          const nested = replaceFieldRuleInPlace(rule, fieldName, newRule)
          if (nested.found) found = true
          return nested.node
        }

        if (rule?.field === fieldName && !this.getIsQueryBuilderDraftRule(rule)) {
          found = true
          return this.mergeExistingRuleOperator(rule, newRule)
        }

        return rule
      })

      return { found, node: { ...node, rules } }
    }

    let nextQuery = this.clonePlainObject(currentQuery)

    changedFields.forEach((fieldName) => {
      let nextValue = nextConditions?.[fieldName]

      if (fieldName === 'selectedMarkets4G' || fieldName === 'selectedMarkets5G') {
        nextValue = nextSelectedMarkets?.[fieldName] || []
      } else if (networkFlagFields.has(fieldName)) {
        nextValue = nextNetworkFlags?.[fieldName] ? 'true' : ''
      }

      if (this.getIsQueryBuilderEmptyValue(nextValue)) {
        nextQuery = removeFieldRules(nextQuery, fieldName)
        return
      }

      if (this.shouldSyncCpniFieldAsGroup(nextQuery, fieldName, nextValue)) {
        nextQuery = this.replaceCpniFieldRules(nextQuery, fieldName, nextValue)
        return
      }

      const newRule = {
        field: fieldName,
        operator: Array.isArray(nextValue) ? 'in' : '=',
        value: this.getQueryBuilderValueForCondition(nextValue)
      }

      const replaced = replaceFieldRuleInPlace(nextQuery, fieldName, newRule)
      if (replaced.found) {
        nextQuery = replaced.node
        return
      }

      if (!Array.isArray(nextQuery.rules)) {
        nextQuery.rules = []
      }

      nextQuery.rules.push(newRule)
    })

    if (!_.isEqual(nextQuery, currentQuery)) {
      this.persistQueryBuilderViewState(nextQuery)
    }
  }

  hasViewQueryBuilderState = (view = {}) => {
    const adhocQueryConditions = view?.adhocQueryConditions || {}
    return Boolean(
      (Array.isArray(adhocQueryConditions?.queryBuilderQuery?.rules) &&
        adhocQueryConditions.queryBuilderQuery.rules.length > 0) ||
        adhocQueryConditions?.jsonCondition?.logic ||
        adhocQueryConditions?.sqlCondition
    )
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.journeyResetToken !== this.props.journeyResetToken && this.props.journeyResetToken > 0) {
      this.setState({ getSubscriberJourney: false, show4GSectorLayer: false, show5GSectorLayer: false })
    }
    if (prevProps.carrier_key !== this.props.carrier_key) {
      const isKpiQueryDrillDown = Boolean(localStorage.getItem('kpiQueryDrillDown'))
      const obj = isKpiQueryDrillDown
        ? { ...(this.state.conditions || {}), mktEnbSectorCarrier: this.props.carrier_key }
        : { mktEnbSectorCarrier: this.props.carrier_key }
      this.setState({ conditions: obj, disableGetData: false })
      this.props.setQueryFilterConditions(obj)
      this.props.updateView('conditions', obj)
      if (isKpiQueryDrillDown) {
        this.props.updateView('timeFrame', 'last60min')
        this.scheduleDrilldownQuerySubmit(true)
      }
      return
    }
    // if (
    //   prevProps.selectedDefaultMarkets !== this.props.selectedDefaultMarkets &&
    //   this.props.viewName === '' &&
    //   this.props.region === getCookie('defaultRegion')
    // ) {
    //   let conditions
    //   if (this.props.technology === '4G') {
    //     conditions = {
    //       mktEnbSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
    //     }
    //   } else {
    //     conditions = {
    //       mktGnbDuSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
    //     }
    //   }
    //   this.props.setQueryFilterConditions(conditions)
    //   this.props.updateView('conditions', conditions)
    // }
    if (!this.props?.currentView?.timeFrame) {
      this.props.updateView('timeFrame', this.state.timeFrame || 'last60min')
    }
    if (!_.isEqual(prevProps.additionalColumns, this.props.additionalColumns)) {
      this.checkThreshold()
      this.checkCSVThreshold()

      if (!this.isApplyingQueryBuilderChange) {
        const hasViewQueryBuilderState = this.hasViewQueryBuilderState(this.props.currentView)
        // Don't rebuild if user has created any subgroup
        const currentNestingDepth = this.getQueryBuilderNestingDepth(this.state.queryBuilderQuery)
        if (!hasViewQueryBuilderState && currentNestingDepth === 0) {
          const nextQueryBuilderQuery = this.rebuildFlatQueryBuilderQuery(
            this.state.conditions || {},
            this.state.queryBuilderQuery
          )
          if (!_.isEqual(nextQueryBuilderQuery, this.state.queryBuilderQuery)) {
            this.setState({ queryBuilderQuery: nextQueryBuilderQuery })
          }
        }
      }
    }

    if (prevProps.queryTimeFrame !== this.props.queryTimeFrame) {
      this.setState({ timeFrame: this.props.queryTimeFrame })
      this.setSpecificInterval()
    }

    if (prevProps.queryTimeInterval !== this.props.queryTimeInterval) {
      this.setState({ timeInterval: this.props.queryTimeInterval })
    }

    if (prevProps.vendor !== this.props.vendor) {
      this.setFilterConfig(this.props.vendor)
    }

    if (prevProps.region !== this.props.region || prevProps.technology !== this.props.technology) {
      this.fetchMarketOptions4G()
      this.fetchMarketOptions5G()
      // Only reset markets if we're not loading a view with saved markets
      const { savedMarkets4G: savedMarkets4GFromView, savedMarkets5G: savedMarkets5GFromView } =
        this.getSavedMarketsFromView(this.props.currentView)
      const hasViewMarkets4G = Array.isArray(savedMarkets4GFromView) && savedMarkets4GFromView.length > 0
      const hasViewMarkets5G = Array.isArray(savedMarkets5GFromView) && savedMarkets5GFromView.length > 0
      this.setState({
        selectedMarkets4G: hasViewMarkets4G ? savedMarkets4GFromView : [],
        selectedMarkets5G: hasViewMarkets5G ? savedMarkets5GFromView : []
      })
    }

    if (prevProps.region !== this.props.region) {
      this.onClearFilter()
      this.setState({
        timeFrame: 'last60min',
        timeFrameOptions:
          this.props.region === 'WLI_MNI' || this.props.region === 'WLI_Ecds'
            ? this.timeForWLIOptions
            : this.timeOptions,
        showDownloadCsvMessage: false
      })

      if (this.pendingUrlParamConditions) {
        const { technology, market, rootDevice, startDate, endDate } = this.pendingUrlParamConditions
        this.pendingUrlParamConditions = null
        setTimeout(() => this.applyUrlParamConditions(technology, market, rootDevice, startDate, endDate), 0)
      }

      // // Set the default markets when region changes
      // if (this.props.currentView?.viewname === '' && this.props.region === getCookie('defaultRegion')) {
      //   let conditions
      //   if (this.props.technology === '4G') {
      //     conditions = {
      //       mktEnbSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
      //     }
      //   } else {
      //     conditions = {
      //       mktGnbDuSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
      //     }
      //   }
      //   this.props.setQueryFilterConditions(conditions)
      //   this.props.updateView('conditions', conditions)
      // }
    }

    if (this.props.resetToStandardView) {
      this.onClearFilter()
      this.props.setChartType([])
    }

    if (
      prevProps.mobileNoDoubleClickValue !== this.props.mobileNoDoubleClickValue &&
      this.props.mobileNoDoubleClickValue === true &&
      localStorage.getItem('selectedRegionDoubleClick') &&
      localStorage.getItem('DoubleClickMobileNumber')
    ) {
      this.onClearFilter()
      const setMobileNODoubleData = JSON.parse(localStorage.getItem('DoubleClickMobileNumber'))
      const setRegionFromLocal = localStorage.getItem('selectedRegionDoubleClick')
      this.props.setRegion(setRegionFromLocal)
      this.onChangeConfigFilters(setMobileNODoubleData.timeFrame, 'timeFrame')

      const [firstKeyValue, SSKeyValue] = Object.entries(setMobileNODoubleData)[0]
      const keyValue = firstKeyValue === 'MDN' ? 'Subscriber_MSISDN' : firstKeyValue
      const newObject = { [keyValue]: SSKeyValue }
      this.setState({ conditions: newObject, disableGetData: false, disabledCSVBtn: false })
      this.props.setQueryFilterConditions(newObject)
      this.props.updateView('conditions', newObject)
      this.props.setGoToFlag(true)
      setTimeout(() => {
        this.onSubmit()
        this.props.setGoToFlag(false)
        this.props.setDoubleClickValue(false)
        localStorage.removeItem('DoubleClickMobileNumber')
        localStorage.removeItem('selectedRegionDoubleClick')
      }, 7000)
    }
    // updateView mutates the view in place, so a new object here means a different view was loaded.
    if (prevProps.currentView !== this.props.currentView) {
      ;['showBasicFilters', 'showAdvancedFilters', 'showNetworkFlags', 'showQueryBuilder'].forEach((key) => {
        const savedValue = this.props.currentView?.[key]
        if (typeof savedValue === 'boolean' && savedValue !== this.state[key]) {
          this.setState({ [key]: savedValue })
        }
      })
    }
    const hasPendingGoto = this.hasPendingGotoConditions()
    const savedViewConditions = this.getSavedViewConditions(this.props.currentView)
    const prevSavedViewConditions = this.getSavedViewConditions(prevProps.currentView)
    if (!_.isEqual(prevSavedViewConditions, savedViewConditions) && Object.keys(savedViewConditions).length > 0) {
      this.queryBuilderClearedFields.clear()
      const inputCondition =
        localStorage.getItem('QuerySectorDetails') !== null
          ? JSON.parse(localStorage.getItem('QuerySectorDetails'))
          : null
      const getCondition = { ...savedViewConditions }
      if (Object.keys(getCondition).length > 0) {
        if (inputCondition !== null) {
          if (inputCondition?.Market_4G !== undefined) {
            getCondition.Market_4G = inputCondition.Market_4G
            getCondition.Sector_4G = inputCondition.Sector_4G
            getCondition.eNB = inputCondition.eNB
            getCondition.Carrier_4G = inputCondition.Carrier_4G
          } else {
            getCondition.Market_5G = inputCondition.Market_5G
            getCondition.Sector_5G = inputCondition.Sector_5G
            getCondition.gNB = inputCondition.gNB
            getCondition.DU = inputCondition.DU
            getCondition.Carrier_5G = inputCondition.Carrier_5G
          }
        }
        if (localStorage.getItem('chartGotoMarket') && localStorage.getItem('chartGotoNetwork')) {
          let inputCondition
          const gotoObj = JSON.parse(localStorage.getItem('chartGotoMarket'))
          if (localStorage.getItem('chartGotoNetwork') === '4G') {
            inputCondition = { ...gotoObj }
          } else {
            inputCondition = { ...gotoObj }
          }
          if (inputCondition !== null) {
            if (inputCondition?.Market_4G !== undefined) {
              getCondition.Market_4G = inputCondition.Market_4G
              getCondition.eNB = inputCondition.eNB
            } else {
              getCondition.Market_5G = inputCondition.Market_5G
              getCondition.gNB = inputCondition.gNB
            }
          }
          this.setState({ conditions: inputCondition })
          this.props.setQueryFilterConditions(inputCondition)
          this.props.setGoToFlag(true)
          if (this.isChartKpiDrillDown()) {
            this.applyChartDrilldownTime()
            this.scheduleChartDrilldownQuerySubmit()
          } else {
            localStorage.removeItem('chartGotoMarket'), localStorage.removeItem('chartGotoNetwork')
            setTimeout(() => {
              this.onSubmit()
              this.props.setGoToFlag(false)
            }, 2000)
          }
        }
        if (Array.isArray(getCondition.geoLocation)) {
          getCondition.geoLocation = getCondition.geoLocation.join(', ')
        }
        const hasGeoText = Boolean(getCondition.geoLocation && String(getCondition.geoLocation).trim() !== '')
        const isGeoBoxEnabled =
          typeof getCondition.geoLocationBox === 'boolean' ? getCondition.geoLocationBox : hasGeoText

        getCondition.geoLocationBox = isGeoBoxEnabled

        this.props.updateView('conditions', getCondition)
        this.props.setQueryFilterConditions(getCondition)
        this.setState({
          conditions: getCondition,
          geoLocationBox: isGeoBoxEnabled,
          fwa_violator: Boolean(getCondition.fwa_violator)
        })
      }
    }

    if (!_.isEqual(prevProps?.currentView?.adhocQueryConditions, this.props?.currentView?.adhocQueryConditions)) {
      const queryBuilderQueryFromView = this.getQueryBuilderQueryFromView(
        this.props.currentView,
        this.props.queryViewFilterConditions || this.state.conditions || {}
      )
      this.hydrateQueryBuilderFromView(queryBuilderQueryFromView, !hasPendingGoto)

      const currentAdhocQueryConditions = this.props.currentView?.adhocQueryConditions || {}
      const hasLegacyAdhocLogic = Boolean(currentAdhocQueryConditions?.jsonCondition?.logic)
      const hasPersistedQueryBuilder = Array.isArray(currentAdhocQueryConditions?.queryBuilderQuery?.rules)
      if (hasLegacyAdhocLogic && !hasPersistedQueryBuilder) {
        this.props.updateView('adhocQueryConditions', {
          ...currentAdhocQueryConditions,
          queryBuilderQuery: queryBuilderQueryFromView
        })
      }
    }

    // Load selectedMarkets4G and selectedMarkets5G from the view when a view is loaded
    // This check is separate from conditions to ensure markets are restored even when only markets change
    const { savedMarkets4G, savedMarkets5G } = this.getSavedMarketsFromView(this.props.currentView)
    const { savedMarkets4G: prevSavedMarkets4G, savedMarkets5G: prevSavedMarkets5G } = this.getSavedMarketsFromView(
      prevProps.currentView
    )

    // Local market edits (Query Builder sync, buffered typing) update state before the view; don't
    // treat that lag as a view load or the removed market gets restored.
    const hasLocalMarketEdit = this.isApplyingQueryBuilderChange || this.pendingParentUpdates.has('selectedMarkets')
    // Only restore if the view's saved markets changed (not just state changes)
    if (
      !hasLocalMarketEdit &&
      savedMarkets4G &&
      Array.isArray(savedMarkets4G) &&
      savedMarkets4G.length > 0 &&
      (!_.isEqual(savedMarkets4G, prevSavedMarkets4G) || !_.isEqual(this.state.selectedMarkets4G, savedMarkets4G))
    ) {
      this.setState({ selectedMarkets4G: savedMarkets4G })
    }
    if (
      !hasLocalMarketEdit &&
      savedMarkets5G &&
      Array.isArray(savedMarkets5G) &&
      savedMarkets5G.length > 0 &&
      (!_.isEqual(savedMarkets5G, prevSavedMarkets5G) || !_.isEqual(this.state.selectedMarkets5G, savedMarkets5G))
    ) {
      this.setState({ selectedMarkets5G: savedMarkets5G })
    }
    if (!_.isEqual(savedMarkets4G, prevSavedMarkets4G) || !_.isEqual(savedMarkets5G, prevSavedMarkets5G)) {
      this.syncCarrierKeyFromSavedMarkets(savedMarkets4G, savedMarkets5G)
    }
    if (
      prevProps.carrierKeyPolygon !== this.props.carrierKeyPolygon &&
      Object.keys(this.props.carrierKeyPolygon).length > 0
    ) {
      const conditions = { ...this.state.conditions }
      const carrierKeyColumns = [
        'Market_4G',
        'eNB',
        'Sector_4G',
        'Carrier_4G',
        'Market_5G',
        'gNB',
        'Sector_5G',
        'Carrier_5G',
        'DU'
      ]
      carrierKeyColumns.forEach((key) => {
        conditions[key] = ''
      })
      if (this.props.carrierKeyPolygon.network === '4G') {
        conditions['mktGnbDuSectorCarrier'] = '' // For 4G, delete 5G combined
        conditions['mktEnbSectorCarrier'] = this.props.carrierKeyPolygon.carrierKey
        this.setState({
          conditions,
          selectedMarkets4G: [],
          selectedMarkets5G: [], // Also clear 5G markets when 4G carriers are committed
          disablecarrierkeyfields: false,
          disableWildCardfields: true
        })
        this.props.updateView('conditions', conditions)
        this.props.updateView('selectedMarkets4G', [])
        this.props.updateView('selectedMarkets5G', [])
        this.props.setQueryFilterConditions(conditions)
      } else if (this.props.carrierKeyPolygon.network === '5G') {
        conditions['mktEnbSectorCarrier'] = '' // // For 5G, delete 4G combined
        conditions['mktGnbDuSectorCarrier'] = this.props.carrierKeyPolygon.carrierKey
        this.setState({
          conditions,
          selectedMarkets4G: [],
          selectedMarkets5G: [],
          disablecarrierkeyfields: false,
          disableWildCardfields: true
        })
        this.props.updateView('conditions', conditions)
        this.props.updateView('selectedMarkets4G', [])
        this.props.updateView('selectedMarkets5G', [])
        this.props.setQueryFilterConditions(conditions)
      }
      if (this.props.carrierKeyPolygon.geobins) {
        const updatedConditions = { ...conditions }
        updatedConditions['h3_geobin_res7'] = ''
        delete updatedConditions['geoLocation']
        delete updatedConditions['geoLocationBox']
        delete updatedConditions['fwa_violator']
        this.setState({ conditions: updatedConditions, geoLocationBox: false, fwa_violator: false })
        this.props.updateView('conditions', updatedConditions)
        this.props.setQueryFilterConditions(updatedConditions)
      }
    }
    if (this.props.showQueryData) {
      const arr = this.props.additionalColumns
      if (this.state.conditions?.h3_geobin_res7) {
        if (!arr.includes('H3_HexId_Res7')) {
          window.alert(
            'Please add additional columns: EstimatedLat,EstimatedLong,H3_HexId_Res7,H3_HexId_Res8,H3_HexId_Res9'
          )
        }
      }
      this.onSubmit()
      if (!prevProps.showQueryData) {
        this.setState({ lastQueryRunAt: new Date().toISOString() })
      }
      this.props.disableGetData()
    }
    if (prevProps?.currentViewV?.refresh !== this.props?.currentViewV?.refresh) {
      if (this.props?.currentViewV?.refresh === 'norefresh') {
        this.clearCarrierValidation()
      } else if (this.props?.currentViewV?.refresh === '5min') {
        const { mktEnbEtriesValid, mktGnbEtriesValid } = this.validateCarrierEntryLimitFor5min()
        if (!mktEnbEtriesValid) {
          this.setState({
            ismarketFieldValid: false,
            valid4GField: false,
            validationMsg: 'Maximum 8 entries allowed for auto refresh option'
          })
        }
        if (!mktGnbEtriesValid) {
          this.setState({
            ismarketFieldValid: false,
            valid5GField: false,
            validationMsg5G: 'Maximum 8 entries allowed for auto refresh option'
          })
        }
      }
    }
    // if (
    //   prevProps?.currentViewV?.refresh !== this.props?.currentViewV?.refresh ||
    //   prevState?.filterChanged !== this.state?.filterChanged
    // ) {
    //   const isConditionPresent = Object.values(this.props?.currentViewV?.view?.conditions || {}).some(
    //     (val) => val !== '' && val !== null && val !== undefined && val.length !== 0
    //   )
    //   this.props.getDataOnRefresh(isConditionPresent)
    //   if (this.props?.currentViewV?.refresh === '5min' && isConditionPresent) {
    //     if (this.refreshInterval) clearInterval(this.refreshInterval)
    //     this.refreshInterval = null
    //     this.refreshInterval = setInterval(
    //       () => {
    //         this.props.checkCPNI(false)
    //         this.props.setGetDataButton(true)
    //       },
    //       5 * 60 * 1000
    //     )
    //   } else {
    //     if (this.refreshInterval) {
    //       clearInterval(this.refreshInterval)
    //       this.refreshInterval = null
    //     }
    //   }
    // }
    if (
      prevProps?.currentViewV?.refresh !== this.props?.currentViewV?.refresh ||
      prevState?.filterChanged !== this.state?.filterChanged
    ) {
      const isConditionPresent = Object.values(this.props?.currentViewV?.view?.conditions || {}).some(
        (val) => val !== '' && val !== null && val !== undefined && val.length !== 0
      )
      this.props.getDataOnRefresh(isConditionPresent)
    }
    if (this.props.region !== prevProps.region) {
      this.setFilterConfig(this.props.vendor)

      // Set the default markets when technology changes
      // if (this.props.currentView?.viewname === '' && this.props.technology === getCookie('defaultTechnology')) {
      //   let conditions
      //   if (this.props.technology === '4G') {
      //     conditions = {
      //       mktEnbSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
      //     }
      //   } else {
      //     conditions = {
      //       mktGnbDuSectorCarrier: formatMarketsForQuery(this.props.selectedDefaultMarkets, this.props.technology)
      //     }
      //   }
      //   this.props.setQueryFilterConditions(conditions)
      //   this.props.updateView('conditions', conditions)
      // }
    }
    // Check if conditions changed from parent
    if (prevProps.queryViewFilterConditions !== this.props.queryViewFilterConditions) {
      const newConditions = this.props.queryViewFilterConditions || {}
      let geoLocationConverted = newConditions.geoLocation
      if (Array.isArray(geoLocationConverted)) {
        geoLocationConverted = geoLocationConverted.join(', ')
      }

      const nextGeoLocationBox =
        typeof newConditions.geoLocationBox === 'boolean'
          ? newConditions.geoLocationBox
          : Boolean(geoLocationConverted && String(geoLocationConverted).trim() !== '')

      const nextFwaViolator =
        typeof newConditions.fwa_violator === 'boolean'
          ? newConditions.fwa_violator
          : Boolean(this.state.fwa_violator)

      if (
        geoLocationConverted !== this.state.conditions.geoLocation ||
        nextGeoLocationBox !== this.state.geoLocationBox ||
        nextFwaViolator !== this.state.fwa_violator
      ) {
        this.setState((prevState) => ({
          conditions: {
            ...prevState.conditions,
            ...(geoLocationConverted !== undefined ? { geoLocation: geoLocationConverted } : {}),
            geoLocationBox: nextGeoLocationBox,
            fwa_violator: nextFwaViolator
          },
          geoLocationBox: nextGeoLocationBox,
          fwa_violator: nextFwaViolator
        }))
      }
    }

    if (
      !this.isApplyingQueryBuilderChange &&
      (!_.isEqual(prevState.conditions, this.state.conditions) ||
        !_.isEqual(prevState.selectedMarkets4G, this.state.selectedMarkets4G) ||
        !_.isEqual(prevState.selectedMarkets5G, this.state.selectedMarkets5G) ||
        !_.isEqual(prevState.marketOptions4G, this.state.marketOptions4G) ||
        !_.isEqual(prevState.marketOptions5G, this.state.marketOptions5G) ||
        !_.isEqual(prevState.filterConfig, this.state.filterConfig) ||
        prevProps.failureRecordReducer !== this.props.failureRecordReducer ||
        prevProps.rootOnlyDeviceReducer !== this.props.rootOnlyDeviceReducer ||
        prevProps.fwaDataReducer !== this.props.fwaDataReducer ||
        prevProps.sipValueReducer !== this.props.sipValueReducer ||
        prevProps.noSipValueReducer !== this.props.noSipValueReducer ||
        prevProps.only911CallsReducer !== this.props.only911CallsReducer ||
        prevProps.only5gSAReducer !== this.props.only5gSAReducer)
    ) {
      const prevNetworkFlags = {
        only_Failures: Boolean(prevProps.failureRecordReducer),
        rootOnlyDevice: Boolean(prevProps.rootOnlyDeviceReducer),
        only_FWA: Boolean(prevProps.fwaDataReducer),
        only_sip: Boolean(prevProps.sipValueReducer),
        no_sip: Boolean(prevProps.noSipValueReducer),
        only_911_calls: Boolean(prevProps.only911CallsReducer),
        only_5G_SA: Boolean(prevProps.only5gSAReducer)
      }
      const nextNetworkFlags = {
        only_Failures: Boolean(this.props.failureRecordReducer),
        rootOnlyDevice: Boolean(this.props.rootOnlyDeviceReducer),
        only_FWA: Boolean(this.props.fwaDataReducer),
        only_sip: Boolean(this.props.sipValueReducer),
        no_sip: Boolean(this.props.noSipValueReducer),
        only_911_calls: Boolean(this.props.only911CallsReducer),
        only_5G_SA: Boolean(this.props.only5gSAReducer)
      }

      this.syncQueryBuilderFromFilters(
        prevState.conditions || {},
        this.state.conditions || {},
        {
          selectedMarkets4G: prevState.selectedMarkets4G || [],
          selectedMarkets5G: prevState.selectedMarkets5G || []
        },
        {
          selectedMarkets4G: this.state.selectedMarkets4G || [],
          selectedMarkets5G: this.state.selectedMarkets5G || []
        },
        prevNetworkFlags,
        nextNetworkFlags
      )
    }
  }

  componentWillUnmount() {
    this.debouncedSyncQueryBuilderToFilters.cancel()
    this.cancelParentUpdates()
    if (this.pendingQuerySubmitTimer) {
      clearTimeout(this.pendingQuerySubmitTimer)
      this.pendingQuerySubmitTimer = null
    }
    this.onClearFilter()
  }

  setGeoLocationFilterConfig = (filterConfig) => {
    const geoLocConfig = this.clonePlainObject(filterConfig)
    if (geoLocConfig.length > 0 && geoLocConfig[1]?.fields) {
      geoLocConfig[1].fields.push({
        label: 'Geo Location',
        id: 'geoLocation',
        type: 'input',
        toolTip: 'This filter is used to filter on the Geo Location field in the record. Example (37.7749,-122.4194)'
      })
    }
    this.setState({ filterConfig: geoLocConfig })
  }

  validateCarrierEntryLimitFor5min = () => {
    const conditions = this.state.conditions || {}
    const mktEnbEtries = conditions.mktEnbSectorCarrier?.split(',').filter((entry) => entry.trim() !== '') || []
    const mktGnbEtries = conditions.mktGnbDuSectorCarrier?.split(',').filter((entry) => entry.trim() !== '') || []
    return { mktEnbEtriesValid: mktEnbEtries.length <= 8, mktGnbEtriesValid: mktGnbEtries.length <= 8 }
  }

  clearCarrierValidation = () => {
    this.setState({
      ismarketFieldValid: true,
      validationMsg: '',
      validationMsg5G: ''
    })
  }

  validateCarrierEntryLimit = (value, id) => {
    const entries = value.split(',').filter((entry) => entry.trim() !== '')
    const is5MinRefresh = this.props.currentViewV?.refresh === '5min'
    if (is5MinRefresh && entries.length > 8) {
      return false
    }
    return true
  }

  setChartgotoData = () => {
    if (localStorage.getItem('chartGotoMarket') && localStorage.getItem('chartGotoNetwork')) {
      let inputCondition
      const gotoObj = JSON.parse(localStorage.getItem('chartGotoMarket'))
      if (localStorage.getItem('chartGotoNetwork') === '4G') {
        inputCondition = { ...gotoObj }
      } else {
        inputCondition = { ...gotoObj }
      }
      const getCondition = {}
      if (inputCondition !== null) {
        if (inputCondition?.Market_4G !== undefined) {
          getCondition.Market_4G = inputCondition.Market_4G
          getCondition.eNB = inputCondition.eNB
        } else {
          getCondition.Market_5G = inputCondition.Market_5G
          getCondition.gNB = inputCondition.gNB
        }
      }
      this.props.updateView('conditions', inputCondition)
      this.setState({ conditions: inputCondition })
      this.props.setQueryFilterConditions(inputCondition)
      this.props.setGoToFlag(true)

      if (this.isChartKpiDrillDown()) {
        this.applyChartDrilldownTime()
        this.scheduleChartDrilldownQuerySubmit()
      } else {
        this.props.updateView('timeFrame', 'last60min')
        setTimeout(() => {
          // this.handleGetData()
          this.props.setGoToFlag(false)
          localStorage.removeItem('chartGotoMarket'), localStorage.removeItem('chartGotoNetwork')
        }, 2000)
      }
    }
  }

  buildDrilldownCarrierCondition = (inputCondition) => {
    if (!inputCondition || typeof inputCondition !== 'object') return null
    if (inputCondition.mktGnbDuSectorCarrier) {
      return { mktGnbDuSectorCarrier: inputCondition.mktGnbDuSectorCarrier }
    }
    if (inputCondition.mktEnbSectorCarrier) {
      return { mktEnbSectorCarrier: inputCondition.mktEnbSectorCarrier }
    }
    if (inputCondition.carrier_key) {
      return { mktEnbSectorCarrier: String(inputCondition.carrier_key).split('_').join('.') }
    }
    const has4G =
      inputCondition.Market_4G !== undefined && inputCondition.Market_4G !== null && inputCondition.Market_4G !== ''
    if (has4G) {
      return {
        mktEnbSectorCarrier: [
          inputCondition.Market_4G,
          inputCondition.eNB,
          inputCondition.Sector_4G,
          inputCondition.Carrier_4G
        ].join('.')
      }
    }
    const has5G =
      inputCondition.Market_5G !== undefined && inputCondition.Market_5G !== null && inputCondition.Market_5G !== ''
    if (has5G) {
      return {
        mktEnbSectorCarrier: [
          inputCondition.Market_5G,
          inputCondition.gNB,
          inputCondition.DU,
          inputCondition.Sector_5G,
          inputCondition.Carrier_5G
        ].join('.')
      }
    }
    return null
  }

  readDrilldownCarrierCondition = () => {
    try {
      const stored = localStorage.getItem('QuerySectorDetails')
      if (stored) {
        return this.buildDrilldownCarrierCondition(JSON.parse(stored))
      }
    } catch (e) {
      // Keep the carrier already applied from navigation.
    }
    if (this.props.carrier_key) {
      return { mktEnbSectorCarrier: this.props.carrier_key }
    }
    return null
  }

  scheduleDrilldownQuerySubmit = (isKpiQueryDrillDown) => {
    if (isKpiQueryDrillDown && this.kpiDrilldownFetchStarted) return
    if (this.pendingQuerySubmitTimer) {
      clearTimeout(this.pendingQuerySubmitTimer)
    }
    this.props.setGoToFlag(true)
    // KPI drilldown uses the Get Data button path. The shorter wait lets the saved
    // view filters land in state first. Other carrier jumps keep the existing submit.
    const delay = isKpiQueryDrillDown ? 1500 : 7000
    this.pendingQuerySubmitTimer = setTimeout(() => {
      this.pendingQuerySubmitTimer = null
      if (isKpiQueryDrillDown) {
        this.runKpiDrilldownGetData()
      } else {
        this.onSubmit()
        this.props.setGoToFlag(false)
        if (this.props.setResetGridGoto) {
          this.props.setResetGridGoto(true)
        }
      }
    }, delay)
  }

  runKpiDrilldownGetData = () => {
    if (this.kpiDrilldownFetchStarted) return
    this.kpiDrilldownFetchStarted = true
    const carrierCondition = this.readDrilldownCarrierCondition()
    const nextConditions = { ...(this.state.conditions || {}), ...(carrierCondition || {}) }
    this.state.conditions = nextConditions
    this.state.timeFrame = 'last60min'
    this.setState({ conditions: nextConditions, timeFrame: 'last60min', disableGetData: false })
    this.props.updateView('conditions', nextConditions)
    this.props.updateView('timeFrame', 'last60min')
    const homeGotoKpi = localStorage.getItem('kpiQueryDrillDown') || ''
    if (String(homeGotoKpi).toUpperCase().includes('FWA')) {
      this.state.fwaChecked = true
      this.setState({ fwaChecked: true })
      if (this.props.setFwaValue) this.props.setFwaValue(true)
      this.props.updateView('only_FWA', true)
    }
    this.props.setQueryFilterConditions(nextConditions)
    this.handleGetData()
    this.props.setGoToFlag(false)
    if (this.props.setResetGridGoto) {
      this.props.setResetGridGoto(true)
    }
  }

  isChartKpiDrillDown = () =>
    Boolean(localStorage.getItem('kpiQueryDrillDown') || localStorage.getItem('kpiQueryDrillDownMkt'))

  getChartKpiDrillDownName = () =>
    String(localStorage.getItem('kpiQueryDrillDown') || localStorage.getItem('kpiQueryDrillDownMkt') || '').trim()

  buildMarketTrendMinuteInterval = () => {
    const raw = String(localStorage.getItem('chartGotoTimestamp') || '').trim()
    if (!raw) return null

    const dateTime = moment(raw, ['YYYY-MM-DD HH:mm:ss', 'YYYY-MM-DD HH:mm', 'YYYY-MM-DDTHH:mm:ss'], true)
    let minute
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

    return [minute.clone().startOf('minute'), minute.clone().endOf('minute')]
  }

  applyChartDrilldownTime = () => {
    const minuteInterval = localStorage.getItem('kpiQueryDrillDownMkt') ? this.buildMarketTrendMinuteInterval() : null

    if (minuteInterval) {
      this.state.timeFrame = 'SpecificInterval'
      this.state.timeInterval = minuteInterval
      this.setState({ timeFrame: 'SpecificInterval', timeInterval: minuteInterval })
      this.props.updateView('timeFrame', 'SpecificInterval')
      this.props.updateView('timeInterval', minuteInterval)
      this.props.setQueryConfigurations({
        threshold: this.props.queryThreshold || 5000,
        timeFrame: 'SpecificInterval',
        timeZone: this.props.queryTimeZone || this.state.timeZone,
        timeInterval: minuteInterval,
        isAdhocFilter: true
      })
      return
    }

    this.state.timeFrame = 'last60min'
    this.setState({ timeFrame: 'last60min' })
    this.props.updateView('timeFrame', 'last60min')
    this.props.setQueryConfigurations({
      threshold: this.props.queryThreshold || 5000,
      timeFrame: 'last60min',
      timeZone: this.props.queryTimeZone || this.state.timeZone,
      timeInterval: [],
      isAdhocFilter: true
    })
  }

  scheduleChartDrilldownQuerySubmit = () => {
    if (this.chartKpiDrilldownFetchStarted) return
    if (this.pendingQuerySubmitTimer) {
      clearTimeout(this.pendingQuerySubmitTimer)
    }
    this.props.setGoToFlag(true)
    this.pendingQuerySubmitTimer = setTimeout(() => {
      this.pendingQuerySubmitTimer = null
      this.runChartKpiDrilldownGetData()
    }, 1500)
  }

  runChartKpiDrilldownGetData = () => {
    if (this.chartKpiDrilldownFetchStarted) return
    this.chartKpiDrilldownFetchStarted = true

    let nextConditions = { ...(this.state.conditions || {}) }
    try {
      const raw = localStorage.getItem('chartGotoMarket')
      if (raw) {
        nextConditions = { ...nextConditions, ...JSON.parse(raw) }
      }
    } catch (e) {
      // Keep the conditions already applied from the chart navigation.
    }

    this.state.conditions = nextConditions
    this.applyChartDrilldownTime()
    const homeGotoKpi = this.getChartKpiDrillDownName()
    if (String(homeGotoKpi).toUpperCase().includes('FWA')) {
      this.state.fwaChecked = true
      this.setState({ fwaChecked: true })
      if (this.props.setFwaValue) this.props.setFwaValue(true)
      this.props.updateView('only_FWA', true)
    }
    this.setState({ conditions: nextConditions, disableGetData: false })
    this.props.updateView('conditions', nextConditions)
    this.props.setQueryFilterConditions(nextConditions)
    this.handleGetData()
    this.props.setGoToFlag(false)
    if (this.props.setResetGridGoto) {
      this.props.setResetGridGoto(true)
    }
    localStorage.removeItem('chartGotoMarket')
    localStorage.removeItem('chartGotoNetwork')
  }
  setSpecificInterval = () => {
    if (this.props.queryTimeInterval !== '' || []) {
      if (this.props.queryTimeInterval.length !== 0) {
        const startime = moment(this.props.queryTimeInterval[0])
        const endtime = moment(this.props.queryTimeInterval[1])
        const timeIntervals = []
        timeIntervals.push(startime)
        timeIntervals.push(endtime)
        this.setState({
          timeInterval: timeIntervals
        })
      }
    }
  }
  setRegionFilterConfig = (filterConfig) => {
    const regionSpecificConfig = this.clonePlainObject(filterConfig)
    if (regionSpecificConfig.length > 0 && regionSpecificConfig[0]?.fields) {
      const firstField = regionSpecificConfig[0].fields[0]
      if (firstField) {
        firstField.options = [...firstField.options, ...Northern_California_NevadaOptions]
      }
    }
    this.setState({ filterConfig: regionSpecificConfig })
  }
  setFilterConfig = (vendor) => {
    // DMC routing is driven by the configured region metadata, not by a naming convention.
    const regionForRouting = window.sessionStorage.getItem('region') || ''
    const isDmcRegion = region_config[regionForRouting]?.isDmcRegion === true
    const effectiveVendor = isDmcRegion ? 'ECDS' : vendor

    if (effectiveVendor === 'ECDS') {
      const ecdsFilterConfig = isDmcRegion ? defaultDmcEricssonFilterConfig : defaultEricssonFilterConfig
      if (this.props.callLocationFeatureFlag) {
        this.setRegionFilterConfig(defaultEricssonFilterConfigWithGeobin)
      } else if (this.props.region === 'Northern_California_Nevada') {
        this.setRegionFilterConfig(ecdsFilterConfig)
      } else if (GEOLOCATION_REGION.includes(this.props.region)) {
        this.setGeoLocationFilterConfig(ecdsFilterConfig)
      } else {
        this.setState({ filterConfig: ecdsFilterConfig })
      }
    } else {
      this.setState({ filterConfig: defaultNokiaFilterConfig })
    }
  }

  validatePatternOnChange(val, validateMarketField, id) {
    if (specChar.test(val[val.length - 1])) {
      return false
    }
    const screenName = gotoConstants.QUERY
    if (regExpreesionPatternCheck(screenName, val, validateMarketField, id)) {
      return true
    } else {
      return false
    }
  }

  is5GCarrierKeyList = (value) => {
    const entries = String(value || '')
      .split(',')
      .map((entry) => entry.trim())
      .filter((entry) => entry !== '')

    return entries.length > 0 && entries.every((entry) => entry.split('.').length === 5)
  }

  isInvalidMarketSelectionToken = (value) => {
    const token = String(value ?? '')
      .trim()
      .toLowerCase()
    if (!token) return true
    if (token.includes('.')) return true
    return token === '-2' || token === 'true' || token === 'false' || token === 'null' || token === 'undefined'
  }

  isInvalidCarrierKeyToken = (value) => {
    const token = String(value ?? '')
      .trim()
      .toLowerCase()
    if (!token) return true

    // Guard against sentinel values accidentally becoming wildcard carrier keys.
    if (/^(-2|true|false|null|undefined)(\..*)?$/.test(token)) {
      return true
    }

    return false
  }

  splitCarrierKeyTokens = (carrierKeyText = '') => {
    return String(carrierKeyText || '')
      .split(',')
      .map((token) => token.trim())
      .filter((token) => token !== '')
  }

  sanitizeCarrierKeyText = (carrierKeyText = '') => {
    const sanitizedTokens = this.splitCarrierKeyTokens(carrierKeyText).filter(
      (token) => !this.isInvalidCarrierKeyToken(token)
    )

    return Array.from(new Set(sanitizedTokens)).join(', ')
  }

  getMarketPatternSet = (selectedMarkets4G = [], selectedMarkets5G = []) => {
    return new Set([
      ...this.normalizeMarketList(selectedMarkets4G).map((market) => `${market}.*.*.*`),
      ...this.normalizeMarketList(selectedMarkets5G).map((market) => `${market}.*.*.*.*`)
    ])
  }

  extractMarketsFromCarrierText = (carrierKeyText, isFiveG) => {
    const marketPattern = isFiveG ? /^(\d+)\.\*\.\*\.\*\.\*$/ : /^(\d+)\.\*\.\*\.\*$/
    return Array.from(
      new Set(
        this.splitCarrierKeyTokens(carrierKeyText)
          .map((token) => token.match(marketPattern)?.[1])
          .filter(Boolean)
      )
    )
  }

  onChangeFilters = (value, id) => {
    const isCarrierField = id === 'mktEnbSectorCarrier' || id === 'mktGnbDuSectorCarrier'
    const nextValue = isCarrierField ? this.sanitizeCarrierKeyText(value) : value

    if (nextValue) {
      this.setState({ filterChanged: true })
    } else {
      this.setState({ filterChanged: false })
    }
    if (id === 'femto-search') {
      return this.setState({ femtoSeach: !this.state.femtoSeach })
    }
    // geoLocation input is controlled by a parent prop, so it must update the parent immediately.
    const deferParentUpdates = typeof nextValue === 'string' && id !== 'geoLocation'
    let cpniValues = null
    if (id === 'Subscriber_MSISDN' || id === 'IMSI' || id === 'IMEI') {
      setTimeout(() => {
        localStorage.setItem('showCPNIDialog', true)
      }, 5000)
      // Auto-populate query builder with OR logic for comma-separated values
      if (nextValue && typeof nextValue === 'string') {
        cpniValues = this.parseCommaSeparatedValues(nextValue, 10)
      }
    }

    // Unified carrier input is bound to mktEnbSectorCarrier; auto-route 5-part keys to 5G path.
    if (id === 'mktEnbSectorCarrier' && !_.isEmpty(nextValue) && this.is5GCarrierKeyList(nextValue)) {
      return this.onChangeFilters(nextValue, 'mktGnbDuSectorCarrier')
    }

    if (id === 'mktEnbSectorCarrier') {
      if (!_.isEmpty(nextValue)) {
        const isPatternValid = this.validatePatternOnChange(nextValue, validateMarketField4G, id)
        const isLimitValid = this.validateCarrierEntryLimit(nextValue, id)
        const validationMsg =
          isPatternValid && isLimitValid
            ? ''
            : isPatternValid && !isLimitValid
              ? 'Maximum 8 entries allowed for auto refresh option'
              : 'Pattern is wrong, please retry eg) 300.50.*.* or *.*.*.*'
        this.setState({
          ismarketFieldValid: isPatternValid && isLimitValid,
          validationMsg: validationMsg
        })
        if (isPatternValid && isLimitValid) {
          this.setState({ valid4GField: true, valid5GField: true, validationMsg5G: '' })
        } else {
          this.setState({ valid4GField: false })
        }
      } else {
        this.setState({
          ismarketFieldValid: false,
          validationMsg: '',
          validationMessage: ''
        })
        this.setState({ valid4GField: true })
      }
    } else if (id === 'mktGnbDuSectorCarrier') {
      if (!_.isEmpty(nextValue)) {
        const isPatternValid = this.validatePatternOnChange(nextValue, validateMarketField5G, id)
        const isLimitValid = this.validateCarrierEntryLimit(nextValue, id)
        const validationMsg5G =
          isPatternValid && isLimitValid
            ? ''
            : isPatternValid && !isLimitValid
              ? 'Maximum 8 entries allowed for auto refresh option'
              : 'Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.*'
        this.setState({
          ismarketFieldValid: isPatternValid && isLimitValid,
          validationMsg5G: validationMsg5G
        })
        if (isPatternValid && isLimitValid) {
          this.setState({ valid5GField: true, valid4GField: true, validationMsg: '' })
        } else {
          this.setState({ valid5GField: false })
        }
      } else {
        this.setState({
          ismarketFieldValid: false,
          validationMsg5G: '',
          validationMessage5G: ''
        })
        this.setState({ valid5GField: true })
      }
    }

    const conditions = { ...(this.state.conditions || {}) }
    conditions[id] = nextValue
    // Clear the opposite carrier key field when one is entered
    if (id === 'mktEnbSectorCarrier' && nextValue && nextValue.toString().trim() !== '') {
      conditions['mktGnbDuSectorCarrier'] = ''
    } else if (id === 'mktGnbDuSectorCarrier' && nextValue && nextValue.toString().trim() !== '') {
      conditions['mktEnbSectorCarrier'] = ''
    }

    if (isCarrierField) {
      const combinedCarrierText = [conditions.mktEnbSectorCarrier, conditions.mktGnbDuSectorCarrier]
        .filter((text) => !_.isEmpty(text))
        .join(', ')
      const selectedMarkets4G = this.extractMarketsFromCarrierText(combinedCarrierText, false)
      const selectedMarkets5G = this.extractMarketsFromCarrierText(combinedCarrierText, true)

      this.setState({ selectedMarkets4G, selectedMarkets5G })
      const applyMarkets = () => {
        this.props.updateView('selectedMarkets4G', selectedMarkets4G)
        this.props.updateView('selectedMarkets5G', selectedMarkets5G)
      }
      if (deferParentUpdates) {
        this.deferParentUpdate('selectedMarkets', applyMarkets)
      } else {
        applyMarkets()
      }
    }

    const hasValue = (key) => conditions[key] && conditions[key] !== ''
    let disableFlags
    if (['Market_4G', 'Sector_4G', 'Carrier_4G', 'eNB'].some(hasValue)) {
      disableFlags = { disablecarrierkeyfields: true }
    } else if (['Market_5G', 'Sector_5G', 'Carrier_5G', 'gNB', 'DU'].some(hasValue)) {
      disableFlags = { disablecarrierkeyfields: true }
    } else if (hasValue('mktEnbSectorCarrier') || hasValue('mktGnbDuSectorCarrier')) {
      disableFlags = { disableWildCardfields: true, disablehexids: false }
    } else {
      disableFlags = {
        disablecarrierkeyfields: false,
        disableWildCardfields: false,
        disable4ghexids: false,
        disable5ghexids: false
      }
    }
    this.setState({ conditions: conditions, ...disableFlags })
    // for (const key in conditions) {
    //   if (conditions[key] === '' || conditions[key].length === 0) {
    //     delete conditions[key]
    //   }
    // }
    if (deferParentUpdates) {
      this.deferParentUpdate('conditions', () => {
        this.props.updateView('conditions', conditions)
        this.props.setQueryFilterConditions(conditions)
        // cDU's filterChanged check reads the view before this deferred update lands; re-evaluate here.
        this.props.getDataOnRefresh(
          Object.values(conditions).some((val) => val !== '' && val !== null && val !== undefined && val.length !== 0)
        )
      })
    } else {
      this.flushParentUpdates()
      this.props.updateView('conditions', conditions)
      this.props.setQueryFilterConditions(conditions)
    }
    if (cpniValues && cpniValues.length > 0) {
      this.autoPopulateQueryBuilderWithOR(id, cpniValues)
    }
  }

  onChangeConfigFilters = (value, id) => {
    if (id === 'timeFrame') {
      this.setState({ [id]: value }, () => {
        this.saveQueryConfigViewOnChange()
      })
    } else {
      this.setState({ [id]: value })
    }
    this.props.updateView(id, value)
  }
  onChangeConfigTimeZone = (value, id) => {
    this.setState({ [id]: value })
    window.sessionStorage.setItem('timezoneselected', value)
  }

  applyQuickPreset = (timeFrame) => {
    if (timeFrame === 'maxweek') {
      this.handleApplyMaxWeek()
    } else {
      this.onChangeConfigFilters(timeFrame, 'timeFrame')
      if (timeFrame !== 'SpecificInterval') {
        this.setState({ timeInterval: [] })
        this.props.updateView('timeInterval', [])
      }
    }
  }

  fetchMarketOptions4G = async () => {
    try {
      const markets4GEndpoint = '/utilityserviceSimpleCache/markets4GListByRegion'
      const response = await fetchMarketData({}, markets4GEndpoint, '_4G')
      const marketData = response?.[0]?.resultData?.[0] || null
      const markets = marketData?.Market || marketData?.market || marketData?.markets || []

      if (Array.isArray(markets) && markets.length > 0) {
        const options = markets
          .map((market) => ({
            id: String(market),
            value: String(market),
            label: String(market)
          }))
          .sort((a, b) => Number(a.value) - Number(b.value))
        this.setState({ marketOptions4G: options })
      } else {
        this.setState({ marketOptions4G: [] })
      }
    } catch (error) {
      this.setState({ marketOptions4G: [] })
    }
  }

  fetchMarketOptions5G = async () => {
    try {
      const markets5GEndpoint = '/utilityserviceSimpleCache/markets5GListByRegion'
      const response = await fetchMarketData({}, markets5GEndpoint, '_5G')
      const marketData = response?.[0]?.resultData?.[0] || null
      const markets = marketData?.Market || marketData?.market || marketData?.markets || []

      if (Array.isArray(markets) && markets.length > 0) {
        const options = markets
          .map((market) => ({
            id: String(market),
            value: String(market),
            label: String(market)
          }))
          .sort((a, b) => Number(a.value) - Number(b.value))
        this.setState({ marketOptions5G: options })
      } else {
        this.setState({ marketOptions5G: [] })
      }
    } catch (error) {
      this.setState({ marketOptions5G: [] })
    }
  }

  normalizeMarketList = (markets) => {
    if (!Array.isArray(markets)) return []
    return Array.from(
      new Set(
        markets
          .map((market) => (market !== null && market !== undefined ? String(market).trim() : ''))
          .filter((market) => market !== '' && !this.isInvalidMarketSelectionToken(market))
      )
    )
  }

  normalizeSelectedMarketValues = (selectedValues) => {
    if (!Array.isArray(selectedValues)) return []
    return Array.from(
      new Set(
        selectedValues
          .map((item) => {
            const rawValue = item && typeof item === 'object' ? item.value : item
            return rawValue !== null && rawValue !== undefined ? String(rawValue).trim() : ''
          })
          .filter((value) => value !== '' && !this.isInvalidMarketSelectionToken(value))
      )
    )
  }

  getSavedViewData = (view = {}) => {
    if (!view || typeof view !== 'object') return {}
    const nestedView = view?.view && typeof view.view === 'object' ? view.view : {}
    return {
      ...view,
      ...nestedView
    }
  }

  parseSavedSqlCondition = (sqlCondition = '') => {
    if (!sqlCondition || typeof sqlCondition !== 'string') return {}

    const parsed = {}
    const cpniValuesByField = {}
    const fieldMatches = [...sqlCondition.matchAll(/\b([A-Za-z0-9_]+)\s*=\s*(?:'([^']+)'|"([^"]+)"|(\d+))/g)]

    fieldMatches.forEach((match) => {
      const fieldName = match[1]
      const value = match[2] ?? match[3] ?? match[4]
      if (!fieldName || value === undefined || value === null || value === '') return

      if (fieldName === 'Event_Category') {
        parsed.Event_Category = Array.from(
          new Set([...(Array.isArray(parsed.Event_Category) ? parsed.Event_Category : []), String(value)])
        )
      } else if (fieldName === 'Market_5G') {
        parsed.selectedMarkets5G = Array.from(
          new Set([...(Array.isArray(parsed.selectedMarkets5G) ? parsed.selectedMarkets5G : []), String(value)])
        )
      } else if (fieldName === 'Market_4G') {
        parsed.selectedMarkets4G = Array.from(
          new Set([...(Array.isArray(parsed.selectedMarkets4G) ? parsed.selectedMarkets4G : []), String(value)])
        )
      } else if (this.isCpniField(fieldName)) {
        cpniValuesByField[fieldName] = _.uniq([...(cpniValuesByField[fieldName] || []), String(value)])
      }
    })

    Object.entries(cpniValuesByField).forEach(([field, values]) => {
      parsed[field] = values.join(', ')
    })

    if (parsed.Event_Category && parsed.Event_Category.length === 0) delete parsed.Event_Category
    if (parsed.selectedMarkets5G && parsed.selectedMarkets5G.length === 0) delete parsed.selectedMarkets5G
    if (parsed.selectedMarkets4G && parsed.selectedMarkets4G.length === 0) delete parsed.selectedMarkets4G

    return parsed
  }

  normalizeSavedEventCategoryValues = (values = []) => {
    const numericMap = new Map()

    const fallbackConfigs = [defaultEricssonFilterConfig, defaultEricssonFilterConfigWithGeobin]
    ;(this.state.filterConfig || []).forEach((group) => {
      ;(group.fields || []).forEach((field) => {
        if (field?.id !== 'Event_Category' || !Array.isArray(field.options)) return
        field.options.forEach((option) => {
          if (!option || option.value === undefined || option.value === null) return
          const optionKey = String(option.value).trim()
          const optionLabel = option.label !== undefined ? String(option.label).trim() : ''
          if (!optionKey) return
          if (optionLabel) numericMap.set(optionLabel, optionKey)
          numericMap.set(optionKey, optionKey)
        })
      })
    })

    fallbackConfigs.forEach((groupSet) => {
      ;(groupSet || []).forEach((group) => {
        ;(group.fields || []).forEach((field) => {
          if (field?.id !== 'Event_Category' || !Array.isArray(field.options)) return
          field.options.forEach((option) => {
            if (!option || option.value === undefined || option.value === null) return
            const optionKey = String(option.value).trim()
            const optionLabel = option.label !== undefined ? String(option.label).trim() : ''
            if (!optionKey) return
            if (optionLabel) numericMap.set(optionLabel, optionKey)
            numericMap.set(optionKey, optionKey)
          })
        })
      })
    })

    const toScalar = (value) => {
      if (value === null || value === undefined || value === '') return ''
      if (typeof value === 'object') {
        if ('value' in value && value.value !== null && value.value !== undefined) {
          return String(value.value).trim()
        }
        if ('label' in value && value.label !== null && value.label !== undefined) {
          return String(value.label).trim()
        }
        return ''
      }
      return String(value).trim()
    }

    const normalized = Array.isArray(values) ? values : [values]
    return Array.from(
      new Set(
        normalized
          .map((value) => {
            const rawValue = toScalar(value)
            if (!rawValue) return ''
            return numericMap.get(rawValue) || rawValue
          })
          .filter((value) => value !== '')
      )
    )
  }

  getSavedViewConditions = (view = {}) => {
    const currentView = this.getSavedViewData(view)
    const savedConditions = currentView?.conditions || currentView?.view?.conditions || {}
    const rawConditions = savedConditions && typeof savedConditions === 'object' ? savedConditions : {}

    const adhocConditions = currentView?.adhocQueryConditions || currentView?.view?.adhocQueryConditions || {}
    const queryBuilderQuery = adhocConditions?.queryBuilderQuery || {}
    const sqlCondition = adhocConditions?.sqlCondition || currentView?.queryViewFilterConditions?.sqlCondition || ''

    const parsedSqlCondition = this.parseSavedSqlCondition(sqlCondition)
    const queryBuilderRules = Array.isArray(queryBuilderQuery?.rules) ? queryBuilderQuery.rules : []
    const parsedBuilderConditions = queryBuilderRules.reduce((acc, rule) => {
      if (!rule?.field || this.getIsQueryBuilderEmptyValue(rule?.value)) return acc
      if (rule.field === 'Event_Category') {
        acc.Event_Category = Array.isArray(rule.value) ? rule.value : [rule.value]
      }
      if (rule.field === 'selectedMarkets5G') {
        acc.selectedMarkets5G = Array.isArray(rule.value) ? rule.value : [rule.value]
      }
      if (rule.field === 'selectedMarkets4G') {
        acc.selectedMarkets4G = Array.isArray(rule.value) ? rule.value : [rule.value]
      }
      return acc
    }, {})
    this.getCpniFields().forEach((field) => {
      const values = this.getCpniRuleValues(queryBuilderQuery, field)
      if (values.length > 0) parsedBuilderConditions[field] = values.join(', ')
    })

    const preferredSavedConditions = {
      ...rawConditions,
      ...parsedBuilderConditions,
      ...parsedSqlCondition
    }

    if (preferredSavedConditions.Event_Category && Array.isArray(preferredSavedConditions.Event_Category)) {
      preferredSavedConditions.Event_Category = this.normalizeSavedEventCategoryValues(
        preferredSavedConditions.Event_Category
      )
    }

    if (preferredSavedConditions.selectedMarkets5G && Array.isArray(preferredSavedConditions.selectedMarkets5G)) {
      preferredSavedConditions.selectedMarkets5G = Array.from(
        new Set(preferredSavedConditions.selectedMarkets5G.map((value) => String(value).trim()).filter(Boolean))
      )
    }

    if (preferredSavedConditions.selectedMarkets4G && Array.isArray(preferredSavedConditions.selectedMarkets4G)) {
      preferredSavedConditions.selectedMarkets4G = Array.from(
        new Set(preferredSavedConditions.selectedMarkets4G.map((value) => String(value).trim()).filter(Boolean))
      )
    }

    return preferredSavedConditions
  }

  getSavedMarketsFromView = (view) => {
    const currentView = this.getSavedViewData(view)
    const selected4G = this.normalizeMarketList(currentView?.selectedMarkets4G)
    const selected5G = this.normalizeMarketList(currentView?.selectedMarkets5G)
    const marketIds4G = this.normalizeMarketList(currentView?.marketIds4G)
    const marketIds5G = this.normalizeMarketList(currentView?.marketIds5G)

    return {
      savedMarkets4G: selected4G.length > 0 ? selected4G : marketIds4G,
      savedMarkets5G: selected5G.length > 0 ? selected5G : marketIds5G
    }
  }

  syncCarrierKeyFromSavedMarkets = (savedMarkets4G = [], savedMarkets5G = []) => {
    const normalized4G = this.normalizeMarketList(savedMarkets4G)
    const normalized5G = this.normalizeMarketList(savedMarkets5G)
    if (normalized4G.length === 0 && normalized5G.length === 0) return

    // IMPORTANT: use the functional setState updater form here. This method can run in the
    // same componentDidUpdate tick as other `this.setState({ conditions: ... })` calls (e.g. the
    // saved-view hydration that restores Event_Category). Reading `this.state.conditions`
    // synchronously would use a stale pre-batch snapshot and silently clobber whatever the other
    // pending setState calls just set, because React merges `conditions` as a single top-level key.
    // Using the updater's `prevState` guarantees we build on top of the latest queued state.
    this.setState(
      (prevState) => {
        const conditions = { ...(prevState.conditions || {}) }
        const existingCarrier4GText = (conditions.mktEnbSectorCarrier || '').trim()
        const existingCarrier5GText = (conditions.mktGnbDuSectorCarrier || '').trim()

        const existing4GTokens = existingCarrier4GText
          .split(',')
          .map((token) => token.trim())
          .filter((token) => token !== '')
        const existing5GTokens = existingCarrier5GText
          .split(',')
          .map((token) => token.trim())
          .filter((token) => token !== '')

        const marketPatterns4G = normalized4G.map((market) => `${market}.*.*.*`)
        const marketPatterns5G = normalized5G.map((market) => `${market}.*.*.*.*`)

        const merged4GTokens = Array.from(new Set([...existing4GTokens, ...marketPatterns4G]))
        const merged5GTokens = Array.from(new Set([...existing5GTokens, ...marketPatterns5G]))

        const mergedCarrier4GText = merged4GTokens.join(', ')
        const mergedCarrier5GText = merged5GTokens.join(', ')

        if (
          mergedCarrier4GText === (conditions.mktEnbSectorCarrier || '') &&
          mergedCarrier5GText === (conditions.mktGnbDuSectorCarrier || '')
        ) {
          return null
        }

        conditions.mktEnbSectorCarrier = mergedCarrier4GText
        conditions.mktGnbDuSectorCarrier = mergedCarrier5GText
        return { conditions }
      },
      () => {
        this.props.setQueryFilterConditions(this.state.conditions)
        this.props.updateView('conditions', this.state.conditions)
      }
    )

    this.props.updateView('selectedMarkets4G', normalized4G)
    this.props.updateView('selectedMarkets5G', normalized5G)
  }

  onChangeMarketDropdown4G = (selectedValues) => {
    const selectedMarkets4G = this.normalizeSelectedMarketValues(selectedValues)
    const selectedMarkets5G = this.normalizeMarketList(this.state.selectedMarkets5G || [])
    const previousMarkets4G = this.normalizeMarketList(this.state.selectedMarkets4G || [])

    const conditions = this.mergeMarketPatternsForQueryBuilder(
      this.state.conditions,
      selectedMarkets4G,
      selectedMarkets5G,
      previousMarkets4G,
      selectedMarkets5G
    )

    this.setState({ selectedMarkets4G, conditions, ismarketFieldValid: true, validationMsg: '' })
    this.props.updateView('selectedMarkets4G', selectedMarkets4G)
    this.props.updateView('conditions', conditions)
    this.props.setQueryFilterConditions(conditions)
  }

  onChangeMarketDropdown5G = (selectedValues) => {
    const selectedMarkets5G = this.normalizeSelectedMarketValues(selectedValues)
    const selectedMarkets4G = this.normalizeMarketList(this.state.selectedMarkets4G || [])
    const previousMarkets5G = this.normalizeMarketList(this.state.selectedMarkets5G || [])

    const conditions = this.mergeMarketPatternsForQueryBuilder(
      this.state.conditions,
      selectedMarkets4G,
      selectedMarkets5G,
      selectedMarkets4G,
      previousMarkets5G
    )

    this.setState({ selectedMarkets5G, conditions, ismarketFieldValid: true, validationMsg5G: '' })
    this.props.updateView('selectedMarkets5G', selectedMarkets5G)
    this.props.updateView('conditions', conditions)
    this.props.setQueryFilterConditions(conditions)
  }

  isMarketGeneratedPattern = (token, selectedMarkets) => {
    // Check if a token matches any of the market-generated patterns from the given markets
    // Market patterns are in format: market.*.*.*  (4G) or market.*.*.*.* (5G)
    const marketPatterns = selectedMarkets.map((market) => `${market}.*`)
    return marketPatterns.some((pattern) => {
      const escaped = pattern.replace(/\./g, '\\.')
      const regex = new RegExp(`^${escaped}.*`)
      return regex.test(token)
    })
  }

  isMarketPattern = (token) => {
    // Check if a token looks like a market-generated pattern (e.g., "1.*.*.*" or "1.2.*.*.*")
    // Market patterns have the format: digits/wildcards with dots and ending in wildcards
    // A simple heuristic: if it contains ".*" it's likely a market pattern
    return token.includes('.*')
  }

  getSelectedMarketOptions4G = (selectedMarkets) => {
    if (!selectedMarkets || selectedMarkets.length === 0) return []
    const normalizedSelected = new Set(this.normalizeMarketList(selectedMarkets))
    return this.state.marketOptions4G.filter((option) => normalizedSelected.has(String(option.value)))
  }

  getSelectedMarketOptions5G = (selectedMarkets) => {
    if (!selectedMarkets || selectedMarkets.length === 0) return []
    const normalizedSelected = new Set(this.normalizeMarketList(selectedMarkets))
    return this.state.marketOptions5G.filter((option) => normalizedSelected.has(String(option.value)))
  }

  getMultiSelectConditionValue = (fieldId) => {
    const isEmptyConditionValue = (value) =>
      value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)

    let rawValue = this.state.conditions?.[fieldId]
    if (isEmptyConditionValue(rawValue) && !this.queryBuilderClearedFields.has(fieldId)) {
      // `state.conditions` can end up missing a field even though the saved view actually has a
      // value for it (e.g. the Query Builder round-trip in componentDidUpdate can rebuild
      // `conditions` from its own rule set and drop fields that don't have a corresponding rule).
      // Fall back to the saved view's own conditions so the dropdown still reflects what was saved.
      // Skip this fallback for fields the user explicitly cleared via the Query Builder, otherwise
      // the removed value reappears in Query Filters instead of staying in sync.
      const savedViewValue = this.getSavedViewConditions(this.props.currentView)?.[fieldId]
      if (!isEmptyConditionValue(savedViewValue)) {
        rawValue = savedViewValue
      }
    }
    const normalizedValue = fieldId === 'Event_Category' ? this.normalizeSavedEventCategoryValues(rawValue) : rawValue

    const normalizeOptionArray = (value) => {
      if (Array.isArray(value)) {
        return value
          .map((entry) => {
            if (entry === null || entry === undefined || entry === '') return null
            if (typeof entry === 'object') {
              if ('value' in entry && entry.value !== null && entry.value !== undefined) return String(entry.value)
              if ('label' in entry && entry.label !== null && entry.label !== undefined) return String(entry.label)
              return null
            }
            return String(entry)
          })
          .filter((entry) => entry !== null && entry !== '')
      }
      return []
    }

    const arrayValues = normalizeOptionArray(normalizedValue)
    if (arrayValues.length > 0) {
      return arrayValues.map((value) => ({ value }))
    }

    if (normalizedValue === null || normalizedValue === undefined || normalizedValue === '') {
      return []
    }

    if (typeof normalizedValue === 'string') {
      return normalizedValue
        .split(',')
        .map((value) => value.trim())
        .filter((value) => value !== '')
        .map((value) => ({ value }))
    }

    return [{ value: String(normalizedValue) }]
  }

  onSubmit = (conditionsPreFilled) => {
    this.flushParentUpdates()
    this.debouncedSyncQueryBuilderToFilters.flush()
    if (
      sessionStorage.getItem('timezoneselected') === null &&
      (this.props.region === 'WLI_Ecds' || this.props.region === 'WLI_MNI')
    ) {
      sessionStorage.setItem('timezoneselected', this.state.timeZone)
    }
    const failureRecord = this.props.failureRecordReducer
    const rootOnlyDevice = this.props.rootOnlyDeviceReducer
    const sipValue = this.props.sipValueReducer
    const noSipValue = this.props.noSipValueReducer
    const fwaValue = this.props.fwaDataReducer
    const only911Calls = this.props.only911CallsReducer
    const { conditions, timeFrame, timeInterval, timeZone } = this.state
    const only5gSAReducer = this.props.only5gSAReducer
    const filterCondition = _.pickBy(conditions, (value) => !_.isEmpty(value) || _.isNumber(value))
    // Note: marketIds4G and marketIds5G are now sent at root level in QueryScreenLayout.js, not inside filterCondition
    const filterPreFilledConditions = _.pickBy(conditionsPreFilled, (value) => !_.isEmpty(value) || _.isNumber(value))
    const queryBuilderConditions = this.getQueryBuilderPayloadConditions(filterCondition)
    const effectiveFilterCondition = this.withQuickFilterConditions(queryBuilderConditions, filterCondition)
    const effectivePreFilledConditions = this.withQuickFilterConditions(
      this.getQueryBuilderPayloadConditions(filterPreFilledConditions),
      filterPreFilledConditions
    )

    // double check we don't request too many records before fetch
    let threshold = this.props.queryThreshold
    const maxRecords = getMaxRecords(this.props.additionalColumns.length)
    if (threshold > maxRecords) {
      threshold = maxRecords
      this.props.updateView('threshold', maxRecords)
    }

    const payload = {
      threshold: threshold,
      timeFrame: timeFrame,
      timeZone: timeZone,
      timeInterval: timeInterval,
      isAdhocFilter: true
    }
    this.props.setFwaValue(fwaValue)
    this.props.setSipValue(sipValue)
    this.props.setNoSipValue(noSipValue)
    this.props.setFailureRecord(failureRecord)
    this.props.setRootOnlyDevice(rootOnlyDevice)
    this.props.setOnly911Calls(only911Calls)
    this.props.setQueryConfigurations(payload)
    this.props.isPreFilterApplied && !_.isEmpty(filterPreFilledConditions)
      ? this.props.setQueryFilterConditions(effectivePreFilledConditions)
      : this.props.setQueryFilterConditions(effectiveFilterCondition)
    this.props.SetresetToStandardView(false)
    this.props.set5gSAonlyValue(only5gSAReducer)
    this.props.isPreFilterApplied === false && this.props.setFilterFlag(true)
    this.props.setCSVFlag(false)
  }
  onClearFilter = () => {
    this.cancelParentUpdates()
    this.props.updateView('conditions', {
      IMEI: '',
      IMSI: '',
      Subscriber_MSISDN: '',
      Session_Status: '',
      mktEnbSectorCarrier: '',
      Market_4G: '',
      Sector_4G: '',
      eNB: '',
      Carrier_4G: '',
      mktGnbDuSectorCarrier: '',
      Market_5G: '',
      Sector_5G: '',
      gNB: '',
      Carrier_5G: '',
      DU: '',
      h3_geobin_res7: '',
      Event_Category: [],
      VoLTE_VoNR_Category: [],
      RRCCategory: [],
      VoLTE_Category: [],
      '4G_CSL_Event': [],
      '5G_CSL_Event': [],
      '5G_Event_Category': [],
      '5G_Release_Reason': [],
      ProcCategory1: [],
      ProcCategory2: [],
      ProcCategory3: [],
      geoLocation: '',
      geoLocationBox: false,
      fwa_violator: false
    })
    this.props.clearHexIds()
    this.props.updateView('failureRecordReducer', false)
    this.props.updateView('rootOnlyDevices', false)
    this.props.updateView('only_FWA', false)
    this.props.updateView('only_sip', false)
    this.props.updateView('no_sip', false)
    this.props.updateView('only_911_calls', false)
    this.props.updateView('only_5G_SA', false)
    this.props.updateView('selectedMarkets4G', [])
    this.props.updateView('selectedMarkets5G', [])
    this.setState({
      conditions: {},
      selectedMarkets4G: [],
      selectedMarkets5G: [],
      valid4GField: true,
      valid5GField: true,
      timeInterval: [],
      fwaChecked: false,
      failurRecordValue: false,
      rootOnlyDeviceChecked: false,
      sipValue: false,
      noSipValue: false,
      sipErrmsg: '',
      only911Calls: false,
      only5gSAReducer: false,
      geoLocationBox: false,
      fwa_violator: false
    })
    // if (this.props.region !== 'Florida') {
    //   this.setState({ geoLocationBox: false })
    // }
    this.props.setQueryConfigurations({ timeInterval: [] })
    this.props.setQueryFilterConditions({})
    this.props.setCSVFlag(false)
    this.setState({
      timeFrame: 'last60min',
      disableWildCardfields: false,
      disablecarrierkeyfields: false,
      disable4ghexids: false,
      disable5ghexids: false,
      validationMsg: false,
      validationMsg5G: false
    })
    this.props.setFilterFlag(false)
    this.props.setQueryOnClearFilter(true)
    this.props.SetresetToStandardView(false)
    this.props.setFailureRecord(false)
    this.props.setRootOnlyDevice(false)
    this.props.setFwaValue(false)
    this.props.setSipValue(false)
    this.props.setNoSipValue(false)
    this.props.setOnly911Calls(false)
    this.props.updateView('threshold', 5000)
    this.props.updateView('csvmaxlimit', 200000)
    this.props.updateView('selectedMarkets4G', [])
    this.props.updateView('selectedMarkets5G', [])
    this.props.set5gSAonlyValue(false)
    this.props.updateView('timeFrame', '')
    this.props.set5gSAonlyValue(false)
  }
  setInterval = (params) => {
    this.setState({ timeInterval: params }, () => {
      this.saveQueryConfigViewOnChange()
    })
  }

  disabledDate = (current) => {
    if (
      this.state.failurRecordValue === false &&
      window.sessionStorage.getItem('region').toLowerCase() !== 'wli_mni' &&
      window.sessionStorage.getItem('region').toLowerCase() !== 'wli_ecds'
    ) {
      const startDate = moment().subtract(hourlyDateLimit, 'd').toDate()
      const endDate = moment('23:59:59', 'HH:mm:ss')
      return current.isAfter(endDate) || current.isSameOrBefore(startDate)
    } else if (
      this.state.failurRecordValue === false &&
      (window.sessionStorage.getItem('region').toLowerCase() === 'wli_mni' ||
        window.sessionStorage.getItem('region').toLowerCase() === 'wli_ecds')
    ) {
      const startDate = moment().subtract(WLIhourlyDateLimit, 'd').toDate()
      const endDate = moment('23:59:59', 'HH:mm:ss')
      return current.isAfter(endDate) || current.isSameOrBefore(startDate)
    } else {
      const startDate = moment().subtract(failurehourlyDateLimit, 'd').toDate()
      const endDate = moment('23:59:59', 'HH:mm:ss')
      return current.isAfter(endDate) || current.isSameOrBefore(startDate)
    }
  }

  // Get Data is only disabled when no filter at all is applied.
  disableGetData = () => {
    const { conditions, selectedMarkets4G, selectedMarkets5G } = this.state
    // geoLocationBox only enables the geo input; it was enabling Get Data on region switch.
    const nonFilterKeys = new Set(['geoLocationBox', 'jsonCondition', 'sqlCondition', 'queryBuilderQuery'])
    const hasCondition = Object.entries(conditions || {}).some(
      ([key, value]) => !nonFilterKeys.has(key) && !this.getIsQueryBuilderEmptyValue(value)
    )
    const hasMarketSelection =
      (selectedMarkets4G && selectedMarkets4G.length > 0) || (selectedMarkets5G && selectedMarkets5G.length > 0)
    const hasNetworkFlag = [
      this.props.failureRecordReducer,
      this.props.rootOnlyDeviceReducer,
      this.props.fwaDataReducer,
      this.props.sipValueReducer,
      this.props.noSipValueReducer,
      this.props.only911CallsReducer,
      this.props.only5gSAReducer
    ].some(Boolean)
    const hasQueryBuilderRule =
      this.state.showQueryBuilder &&
      this.collectQueryBuilderRules(this.state.queryBuilderQuery).some((rule) => !this.getIsQueryBuilderDraftRule(rule))

    return !(hasCondition || hasMarketSelection || hasNetworkFlag || hasQueryBuilderRule)
  }

  // limiting the number Max Records
  setThreshold = (newThreshold) => {
    const newMaxRecords = parseInt(newThreshold)
    if (isNaN(newMaxRecords)) {
      this.props.updateView('threshold', 1)
      return
    }
    this.props.updateView('threshold', newMaxRecords)

    this.checkThreshold(newMaxRecords)
    this.saveQueryConfigViewOnChange()
  }

  checkThreshold = (newMaxRecords = this.props.queryThreshold) => {
    const numOfColumns = this.props.additionalColumns.length
    const maxRecords = getMaxRecords(numOfColumns)
    if (newMaxRecords > maxRecords) {
      this.setState({
        errormsg: `Max Records should not be greater than ${maxRecords}`
      })
      this.props.updateView('threshold', maxRecords)
    } else {
      this.setState({
        errormsg: ''
      })
    }
  }

  checkCSVThreshold = (newMaxRecords = this.props.csvQueryThreshold) => {
    const numOfColumns = this.props.additionalColumns.length
    const maxRecords = getCSVMaxRecords(numOfColumns)
    if (newMaxRecords > maxRecords) {
      this.props.updateView('csvmaxlimit', maxRecords)
    }
  }

  onDownloadCSV = () => {
    this.flushParentUpdates()
    this.debouncedSyncQueryBuilderToFilters.flush()
    if (
      sessionStorage.getItem('timezoneselected') === null &&
      (this.props.region === 'WLI_Ecds' || this.props.region === 'WLI_MNI')
    ) {
      sessionStorage.setItem('timezoneselected', this.state.timeZone)
    }
    const timeZone =
      window.sessionStorage.getItem('region') === 'WLI_MNI' || window.sessionStorage.getItem('region') === 'WLI_Ecds'
        ? window.sessionStorage.getItem('timezoneselected') || 'US/Central'
        : region_config[this.props.region].timeZone

    const failureRecord = this.props.failureRecordReducer
    const rootOnlyDevice = this.props.rootOnlyDeviceReducer
    const sipValue = this.props.sipValueReducer
    const noSipValue = this.props.noSipValueReducer
    const fwaValue = this.props.fwaDataReducer
    const only911Calls = this.props.only911CallsReducer
    const only5gSAReducer = this.props.only5gSAReducer
    const { conditions, timeFrame, timeInterval } = this.state
    const filterCondition = _.pickBy(conditions, (value) => !_.isEmpty(value) || _.isNumber(value))
    // Note: marketIds4G and marketIds5G are now sent at root level in QueryScreenLayout.js, not inside filterCondition
    const effectiveFilterCondition = this.withQuickFilterConditions(
      this.getQueryBuilderPayloadConditions(filterCondition),
      filterCondition
    )

    // double check we don't request too many records before fetch
    let thresholdCSV = this.props.csvQueryThreshold
    const maxRecords = getCSVMaxRecords(this.props.additionalColumns.length)
    if (thresholdCSV > maxRecords) {
      thresholdCSV = maxRecords
      this.props.updateView('csvmaxlimit', thresholdCSV)
    }

    const payload = {
      threshold: thresholdCSV,
      timeFrame: timeFrame,
      timeZone: timeZone,
      timeInterval: timeInterval,
      isAdhocFilter: true,
      csvQueryThreshold: thresholdCSV
    }
    this.props.setFwaValue(fwaValue)
    this.props.setSipValue(sipValue)
    this.props.setNoSipValue(noSipValue)
    this.props.setFailureRecord(failureRecord)
    this.props.setRootOnlyDevice(rootOnlyDevice)
    this.props.setOnly911Calls(only911Calls)
    this.props.setQueryConfigurations(payload)
    this.props.setQueryFilterConditions(effectiveFilterCondition)
    this.props.SetresetToStandardView(false)
    this.props.setFilterFlag(false)
    this.props.setCSVFlag(true)
    this.props.set5gSAonlyValue(only5gSAReducer)
    this.onExport(effectiveFilterCondition, thresholdCSV, timeZone)
  }

  onExport = async (filterCondition, thresholdCSV, timeZone) => {
    const isCPNI = this.props.checkCPNIcvs(false, filterCondition)
    const queryTimeFrame = this.props.queryTimeFrame
    const queryTimeInterval = this.props.queryTimeInterval
    const { startTime, endTime } = getStartAndEndTime(queryTimeFrame, queryTimeInterval)

    const payload = {
      startDate: startTime,
      endDate: endTime,
      additionalColumn: this.props.additionalColumns,
      thresholdValue: thresholdCSV,
      filterCondition: filterCondition,
      adhoc: true,
      failureRecs: this.props?.currentView?.failureRecordReducer || false,
      rootData: this.props?.currentView?.rootOnlyDevices || false,
      onlySipData: this.props?.currentView?.only_sip || false,
      noSipData: this.props?.currentView?.no_sip || false,
      fwaData: this.props?.currentView?.only_FWA || false,
      e911Call: this.props?.currentView?.only_911_calls || false,
      gsamData: getIsGsamDataAllowed(),
      only5GSAData: this.props?.currentView?.only_5G_SA || false,
      region: window.sessionStorage.getItem('region'),
      timezone: timeZone,
      username: getCookie('usernameHeader') ?? '',
      csvDownload: true
    }

    const startTimeMs = Date.now() // For performance tracking
    if (!isCPNI) {
      this.setState({ downloadCsvStatus: 'downloading', showDownloadCsvMessage: true })
      const sessionRegion = (window.sessionStorage.getItem('region') || this.props.region || '').toString()
      const isDmcRegionForRoute = region_config[sessionRegion]?.isDmcRegion === true

      let csvDownloadUri = '/querywebservices/query_screen_download_csv'
      if (isDmcRegionForRoute) {
        csvDownloadUri = '/dmcquerywebservices/query_screen_download_csv'
      } else if (this.props.vendor === 'ECDS') {
        csvDownloadUri = '/ecdsquerywebservices/query_screen_download_csv'
      }
      const url = ssl + hostName + csvDownloadUri
      try {
        await queryClient.fetchQuery({
          queryKey: ['downloadCSV', payload, url],
          queryFn: async () => {
            const response = await axios.post(url, payload, {
              timeout: 400000,
              responseType: 'blob'
            })
            // Handle file download
            const contentDisposition = response.headers['content-disposition']
            const filename = contentDisposition
              ? contentDisposition.split('filename=')[1].replace(/"/g, '')
              : 'download.csv'
            const blob = new Blob([response.data], { type: 'text/csv' })
            const link = document.createElement('a')
            link.href = window.URL.createObjectURL(blob)
            link.download = filename
            document.body.appendChild(link)
            link.click()
            link.remove()
            return response
          },
          staleTime: 0 // No caching for downloads
        })
        const endTimeMs = Date.now()
        const elapsed = ((endTimeMs - startTimeMs) / 1000).toFixed(2) // seconds
        this.setState({ downloadCsvStatus: 'success', downloadCsvTime: elapsed, showDownloadCsvMessage: true })
        this.props.setCSVFlag(false)
      } catch (error) {
        this.setState({ downloadCsvStatus: 'failure', showDownloadCsvMessage: true })
        this.props.setCSVFlag(false)
      }
    }
  }
  handleDismissDownloadCsvMessage = () => {
    this.setState({ showDownloadCsvMessage: false })
  }
  // limiting the number of digits in CVS Max Records
  setCSVThresholds = (newThreshold) => {
    const newMaxRecords = parseInt(newThreshold)
    if (isNaN(newMaxRecords)) {
      this.props.updateView('csvmaxlimit', 1)
      return
    }

    const numOfColumns = this.props.additionalColumns.length
    const maxRecords = getCSVMaxRecords(numOfColumns)
    if (newMaxRecords > maxRecords) {
      this.setState({
        errormsg: `CSV Records should not be greater than ${maxRecords}`
      })
      this.props.updateView('csvmaxlimit', maxRecords)
    } else {
      this.setState({ errormsg: '' })
      this.props.updateView('csvmaxlimit', newMaxRecords)
    }
  }

  disableCSVGetData = () => {
    const { valid4GField, valid5GField, conditions, selectedMarkets4G, selectedMarkets5G } = this.state
    const isEmpty = !Object.values(conditions).some((x) => x !== null && x !== '' && x?.length !== 0)

    // make sure threshold is not greater than allowed max records for the number of columns
    let isValidMaxRecordCSV = false
    const maxRecords = this.props.csvQueryThreshold
    const numOfColumns = this.props.additionalColumns.length
    if (!isNaN(maxRecords) && maxRecords <= getCSVMaxRecords(numOfColumns)) {
      isValidMaxRecordCSV = true
    }

    const hasMarketSelection =
      (selectedMarkets4G && selectedMarkets4G.length > 0) || (selectedMarkets5G && selectedMarkets5G.length > 0)

    if (valid4GField && valid5GField && isValidMaxRecordCSV && (!isEmpty || hasMarketSelection)) {
      return false
    } else {
      return true
    }
  }

  saveQueryConfigViewOnChange = () => {
    const { timeFrame, timeInterval, timeZone } = this.state
    const saveQueryConfig = {
      threshold: this.props.queryThreshold,
      timeFrame: timeFrame,
      timeZone: timeZone,
      timeInterval: timeInterval,
      isAdhocFilter: true
    }
    this.props.setQueryConfigurations(saveQueryConfig)
  }

  handleApplyMaxWeek = () => {
    const endDate = moment()
    const startDate = moment().subtract(7, 'days')
    const timeInterval = [startDate, endDate]
    this.setState({ timeFrame: 'maxweek', timeInterval }, () => {
      this.saveQueryConfigViewOnChange()
    })
    this.props.updateView('timeFrame', 'maxweek')
    this.props.updateView('timeInterval', timeInterval)
  }

  handleCancelApiRequest = () => {
    // Call the cancel API callback from parent component
    if (this.props.onCancelApiRequest) {
      this.props.onCancelApiRequest()
    }
    this.setState({ isApiLoading: false })
  }

  handleGetData = () => {
    this.flushParentUpdates()
    this.debouncedSyncQueryBuilderToFilters.flush()
    // Close the filters sidebar immediately before setting state
    if (this.props.onCloseFilters) {
      this.props.onCloseFilters()
    }

    const internalFilterKeys = new Set(['jsonCondition', 'sqlCondition', 'queryBuilderQuery'])
    const fallbackFilterCondition = _.pickBy(
      this.state.conditions || {},
      (value, key) => !internalFilterKeys.has(key) && (!_.isEmpty(value) || _.isNumber(value))
    )

    const hasQueryBuilderArtifacts = (conditions) =>
      Boolean(conditions?.sqlCondition && String(conditions.sqlCondition).trim() !== '') ||
      !_.isEmpty(conditions?.jsonCondition?.logic) ||
      !_.isEmpty(conditions?.jsonCondition?.data)

    const getQueryRuleCount = (query = {}) => {
      let count = 0
      const walk = (node) => {
        ;(node?.rules || []).forEach((rule) => {
          if (rule?.rules) {
            walk(rule)
          } else if (rule?.field) {
            count += 1
          }
        })
      }
      walk(query)
      return count
    }

    const viewAdhocQueryConditions =
      this.props.currentView?.adhocQueryConditions || this.props.currentView?.view?.adhocQueryConditions || {}
    const viewQueryBuilderQuery =
      viewAdhocQueryConditions?.queryBuilderQuery && Array.isArray(viewAdhocQueryConditions.queryBuilderQuery.rules)
        ? viewAdhocQueryConditions.queryBuilderQuery
        : null

    const stateRuleCount = getQueryRuleCount(this.state.queryBuilderQuery)
    const viewRuleCount = getQueryRuleCount(viewQueryBuilderQuery)

    // Prefer the richer source to handle quick UI edits where state/view can be briefly out-of-sync.
    let queryBuilderQueryForPayload =
      viewRuleCount > stateRuleCount ? viewQueryBuilderQuery : this.state.queryBuilderQuery
    let queryBuilderConditions = this.buildQueryFilterConditionsWithoutNetworkFlags(queryBuilderQueryForPayload)

    // If current query artifacts are empty, try view-level artifacts first,
    // then rebuild from live filters/markets as final fallback.
    if (!hasQueryBuilderArtifacts(queryBuilderConditions) && hasQueryBuilderArtifacts(viewAdhocQueryConditions)) {
      queryBuilderConditions = {
        jsonCondition: viewAdhocQueryConditions.jsonCondition || { logic: {}, data: {} },
        sqlCondition: viewAdhocQueryConditions.sqlCondition || ''
      }
      if (viewQueryBuilderQuery) {
        queryBuilderQueryForPayload = viewQueryBuilderQuery
      }
    }

    if (!hasQueryBuilderArtifacts(queryBuilderConditions)) {
      queryBuilderQueryForPayload = this.getQueryBuilderQueryFromConditions(fallbackFilterCondition)
      queryBuilderConditions = this.buildQueryFilterConditionsWithoutNetworkFlags(queryBuilderQueryForPayload)
    }

    const effectiveFilterCondition = this.withQuickFilterConditions(queryBuilderConditions, fallbackFilterCondition)
    this.props.updateView(
      'adhocQueryConditions',
      {
        ...queryBuilderConditions,
        queryBuilderQuery: queryBuilderQueryForPayload
      },
      true
    )
    if (!_.isEqual(queryBuilderQueryForPayload, this.state.queryBuilderQuery)) {
      this.setState({ queryBuilderQuery: queryBuilderQueryForPayload })
    }
    this.props.setQueryFilterConditions(effectiveFilterCondition)

    this.setState({ lastQueryRunAt: new Date().toISOString(), isApiLoading: true })
    if (localStorage.getItem('showCPNIDialog')) {
      this.props.checkCPNIDialog(localStorage.getItem('showCPNIDialog'), effectiveFilterCondition)
    } else {
      this.props.checkCPNI(false, effectiveFilterCondition)
      this.props.setGetDataButton(true)
    }
  }

  //Due to removing 4G/5G toggle, this selectes whatever condition (ENB/GNB) has value
  handleFiltersMarketEnbGnbSectorCarrierValue = (valueId) => {
    const savedViewConditions = this.getSavedViewConditions(this.props.currentView) || {}
    const stateConditions = this.state.conditions || {}

    if (valueId === 'mktEnbSectorCarrier') {
      const marketENBCarrierKeys = stateConditions['mktEnbSectorCarrier'] || savedViewConditions['mktEnbSectorCarrier']
      if (marketENBCarrierKeys && marketENBCarrierKeys !== '') {
        return marketENBCarrierKeys
      } else {
        const marketGNBCarrierKeys =
          stateConditions['mktGnbDuSectorCarrier'] || savedViewConditions['mktGnbDuSectorCarrier']
        return marketGNBCarrierKeys || ''
      }
    } else {
      return stateConditions[valueId] || savedViewConditions[valueId] || ''
    }
  }

  getIsQueryBuilderEmptyValue = (value) => {
    if (Array.isArray(value)) return value.length === 0
    if (typeof value === 'string') return value.trim() === ''
    return value === null || value === undefined || value === false
  }

  getIsQueryBuilderDraftRule = (rule = {}) => {
    if (rule?.rules) return false
    if (!rule?.field) return true
    if (this.getQueryBuilderNetworkFlagFields().includes(rule.field)) return false
    if (rule.operator === 'null' || rule.operator === 'notNull') return false
    return this.getIsQueryBuilderEmptyValue(rule.value)
  }

  hasQueryBuilderDraftRules = (query = {}) => {
    let hasDraftRule = false

    const walk = (group) => {
      if (hasDraftRule || !group || !Array.isArray(group.rules)) return

      group.rules.forEach((rule) => {
        if (hasDraftRule) return
        if (rule?.rules) {
          walk(rule)
        } else if (this.getIsQueryBuilderDraftRule(rule)) {
          hasDraftRule = true
        }
      })
    }

    walk(query)
    return hasDraftRule
  }

  getQueryBuilderIgnoredConditionKeys = () => [
    'geoLocationBox',
    'jsonCondition',
    'sqlCondition',
    'queryBuilderQuery',
    'only_Failures',
    'only_FWA',
    'only_sip',
    'no_sip',
    'only_911_calls',
    'only_5G_SA'
  ]

  getQueryBuilderNetworkFlagConfig = () =>
    [
      {
        field: 'only_Failures',
        label: 'Only Failures',
        value: Boolean(this.props.failureRecordReducer),
        setValue: (flag) => {
          this.props.setFailureRecord(flag)
          this.props.updateView('failureRecordReducer', flag)
          this.setState({ failurRecordValue: flag })
        }
      },
      {
        field: 'rootOnlyDevice',
        label: 'Root Only Devices',
        value: Boolean(this.props.rootOnlyDeviceReducer),
        setValue: (flag) => {
          this.props.setRootOnlyDevice(flag)
          this.props.updateView('rootOnlyDevices', flag)
          this.setState({ rootOnlyDeviceChecked: flag })
        }
      },
      {
        field: 'only_FWA',
        label: 'Only FWA',
        value: Boolean(this.props.fwaDataReducer),
        setValue: (flag) => {
          this.props.setFwaValue(flag)
          this.props.updateView('only_FWA', flag)
          this.setState({ fwaChecked: flag })
        }
      },
      {
        field: 'only_sip',
        label: 'Only SIP',
        value: Boolean(this.props.sipValueReducer),
        setValue: (flag) => {
          this.props.setSipValue(flag)
          this.props.updateView('only_sip', flag)
          this.setState({ sipValue: flag })
        }
      },
      {
        field: 'no_sip',
        label: 'No SIP',
        value: Boolean(this.props.noSipValueReducer),
        setValue: (flag) => {
          this.props.setNoSipValue(flag)
          this.props.updateView('no_sip', flag)
          this.setState({ noSipValue: flag })
        }
      },
      {
        field: 'only_911_calls',
        label: 'E911',
        value: Boolean(this.props.only911CallsReducer),
        setValue: (flag) => {
          this.props.setOnly911Calls(flag)
          this.props.updateView('only_911_calls', flag)
          this.setState({ only911Calls: flag })
        }
      },
      {
        field: 'only_5G_SA',
        label: 'Only 5GSA',
        value: Boolean(this.props.only5gSAReducer),
        setValue: (flag) => {
          this.props.set5gSAonlyValue(flag)
          this.props.updateView('only_5G_SA', flag)
          this.setState({ only5gSAReducer: flag })
        },
        hidden: this.props.vendor !== 'ECDS'
      }
    ].filter((item) => !item.hidden)

  getQueryBuilderNetworkFlagFields = () => this.getQueryBuilderNetworkFlagConfig().map((item) => item.field)

  getQueryBuilderNetworkFlagValues = () =>
    this.getQueryBuilderNetworkFlagConfig().reduce((acc, item) => {
      acc[item.field] = item.value
      return acc
    }, {})

  getQueryBuilderNormalizedNetworkFlags = (flags = {}) => {
    const normalized = {
      only_Failures: Boolean(flags.only_Failures),
      rootOnlyDevice: Boolean(flags.rootOnlyDevice),
      only_FWA: Boolean(flags.only_FWA),
      only_sip: Boolean(flags.only_sip),
      no_sip: Boolean(flags.no_sip),
      only_911_calls: Boolean(flags.only_911_calls),
      only_5G_SA: Boolean(flags.only_5G_SA)
    }

    if (normalized.only_sip && normalized.no_sip) {
      normalized.no_sip = false
    }
    if (normalized.only_sip && normalized.only_Failures) {
      normalized.only_Failures = false
    }

    return normalized
  }

  applyQueryBuilderNetworkFlags = (flags = {}) => {
    const normalizedFlags = this.getQueryBuilderNormalizedNetworkFlags(flags)
    const flagConfig = this.getQueryBuilderNetworkFlagConfig()

    flagConfig.forEach((item) => {
      const nextValue = Boolean(normalizedFlags[item.field])
      if (item.value !== nextValue) {
        item.setValue(nextValue)
      }
    })

    const sipErrorMessage =
      normalizedFlags.only_sip && normalizedFlags.no_sip
        ? 'Sip and NoSip both cannot be Selected'
        : normalizedFlags.only_sip && normalizedFlags.only_Failures
          ? 'Sip and Failed Records both cannot be Selected'
          : ''
    if (this.state.sipErrmsg !== sipErrorMessage) {
      this.setState({ sipErrmsg: sipErrorMessage })
    }
  }

  getQueryBuilderBooleanRuleValue = (value) => {
    if (typeof value === 'boolean') return value
    if (Array.isArray(value)) {
      const firstValue = value[0]
      if (typeof firstValue === 'boolean') return firstValue
      if (firstValue === 'true') return true
      if (firstValue === 'false') return false
      return true
    }
    if (typeof value === 'string') {
      const normalized = value.trim().toLowerCase()
      if (normalized === 'true') return true
      if (normalized === 'false') return false
      return normalized !== ''
    }
    // When a field is switched to a network flag in the query builder,
    // the intermediate value can be empty/undefined; treat it as enabled
    // so the rule is preserved instead of disappearing.
    return true
  }

  normalizeQueryBuilderOptionValue = (option) => {
    if (option && typeof option === 'object') {
      return option.value !== undefined ? String(option.value) : String(option.name || option.label || '')
    }
    return option !== null && option !== undefined ? String(option) : ''
  }

  getQueryBuilderOptionValues = (options = []) => {
    if (!Array.isArray(options)) return []
    const seenValues = new Set()
    return options
      .map((option) => {
        const value = this.normalizeQueryBuilderOptionValue(option)
        if (!value || seenValues.has(value)) return null
        seenValues.add(value)
        return {
          name: value,
          label: option?.label !== undefined ? String(option.label) : value
        }
      })
      .filter(Boolean)
  }

  getQueryBuilderAdditionalColumns = () => {
    const apiDefaultColumns = Array.isArray(this.props.queryDefaultColumnsTotal)
      ? this.props.queryDefaultColumnsTotal
      : []
    const apiAdditionalColumns = Array.isArray(this.props.queryAdditionalColumnsTotal)
      ? this.props.queryAdditionalColumnsTotal
      : []
    const allAvailableColumns = Array.isArray(this.props.additionalColumnsOptions)
      ? this.props.additionalColumnsOptions
      : []
    const selectedColumns = Array.isArray(this.props.additionalColumns) ? this.props.additionalColumns : []
    const sourceColumns = [...apiDefaultColumns, ...apiAdditionalColumns, ...allAvailableColumns, ...selectedColumns]
    const ignoredColumns = new Set([
      'Type',
      'type',
      'class',
      'Market_4G',
      'Market_5G',
      'e911',
      'E911',
      'only_911_calls'
    ])

    return Array.from(
      new Set(
        sourceColumns
          .map((column) => (column !== null && column !== undefined ? String(column).trim() : ''))
          .filter((column) => column !== '' && !ignoredColumns.has(column))
      )
    )
  }

  getQueryBuilderFieldCategory = (fieldId) => {
    const normalizedFieldId = this.normalizeRuleFieldName(String(fieldId || ''))
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())
    const additionalColumns = new Set(this.getQueryBuilderAdditionalColumns())
    const coreKPIs = new Set([
      'VoLTE_VoNR_Category',
      'Event_Category',
      'VoLTE_Category',
      '5G_Event_Category',
      'RRCCategory',
      'AllHoCatGood',
      'IcsFails',
      'ProcCategory1',
      'ProcCategory2',
      'ProcCategory3'
    ])
    const marketFields = new Set(['selectedMarkets4G', 'selectedMarkets5G', 'Market_4G', 'Market_5G'])

    if (networkFlagFields.has(normalizedFieldId)) {
      return { group: 'Network Flags', order: 3 }
    }

    if (marketFields.has(normalizedFieldId)) {
      return { group: 'Market Filters', order: 2 }
    }

    if (coreKPIs.has(normalizedFieldId)) {
      return { group: 'Core KPIs', order: 0 }
    }

    if (additionalColumns.has(normalizedFieldId)) {
      return { group: 'Additional Columns', order: 4 }
    }

    return { group: 'System Fields', order: 1 }
  }

  normalizeRuleFieldName = (fieldName) => {
    if (fieldName === 'Market_4G') return 'selectedMarkets4G'
    if (fieldName === 'Market_5G') return 'selectedMarkets5G'
    if (fieldName === 'e911' || fieldName === 'E911') return 'only_911_calls'
    return fieldName
  }

  getQueryBuilderFields = () => {
    const filterGroups = Array.isArray(this.state.filterConfig) ? this.state.filterConfig : []
    const ignoredFieldIds = new Set(['cell_name', 'Market_4G', 'Market_5G'])
    const ignoredAdditionalColumnIds = new Set(['Market_4G', 'Market_5G', 'e911', 'E911', 'only_911_calls'])
    const fieldMap = new Map()

    ;['mktEnbSectorCarrier', 'mktGnbDuSectorCarrier'].forEach((fieldId) => {
      const category = this.getQueryBuilderFieldCategory(fieldId)
      fieldMap.set(fieldId, {
        name: fieldId,
        label:
          fieldId === 'mktEnbSectorCarrier'
            ? 'Market_4G.eNB.Sector_4G.Carrier_4G'
            : 'Market_5G.gNB.DU.Sector_5G.Carrier_5G',
        category,
        valueEditorType: 'text',
        placeholder: 'Enter value'
      })
    })

    // Add fields from basic/advanced filter config
    filterGroups.forEach((group) => {
      ;(group.fields || []).forEach((field) => {
        if (!field?.id || ignoredFieldIds.has(field.id) || field.type === 'search') return

        const canonicalFieldId = this.normalizeRuleFieldName(field.id)

        const options = this.getQueryBuilderOptionValues(field.options)
        const hasOptions = options.length > 0
        const category = this.getQueryBuilderFieldCategory(canonicalFieldId)
        fieldMap.set(canonicalFieldId, {
          name: canonicalFieldId,
          label: field.label || canonicalFieldId,
          category,
          valueEditorType: field.type === 'multiselect' ? 'multiselect' : hasOptions ? 'select' : 'text',
          values: hasOptions ? options : undefined,
          placeholder: ['IMSI', 'IMEI', 'Subscriber_MSISDN'].includes(canonicalFieldId)
            ? 'Comma separated, max 10'
            : field.placeholder || 'Enter value'
        })
      })
    })

    // Add fields from additional columns list (like QueryBuilder.tsx)
    const additionalColumnsArray = Array.isArray(this.props.additionalColumns) ? this.props.additionalColumns : []
    if (additionalColumnsArray.length > 0) {
      // Use getQueryBuilderConfig to build field configs for all selected columns
      const columnConfigs = getQueryBuilderConfig(additionalColumnsArray)
      Object.entries(columnConfigs).forEach(([columnName, columnConfig]) => {
        if (ignoredAdditionalColumnIds.has(columnName)) {
          return
        }
        const canonicalColumnName = this.normalizeRuleFieldName(columnName)
        // Only add if not already in fieldMap from filter config
        if (!fieldMap.has(canonicalColumnName)) {
          const category = this.getQueryBuilderFieldCategory(canonicalColumnName)
          fieldMap.set(canonicalColumnName, {
            name: canonicalColumnName,
            label: columnConfig.label || canonicalColumnName,
            category,
            valueEditorType: columnConfig.listValues ? 'select' : 'text',
            values: columnConfig.listValues ? this.getQueryBuilderOptionValues(columnConfig.listValues) : undefined,
            placeholder: ['IMSI', 'IMEI', 'Subscriber_MSISDN'].includes(canonicalColumnName)
              ? 'Comma separated, max 10'
              : 'Enter value'
          })
        }
      })
    }

    // Add network flag fields
    this.getQueryBuilderNetworkFlagConfig().forEach((flagField) => {
      // Skip if already in map from columns
      if (!fieldMap.has(flagField.field)) {
        const category = this.getQueryBuilderFieldCategory(flagField.field)
        fieldMap.set(flagField.field, {
          name: flagField.field,
          label: flagField.label,
          category,
          valueEditorType: 'select',
          values: [
            { name: 'true', label: 'True' },
            { name: 'false', label: 'False' }
          ]
        })
      }
    })

    // Add market options
    if (this.state.marketOptions4G.length > 0) {
      const category = this.getQueryBuilderFieldCategory('Market_4G')
      fieldMap.set('selectedMarkets4G', {
        name: 'selectedMarkets4G',
        label: 'Market_4G',
        category,
        valueEditorType: 'multiselect',
        values: this.getQueryBuilderOptionValues(this.state.marketOptions4G)
      })
    }

    if (this.state.marketOptions5G.length > 0) {
      const category = this.getQueryBuilderFieldCategory('Market_5G')
      fieldMap.set('selectedMarkets5G', {
        name: 'selectedMarkets5G',
        label: 'Market_5G',
        category,
        valueEditorType: 'multiselect',
        values: this.getQueryBuilderOptionValues(this.state.marketOptions5G)
      })
    }

    this.getQueryBuilderAdditionalColumns().forEach((columnName) => {
      const canonicalColumnName = this.normalizeRuleFieldName(columnName)
      if (fieldMap.has(canonicalColumnName)) return

      fieldMap.set(canonicalColumnName, {
        name: canonicalColumnName,
        label: canonicalColumnName,
        valueEditorType: 'text',
        placeholder: ['IMSI', 'IMEI', 'Subscriber_MSISDN'].includes(canonicalColumnName)
          ? 'Comma separated, max 10'
          : 'Enter value'
      })
    })

    const fields = Array.from(fieldMap.values())
    const dedupedByLabel = new Map()

    fields.forEach((field) => {
      const labelKey = String(field.label || field.name || '')
        .trim()
        .toLowerCase()
      if (!labelKey) return

      if (!dedupedByLabel.has(labelKey)) {
        dedupedByLabel.set(labelKey, field)
        return
      }

      const existingField = dedupedByLabel.get(labelKey)
      const existingOrder = existingField?.category?.order ?? Number.MAX_SAFE_INTEGER
      const nextOrder = field?.category?.order ?? Number.MAX_SAFE_INTEGER

      // Keep the field from the higher-priority category when labels collide.
      if (nextOrder < existingOrder) {
        dedupedByLabel.set(labelKey, field)
      }
    })

    return Array.from(dedupedByLabel.values()).sort((a, b) => a.label.localeCompare(b.label))
  }

  getCorKPIFieldIds = () => {
    const filterGroups = Array.isArray(this.state.filterConfig) ? this.state.filterConfig : []
    const coreKPIIds = new Set()

    // Extract field IDs from all filter config groups
    filterGroups.forEach((group) => {
      ;(group.fields || []).forEach((field) => {
        if (field?.id && field.type !== 'search') {
          coreKPIIds.add(this.normalizeRuleFieldName(field.id))
        }
      })
    })

    // Add network flag fields
    this.getQueryBuilderNetworkFlagConfig().forEach((flagField) => {
      if (flagField.field) {
        coreKPIIds.add(flagField.field)
      }
    })

    coreKPIIds.add('selectedMarkets4G')
    coreKPIIds.add('selectedMarkets5G')
    coreKPIIds.add('only_911_calls')

    return coreKPIIds
  }

  getQueryBuilderGroupedFields = () => {
    const fields = this.getQueryBuilderFields()
    const coreKPIIds = this.getCorKPIFieldIds()

    const coreFields = []
    const additionalFields = []

    fields.forEach((field) => {
      if (coreKPIIds.has(field.name)) {
        coreFields.push(field)
      } else {
        additionalFields.push(field)
      }
    })

    // Sort core fields and additional fields by label
    const sortByLabel = (a, b) => (a.label || a.name).localeCompare(b.label || b.name)
    coreFields.sort(sortByLabel)
    additionalFields.sort(sortByLabel)

    return [
      ...(coreFields.length > 0 ? [{ label: 'Core KPIs', options: coreFields }] : []),
      ...(additionalFields.length > 0 ? [{ label: 'Additional Columns', options: additionalFields }] : [])
    ]
  }

  getQueryBuilderFieldNames = () => this.getQueryBuilderFields().map((field) => field.name)

  syncAdditionalColumnsFromQueryBuilder = (queryBuilderQuery = {}) => {
    const selectedColumns = Array.isArray(this.props.additionalColumns) ? this.props.additionalColumns : []
    const availableAdditionalColumns = new Set(this.getQueryBuilderAdditionalColumns())
    const coreKPIIds = this.getCorKPIFieldIds()
    const selectedColumnsSet = new Set(selectedColumns)
    const missingColumns = this.collectQueryBuilderRules(queryBuilderQuery)
      .filter((rule) => !this.getIsQueryBuilderDraftRule(rule))
      .map((rule) => this.normalizeRuleFieldName(rule.field))
      .filter(
        (fieldName) =>
          availableAdditionalColumns.has(fieldName) && !coreKPIIds.has(fieldName) && !selectedColumnsSet.has(fieldName)
      )

    if (missingColumns.length === 0) return selectedColumns

    const nextColumns = [...selectedColumns, ...Array.from(new Set(missingColumns))]
    this.props.onAdditionalColumnsChange?.(nextColumns)
    return nextColumns
  }

  parseCommaSeparatedValues = (value, maxCount = 10) => {
    if (!value || typeof value !== 'string') {
      return []
    }
    return value
      .split(',')
      .map((v) => v.trim())
      .filter((v) => v.length > 0)
      .slice(0, maxCount)
  }

  getCpniFields = () => ['IMSI', 'IMEI', 'Subscriber_MSISDN']

  isCpniField = (field) => this.getCpniFields().includes(field)

  getCpniConditionValues = (value) => {
    if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean)
    return this.parseCommaSeparatedValues(value === null || value === undefined ? '' : String(value), 10)
  }

  getCpniRuleValues = (query, field) =>
    _.uniq(
      this.collectQueryBuilderRules(query)
        .filter((rule) => rule.field === field && !this.getIsQueryBuilderDraftRule(rule))
        .flatMap((rule) => this.getCpniConditionValues(rule.value))
    )

  // Multi-value CPNI filters are stored in the builder as one rule per value, so they must be synced as a set.
  shouldSyncCpniFieldAsGroup = (query, field, value) =>
    this.isCpniField(field) &&
    (this.getCpniConditionValues(value).length > 1 ||
      this.collectQueryBuilderRules(query).filter((rule) => rule.field === field).length > 1)

  hasSameCpniValues = (query, field, value) =>
    _.isEqual(_.sortBy(this.getCpniRuleValues(query, field)), _.sortBy(_.uniq(this.getCpniConditionValues(value))))

  buildCpniQueryBuilderRule = (field, value) => {
    const rules = _.uniq(this.getCpniConditionValues(value)).map((item) => ({ field, operator: '=', value: item }))
    if (rules.length === 0) return null
    return rules.length === 1 ? rules[0] : { combinator: 'or', rules }
  }

  replaceCpniFieldRules = (query, field, value) => {
    if (this.hasSameCpniValues(query, field, value)) return query

    const newRules = _.uniq(this.getCpniConditionValues(value)).map((item) => ({ field, operator: '=', value: item }))
    const newRuleOrGroup = newRules.length === 1 ? newRules[0] : { combinator: 'or', rules: newRules }
    const isFieldRule = (rule) => !rule?.rules && rule?.field === field && !this.getIsQueryBuilderDraftRule(rule)
    let placed = false

    const walk = (node, isRoot) => {
      if (!node || !Array.isArray(node.rules)) return node
      // A sub-group holding only this field's values is the user's own group: keep its combinator/NOT.
      if (!isRoot && node.rules.length > 0 && node.rules.every(isFieldRule)) {
        if (placed || newRules.length === 0) return null
        placed = true
        return { ...node, rules: newRules }
      }
      const rules = []
      node.rules.forEach((rule) => {
        if (rule?.rules) {
          const nested = walk(rule, false)
          if (nested && (nested.rules.length > 0 || rule.rules.length === 0)) rules.push(nested)
          return
        }
        if (isFieldRule(rule)) {
          if (!placed && newRules.length > 0) {
            placed = true
            rules.push(newRuleOrGroup)
          }
          return
        }
        rules.push(rule)
      })
      return { ...node, rules }
    }

    const nextQuery = walk(query || { combinator: 'and', rules: [] }, true)
    if (!placed && newRules.length > 0) {
      nextQuery.rules = [...(nextQuery.rules || []), newRuleOrGroup]
    }
    return nextQuery
  }

  autoPopulateQueryBuilderWithOR = (fieldId, values = []) => {
    const normalizedValues = Array.isArray(values)
      ? values.filter((v) => v && String(v).trim().length > 0).slice(0, 10)
      : []

    if (normalizedValues.length === 0) {
      return
    }

    const currentQuery = this.state.queryBuilderQuery || { combinator: 'and', rules: [] }
    const nextQuery = this.replaceCpniFieldRules(currentQuery, fieldId, normalizedValues)
    if (nextQuery === currentQuery) return

    this.persistQueryBuilderViewState(nextQuery)
  }

  getQueryBuilderOperators = (fieldName) => {
    const normalizedFieldName = this.normalizeRuleFieldName(fieldName)
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())

    if (networkFlagFields.has(normalizedFieldName)) {
      return [{ name: '=', label: 'equal' }]
    }

    const fieldConfig = this.getQueryBuilderFields().find((field) => field.name === normalizedFieldName)
    if (fieldConfig?.valueEditorType === 'multiselect') {
      return [
        { name: 'in', label: 'in' },
        { name: 'notIn', label: 'not_in' }
      ]
    }

    return [
      { name: '=', label: 'equal' },
      { name: '!=', label: 'not_equal' },
      { name: '<', label: 'less' },
      { name: '<=', label: 'less_or_equal' },
      { name: '>', label: 'greater' },
      { name: '>=', label: 'greater_or_equal' },
      { name: 'between', label: 'between' },
      { name: 'notBetween', label: 'not_between' },
      { name: 'null', label: 'is_empty' },
      { name: 'notNull', label: 'is_not_empty' },
      { name: 'contains', label: 'contains' },
      { name: 'doesNotContain', label: 'not contains' }
    ]
  }

  getQueryBuilderValueAsArray = (value) => {
    if (Array.isArray(value)) return this.normalizeMarketList(value)
    if (typeof value === 'string') {
      return this.normalizeMarketList(value.split(',').map((entry) => entry.trim()))
    }
    return value !== null && value !== undefined ? [String(value)] : []
  }

  getQueryBuilderValueForCondition = (value) => {
    if (Array.isArray(value)) return value
    return value !== null && value !== undefined ? String(value) : ''
  }

  getCarrierKeyWithoutSelectedMarketPatterns = (carrierKeyText, selectedMarkets4G = [], selectedMarkets5G = []) => {
    const marketPatternSet = new Set([
      ...this.normalizeMarketList(selectedMarkets4G).map((market) => `${market}.*.*.*`),
      ...this.normalizeMarketList(selectedMarkets5G).map((market) => `${market}.*.*.*.*`)
    ])

    if (marketPatternSet.size === 0) return carrierKeyText

    return String(carrierKeyText || '')
      .split(',')
      .map((token) => token.trim())
      .filter((token) => token !== '' && !marketPatternSet.has(token))
      .join(', ')
  }

  getIsJsonLogicVariable = (value) => {
    return value && typeof value === 'object' && !Array.isArray(value) && typeof value.var === 'string'
  }

  getQueryBuilderRuleFromJsonLogicNode = (node) => {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return null

    const comparisonOperatorMap = {
      '==': '=',
      '!=': '!=',
      '<': '<',
      '<=': '<=',
      '>': '>',
      '>=': '>='
    }

    for (const [jsonLogicOperator, queryBuilderOperator] of Object.entries(comparisonOperatorMap)) {
      if (!Object.prototype.hasOwnProperty.call(node, jsonLogicOperator)) continue
      const operands = node[jsonLogicOperator]
      if (!Array.isArray(operands) || operands.length < 2) return null

      const [leftOperand, rightOperand] = operands
      const leftIsVariable = this.getIsJsonLogicVariable(leftOperand)
      const rightIsVariable = this.getIsJsonLogicVariable(rightOperand)

      if (!leftIsVariable && !rightIsVariable) return null

      const field = leftIsVariable ? leftOperand.var : rightOperand.var
      const value = leftIsVariable ? rightOperand : leftOperand

      if (value === null) {
        return {
          field,
          operator: queryBuilderOperator === '=' ? 'null' : 'notNull',
          value: ''
        }
      }

      return {
        field,
        operator: queryBuilderOperator,
        value: value !== null && value !== undefined ? String(value) : ''
      }
    }

    if (Object.prototype.hasOwnProperty.call(node, 'in')) {
      const operands = node.in
      if (!Array.isArray(operands) || operands.length < 2) return null
      const [leftOperand, rightOperand] = operands
      if (this.getIsJsonLogicVariable(rightOperand) && !this.getIsJsonLogicVariable(leftOperand)) {
        return {
          field: rightOperand.var,
          operator: 'contains',
          value: leftOperand !== null && leftOperand !== undefined ? String(leftOperand) : ''
        }
      }
    }

    return null
  }

  getQueryBuilderQueryFromJsonLogicNode = (node) => {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return null

    if (Array.isArray(node.and) || Array.isArray(node.or)) {
      const combinator = Array.isArray(node.or) ? 'or' : 'and'
      const childNodes = Array.isArray(node.or) ? node.or : node.and
      const rules = childNodes
        .map((child) => this.getQueryBuilderQueryFromJsonLogicNode(child))
        .filter((child) => child && ((Array.isArray(child.rules) && child.rules.length > 0) || child.field))

      if (rules.length === 0) return null

      return { combinator, rules }
    }

    if (Array.isArray(node['!']) && node['!'].length > 0) {
      const nested = this.getQueryBuilderQueryFromJsonLogicNode(node['!'][0])
      if (!nested) return null
      if (nested.rules) {
        return { ...nested, not: !Boolean(nested.not) }
      }
      return {
        combinator: 'and',
        not: true,
        rules: [nested]
      }
    }

    return this.getQueryBuilderRuleFromJsonLogicNode(node)
  }

  getQueryBuilderQueryFromView = (view = {}, fallbackConditions = {}) => {
    const normalizedView = this.getSavedViewData(view)
    const adhocQueryConditions = normalizedView?.adhocQueryConditions || {}
    const persistedQueryBuilder = adhocQueryConditions?.queryBuilderQuery
    const savedFallbackConditions = normalizedView?.conditions || fallbackConditions || {}
    const fallbackConditionsQuery = this.getQueryBuilderQueryFromConditions(savedFallbackConditions)

    if (persistedQueryBuilder && Array.isArray(persistedQueryBuilder.rules)) {
      const normalizedPersistedQueryBuilder = this.normalizeLegacyNotCombinator(persistedQueryBuilder)
      const defaultedPersistedQueryBuilder = this.applyQueryBuilderRuleDefaults(normalizedPersistedQueryBuilder)
      const fixedPersistedQueryBuilder = this.fixNetworkFlagRuleValues(defaultedPersistedQueryBuilder)
      const sanitizedPersistedQueryBuilder = this.sanitizeQueryBuilderQuery(fixedPersistedQueryBuilder)
      // Saved conditions can hold stale values for rules removed in the builder; only merge into an empty query.
      if (sanitizedPersistedQueryBuilder.rules.length > 0) return sanitizedPersistedQueryBuilder
      return this.mergeNewConditionsIntoQueryBuilder({}, savedFallbackConditions, sanitizedPersistedQueryBuilder)
    }

    const legacyJsonLogic = adhocQueryConditions?.jsonCondition?.logic
    if (legacyJsonLogic) {
      const parsedLegacyQuery = this.getQueryBuilderQueryFromJsonLogicNode(legacyJsonLogic)
      if (parsedLegacyQuery) {
        const normalizedLegacyQuery = parsedLegacyQuery.rules
          ? parsedLegacyQuery
          : { combinator: 'and', rules: [parsedLegacyQuery] }
        const defaultedLegacyQuery = this.applyQueryBuilderRuleDefaults(
          this.normalizeLegacyNotCombinator(normalizedLegacyQuery)
        )
        const fixedLegacyQuery = this.fixNetworkFlagRuleValues(defaultedLegacyQuery)
        const sanitizedLegacyQuery = this.sanitizeQueryBuilderQuery(fixedLegacyQuery)
        if (Array.isArray(sanitizedLegacyQuery.rules)) {
          // The saved logic is authoritative for CPNI values; saved conditions may only hold one of them.
          const cpniFieldsInLogic = this.getCpniFields().filter(
            (field) => this.getCpniRuleValues(sanitizedLegacyQuery, field).length > 0
          )
          return this.mergeNewConditionsIntoQueryBuilder(
            {},
            _.omit(savedFallbackConditions, cpniFieldsInLogic),
            sanitizedLegacyQuery
          )
        }
      }
    }

    return fallbackConditionsQuery
  }

  getQueryBuilderQueryFromConditions = (conditions = {}) => {
    const ignoredKeys = new Set(this.getQueryBuilderIgnoredConditionKeys())
    const fieldNames = new Set(this.getQueryBuilderFieldNames())
    const alwaysAllowedFieldNames = new Set(['mktEnbSectorCarrier', 'mktGnbDuSectorCarrier'])
    const rules = []

    const selectedMarkets4G = this.normalizeMarketList(this.state.selectedMarkets4G)
    const selectedMarkets5G = this.normalizeMarketList(this.state.selectedMarkets5G)
    const conditionsForBuilder = { ...(conditions || {}) }
    if (conditionsForBuilder.mktEnbSectorCarrier) {
      const manualCarrierKeyText = this.getCarrierKeyWithoutSelectedMarketPatterns(
        conditionsForBuilder.mktEnbSectorCarrier,
        selectedMarkets4G,
        selectedMarkets5G
      )
      if (manualCarrierKeyText) {
        conditionsForBuilder.mktEnbSectorCarrier = manualCarrierKeyText
      } else {
        delete conditionsForBuilder.mktEnbSectorCarrier
      }
    }

    Object.entries(conditionsForBuilder || {}).forEach(([field, value]) => {
      if (ignoredKeys.has(field) || this.getIsQueryBuilderEmptyValue(value)) return
      if (fieldNames.size > 0 && !fieldNames.has(field) && !alwaysAllowedFieldNames.has(field)) return
      if (this.isCpniField(field) && this.getCpniConditionValues(value).length > 1) {
        rules.push(this.buildCpniQueryBuilderRule(field, value))
        return
      }
      rules.push({
        field,
        operator: Array.isArray(value) ? 'in' : '=',
        value: this.getQueryBuilderValueForCondition(value)
      })
    })

    if (selectedMarkets4G.length > 0) {
      rules.push({ field: 'selectedMarkets4G', operator: 'in', value: selectedMarkets4G })
    }

    if (selectedMarkets5G.length > 0) {
      rules.push({ field: 'selectedMarkets5G', operator: 'in', value: selectedMarkets5G })
    }

    const networkFlags = this.getQueryBuilderNetworkFlagValues()
    Object.entries(networkFlags).forEach(([field, value]) => {
      if (value) {
        rules.push({ field, operator: '=', value: 'true' })
      }
    })

    return { combinator: 'and', rules }
  }

  fixNetworkFlagRuleValues = (query = {}) => {
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())

    const walk = (group) => {
      if (!group?.rules) return group

      const fixedRules = group.rules.map((rule) => {
        if (rule.rules) {
          // Recurse for nested groups
          return walk(rule)
        } else if (rule.field && networkFlagFields.has(rule.field)) {
          // Only fix network flag rules with invalid values
          const value = String(rule.value || 'true')
            .toLowerCase()
            .trim()
          if (value !== 'true' && value !== 'false') {
            return { ...rule, value: 'true' }
          }
          return rule
        }
        return rule
      })

      return { ...group, rules: fixedRules }
    }

    return walk(query)
  }

  sanitizeQueryBuilderQuery = (query = {}) => {
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())

    const walk = (group) => {
      if (!group?.rules) return group

      const sanitizedRules = group.rules.map((rule) => {
        if (rule.rules) {
          // Recurse for rule groups - create new object with sanitized inner rules
          return walk(rule)
        } else if (rule.field && networkFlagFields.has(rule.field)) {
          // For network flag rules, ensure value is 'true' or 'false' (string)
          const value = String(rule.value || 'true')
            .toLowerCase()
            .trim()
          if (value !== 'true' && value !== 'false') {
            return { ...rule, value: 'true' }
          }
          return rule
        }
        return rule
      })

      return { ...group, rules: sanitizedRules }
    }

    return walk(query)
  }

  stripQueryBuilderNetworkFlagRules = (query = {}) => {
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())

    const walk = (group) => {
      if (!group || !Array.isArray(group.rules)) return group

      const rules = group.rules
        .map((rule) => {
          if (rule?.rules) return walk(rule)
          if (!rule?.field || networkFlagFields.has(rule.field)) return null
          return rule
        })
        .filter(Boolean)

      if (rules.length === 0) return null

      return { ...group, rules }
    }

    return walk(query)
  }

  getQueryBuilderQueryForPayload = (fallbackConditions = {}) => {
    const builderQuery = this.state.queryBuilderQuery || { combinator: 'and', rules: [] }
    const hasBuilderRules = this.collectQueryBuilderRules(builderQuery).length > 0
    // Only rebuild from Quick Filters when the builder was never populated; if the user cleared it, those values are stale.
    if (hasBuilderRules || this.queryBuilderClearedFields.size > 0) return builderQuery
    return this.getQueryBuilderQueryFromConditions(fallbackConditions)
  }

  // With the Query Builder panel hidden, getData drops json/sql and filters on the plain Quick Filter fields.
  withQuickFilterConditions = (queryBuilderConditions = {}, quickFilterConditions = {}) => {
    const geoPayload = {}
    const isGeoBoxActive = Boolean(
      typeof quickFilterConditions?.geoLocationBox === 'boolean'
        ? quickFilterConditions.geoLocationBox
        : this.state.geoLocationBox
    )
    const geoLocationVal =
      quickFilterConditions?.geoLocation || this.state.conditions?.geoLocation || this.props.geoLocationValue

    if (isGeoBoxActive) {
      geoPayload.geoLocationBox = true
      if (geoLocationVal && String(geoLocationVal).trim() !== '') {
        geoPayload.geoLocation = Array.isArray(geoLocationVal) ? geoLocationVal.join(', ') : geoLocationVal
      }
    }

    if (typeof this.state.fwa_violator === 'boolean' && this.state.fwa_violator) {
      geoPayload.fwa_violator = true
    }

    if (this.state.showQueryBuilder) {
      return { ...queryBuilderConditions, ...geoPayload }
    }

    const ignoredKeys = new Set(this.getQueryBuilderIgnoredConditionKeys())
    const plainConditions = _.pickBy(
      quickFilterConditions || {},
      (value, key) =>
        !ignoredKeys.has(key) &&
        key !== 'geoLocation' &&
        key !== 'fwa_violator' &&
        !this.getIsQueryBuilderEmptyValue(value)
    )
    return { ...plainConditions, ...queryBuilderConditions, ...geoPayload }
  }

  getQueryBuilderPayloadConditions = (fallbackConditions = {}) =>
    this.buildQueryFilterConditionsWithoutNetworkFlags(this.getQueryBuilderQueryForPayload(fallbackConditions))

  buildQueryFilterConditionsWithoutNetworkFlags = (queryBuilderQuery) => {
    const sanitizedQuery = this.stripQueryBuilderNetworkFlagRules(queryBuilderQuery)
    return this.buildQueryFilterConditionsFromQueryBuilder(sanitizedQuery || { combinator: 'and', rules: [] })
  }

  normalizeLegacyNotCombinator = (query = {}) => {
    const walk = (group) => {
      if (!group || !Array.isArray(group.rules)) return group

      const normalizedCombinator = String(group.combinator || 'and').toLowerCase()
      const { not: legacyNot, ...groupWithoutNot } = group
      // NOT is represented only by the combinator so the dropdown keeps showing it; old views stored and + not:true.
      const isNot = normalizedCombinator === 'not' || (normalizedCombinator !== 'or' && legacyNot === true)
      const normalizedGroup = {
        ...groupWithoutNot,
        combinator: isNot ? 'not' : normalizedCombinator === 'or' ? 'or' : 'and'
      }

      // Legacy NOT(OR) has no dropdown equivalent, so keep its flag.
      if (normalizedCombinator === 'or' && legacyNot === true) {
        normalizedGroup.not = true
      }

      normalizedGroup.rules = group.rules.map((rule) => {
        if (rule?.rules) return walk(rule)
        return rule
      })

      return normalizedGroup
    }

    return walk(query)
  }

  collectQueryBuilderRules = (query = {}) => {
    const rules = []
    const walk = (group) => {
      ;(group?.rules || []).forEach((rule) => {
        if (rule.rules) {
          walk(rule)
        } else if (rule.field) {
          rules.push(rule)
        }
      })
    }
    walk(query)
    return rules
  }

  hasPendingMarketSelectionRule = (query = {}) => {
    const marketFields = new Set(['selectedMarkets4G', 'selectedMarkets5G'])

    return this.collectQueryBuilderRules(query).some((rule) => {
      if (!rule || !marketFields.has(rule.field)) return false

      if (Array.isArray(rule.value)) {
        return rule.value.length === 0 || rule.value.every((item) => this.getIsQueryBuilderEmptyValue(item))
      }

      return this.getIsQueryBuilderEmptyValue(rule.value)
    })
  }

  getQueryBuilderValidationState = (conditions) => {
    const carrier4GValue = conditions.mktEnbSectorCarrier || ''
    const carrier5GValue = conditions.mktGnbDuSectorCarrier || ''
    const nextState = {
      valid4GField: true,
      valid5GField: true,
      ismarketFieldValid: false,
      validationMsg: '',
      validationMsg5G: ''
    }

    if (carrier4GValue) {
      const isPatternValid = this.validatePatternOnChange(carrier4GValue, validateMarketField4G, 'mktEnbSectorCarrier')
      const isLimitValid = this.validateCarrierEntryLimit(carrier4GValue, 'mktEnbSectorCarrier')
      nextState.valid4GField = isPatternValid && isLimitValid
      nextState.ismarketFieldValid = isPatternValid && isLimitValid
      nextState.validationMsg =
        isPatternValid && isLimitValid
          ? ''
          : isPatternValid && !isLimitValid
            ? 'Maximum 8 entries allowed for auto refresh option'
            : 'Pattern is wrong, please retry eg) 300.50.*.* or *.*.*.*'
    }

    if (carrier5GValue) {
      const isPatternValid = this.validatePatternOnChange(
        carrier5GValue,
        validateMarketField5G,
        'mktGnbDuSectorCarrier'
      )
      const isLimitValid = this.validateCarrierEntryLimit(carrier5GValue, 'mktGnbDuSectorCarrier')
      nextState.valid5GField = isPatternValid && isLimitValid
      nextState.ismarketFieldValid = isPatternValid && isLimitValid
      nextState.validationMsg5G =
        isPatternValid && isLimitValid
          ? ''
          : isPatternValid && !isLimitValid
            ? 'Maximum 8 entries allowed for auto refresh option'
            : 'Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.*'
    }

    return nextState
  }

  getQueryBuilderDisableState = (conditions) => {
    const has4GWildcardParts = ['Market_4G', 'Sector_4G', 'Carrier_4G', 'eNB'].some(
      (key) => conditions?.[key] !== undefined && conditions[key] !== ''
    )
    const has5GWildcardParts = ['Market_5G', 'Sector_5G', 'Carrier_5G', 'gNB', 'DU'].some(
      (key) => conditions?.[key] !== undefined && conditions[key] !== ''
    )
    const hasCarrierKey =
      (conditions?.mktEnbSectorCarrier && conditions.mktEnbSectorCarrier !== '') ||
      (conditions?.mktGnbDuSectorCarrier && conditions.mktGnbDuSectorCarrier !== '')

    return {
      disablecarrierkeyfields: has4GWildcardParts || has5GWildcardParts,
      disableWildCardfields: Boolean(hasCarrierKey)
    }
  }

  mergeMarketPatternsForQueryBuilder = (
    conditions,
    selectedMarkets4G,
    selectedMarkets5G,
    previousSelectedMarkets4G = [],
    previousSelectedMarkets5G = []
  ) => {
    const nextConditions = { ...conditions }
    const knownMarketPatterns = this.getMarketPatternSet(
      [...previousSelectedMarkets4G, ...selectedMarkets4G],
      [...previousSelectedMarkets5G, ...selectedMarkets5G]
    )
    const manualCarrierTokens = [nextConditions.mktEnbSectorCarrier, nextConditions.mktGnbDuSectorCarrier]
      .flatMap((carrierText) => this.splitCarrierKeyTokens(this.sanitizeCarrierKeyText(carrierText || '')))
      .filter((token) => !knownMarketPatterns.has(token))
    const selectedMarketPatterns = Array.from(this.getMarketPatternSet(selectedMarkets4G, selectedMarkets5G))

    nextConditions.mktEnbSectorCarrier = Array.from(new Set([...manualCarrierTokens, ...selectedMarketPatterns])).join(
      ', '
    )
    nextConditions.mktGnbDuSectorCarrier = ''

    return nextConditions
  }

  // Strip bookkeeping fields (like the `id`s react-querybuilder assigns to rules/groups) so we can
  // tell whether an `onQueryChange` call represents a real rule edit or just internal normalization.
  stripQueryBuilderBookkeepingIds = (node) => {
    if (!node || typeof node !== 'object') return node
    const { id, ...rest } = node
    if (Array.isArray(rest.rules)) {
      rest.rules = rest.rules.map((rule) => this.stripQueryBuilderBookkeepingIds(rule))
    }
    return rest
  }

  onQueryBuilderChange = (queryBuilderQuery) => {
    // react-querybuilder calls onQueryChange on its own (e.g. to assign rule/group `id`s) whenever
    // the `query` prop changes, including right after we hydrate `state.queryBuilderQuery` from a
    // saved view. If we treat every one of those calls as a real edit, this rebuild deletes any
    // saved-view field (like Event_Category) that doesn't already have a matching rule and never
    // adds it back, so it silently disappears from both the Query Builder UI and the query payload.
    // When the only difference is bookkeeping ids, just accept the new query object as-is and skip
    // the destructive conditions rebuild below.
    if (
      _.isEqual(
        this.stripQueryBuilderBookkeepingIds(queryBuilderQuery),
        this.stripQueryBuilderBookkeepingIds(this.state.queryBuilderQuery)
      )
    ) {
      this.setState({ queryBuilderQuery })
      return
    }

    // Update the builder's own controlled query immediately so typing/dragging stays responsive,
    // then debounce the expensive Quick Filters/payload sync below (see syncQueryBuilderToFilters).
    this.setState({ queryBuilderQuery })
    this.debouncedSyncQueryBuilderToFilters(queryBuilderQuery)
  }

  syncQueryBuilderToFilters = (queryBuilderQuery) => {
    this.flushParentUpdates()
    this.isApplyingQueryBuilderChange = true
    // Include the query's own rule fields so rules still apply before their field options have loaded.
    const queryRuleFields = this.collectQueryBuilderRules(queryBuilderQuery)
      .map((rule) => this.normalizeRuleFieldName(rule.field))
      .filter((field) => field && field !== '~')
    const fieldNames = new Set([
      ...this.getQueryBuilderFieldNames(),
      'selectedMarkets4G',
      'selectedMarkets5G',
      ...queryRuleFields
    ])
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())
    const previousConditions = _.omit(this.state.conditions || {}, [
      'jsonCondition',
      'sqlCondition',
      'queryBuilderQuery'
    ])
    const nextConditions = { ...previousConditions }
    const selectedMarkets4G = []
    const selectedMarkets5G = []
    const cpniValuesByField = {}
    const nextNetworkFlags = this.getQueryBuilderNetworkFlagValues()

    Object.keys(nextNetworkFlags).forEach((field) => {
      nextNetworkFlags[field] = false
    })

    fieldNames.forEach((fieldName) => {
      if (
        fieldName !== 'selectedMarkets4G' &&
        fieldName !== 'selectedMarkets5G' &&
        fieldName !== 'fwa_violator' &&
        !networkFlagFields.has(fieldName)
      ) {
        delete nextConditions[fieldName]
      }
    })

    const normalizedQuery = this.normalizeLegacyNotCombinator(queryBuilderQuery)
    const queryWithDefaultValues = this.applyQueryBuilderRuleDefaults(normalizedQuery)
    // Check if any rules have invalid values for their field type and fix them
    const fixedQuery = this.fixNetworkFlagRuleValues(queryWithDefaultValues)
    const queryFilterConditions = this.buildQueryFilterConditionsWithoutNetworkFlags(fixedQuery)
    const queryBuilderViewState = {
      ...queryFilterConditions,
      queryBuilderQuery: fixedQuery
    }
    this.syncAdditionalColumnsFromQueryBuilder(fixedQuery)

    this.collectQueryBuilderRules(fixedQuery).forEach((rule) => {
      if (!fieldNames.has(rule.field)) return

      if (networkFlagFields.has(rule.field)) {
        nextNetworkFlags[rule.field] = this.getQueryBuilderBooleanRuleValue(rule.value)
        return
      }

      if (this.getIsQueryBuilderEmptyValue(rule.value) && rule.operator !== 'null' && rule.operator !== 'notNull')
        return

      if (rule.field === 'selectedMarkets4G') {
        selectedMarkets4G.push(...this.getQueryBuilderValueAsArray(rule.value))
        return
      }

      if (rule.field === 'selectedMarkets5G') {
        selectedMarkets5G.push(...this.getQueryBuilderValueAsArray(rule.value))
        return
      }

      if (this.isCpniField(rule.field)) {
        cpniValuesByField[rule.field] = [
          ...(cpniValuesByField[rule.field] || []),
          ...this.getCpniConditionValues(rule.value)
        ]
        return
      }

      if (Array.isArray(rule.value)) {
        nextConditions[rule.field] = rule.value
      } else if (rule.operator === 'in' || rule.operator === 'notIn') {
        nextConditions[rule.field] = this.getQueryBuilderValueAsArray(rule.value)
      } else {
        nextConditions[rule.field] = rule.value
      }
    })

    Object.entries(cpniValuesByField).forEach(([field, values]) => {
      if (values.length === 0) return
      const uniqueValues = _.uniq(values)
      const previousValues = _.uniq(this.getCpniConditionValues(previousConditions[field]))
      // Keep the user's typed text (e.g. trailing comma) when it already holds the same values.
      nextConditions[field] = _.isEqual(_.sortBy(previousValues), _.sortBy(uniqueValues))
        ? previousConditions[field]
        : uniqueValues.join(', ')
    })

    const normalizedMarkets4G = Array.from(new Set(this.normalizeMarketList(selectedMarkets4G)))
    const normalizedMarkets5G = Array.from(new Set(this.normalizeMarketList(selectedMarkets5G)))
    fieldNames.forEach((fieldName) => {
      if (fieldName === 'selectedMarkets4G' || fieldName === 'selectedMarkets5G' || networkFlagFields.has(fieldName))
        return
      const hadValue = !this.getIsQueryBuilderEmptyValue(previousConditions[fieldName])
      const hasValueNow = !this.getIsQueryBuilderEmptyValue(nextConditions[fieldName])
      if (hadValue && !hasValueNow) {
        this.queryBuilderClearedFields.add(fieldName)
      } else if (hasValueNow) {
        this.queryBuilderClearedFields.delete(fieldName)
      }
    })
    const previousMarkets4G = this.normalizeMarketList(this.state.selectedMarkets4G || [])
    const previousMarkets5G = this.normalizeMarketList(this.state.selectedMarkets5G || [])
    const mergedConditions = this.mergeMarketPatternsForQueryBuilder(
      nextConditions,
      normalizedMarkets4G,
      normalizedMarkets5G,
      previousMarkets4G,
      previousMarkets5G
    )
    const isGeoBoxActive = Boolean(this.state.geoLocationBox)
    mergedConditions.geoLocationBox = isGeoBoxActive
    if (previousConditions.geoLocation && !mergedConditions.geoLocation) {
      mergedConditions.geoLocation = previousConditions.geoLocation
    }
    if (typeof this.state.fwa_violator === 'boolean') {
      mergedConditions.fwa_violator = this.state.fwa_violator
    }
    const normalizedNetworkFlags = this.getQueryBuilderNormalizedNetworkFlags(nextNetworkFlags)
    const validationState = this.getQueryBuilderValidationState(mergedConditions)
    const disableState = this.getQueryBuilderDisableState(mergedConditions)
    const hasCPNICondition = ['Subscriber_MSISDN', 'IMSI', 'IMEI'].some(
      (key) => !this.getIsQueryBuilderEmptyValue(mergedConditions[key])
    )

    if (hasCPNICondition) {
      localStorage.setItem('showCPNIDialog', true)
    }

    this.setState(
      {
        queryBuilderQuery: fixedQuery,
        conditions: mergedConditions,
        selectedMarkets4G: normalizedMarkets4G,
        selectedMarkets5G: normalizedMarkets5G,
        filterChanged:
          Object.values(mergedConditions).some((value) => !this.getIsQueryBuilderEmptyValue(value)) ||
          Object.values(normalizedNetworkFlags).some(Boolean),
        ...validationState,
        ...disableState
      },
      () => {
        const effectiveFilterCondition = this.withQuickFilterConditions(queryFilterConditions, mergedConditions)
        this.applyQueryBuilderNetworkFlags(normalizedNetworkFlags)
        this.props.updateView('conditions', mergedConditions, true)
        this.props.updateView('selectedMarkets4G', normalizedMarkets4G)
        this.props.updateView('selectedMarkets5G', normalizedMarkets5G)
        this.props.updateView('adhocQueryConditions', queryBuilderViewState, true)
        this.props.setQueryFilterConditions(effectiveFilterCondition)
        this.isApplyingQueryBuilderChange = false
      }
    )
  }

  applyQueryBuilderRuleDefaults = (query = {}) => {
    const networkFlagFields = new Set(this.getQueryBuilderNetworkFlagFields())
    const fieldConfigByName = new Map(this.getQueryBuilderFields().map((field) => [field.name, field]))

    const walk = (group) => {
      if (!group || !Array.isArray(group.rules)) return group

      const rules = group.rules.map((rule) => {
        if (rule?.rules) {
          return walk(rule)
        }

        if (!rule?.field) return rule

        const normalizedFieldName = this.normalizeRuleFieldName(rule.field)

        const fieldConfig = fieldConfigByName.get(normalizedFieldName)
        const isMultiselectField = fieldConfig?.valueEditorType === 'multiselect'
        const isNetworkFlagField = networkFlagFields.has(normalizedFieldName)

        let operator = rule.operator
        if (!operator) {
          operator = isMultiselectField ? 'in' : '='
        }

        if (isMultiselectField && operator !== 'in' && operator !== 'notIn') {
          operator = 'in'
        }

        let value = rule.value
        if (isNetworkFlagField && this.getIsQueryBuilderEmptyValue(value)) {
          value = 'true'
        }

        if (isMultiselectField) {
          if (this.getIsQueryBuilderEmptyValue(value)) {
            value = []
          } else if (!Array.isArray(value)) {
            value = this.getQueryBuilderValueAsArray(value)
          }
        }

        return {
          ...rule,
          field: normalizedFieldName,
          operator,
          value
        }
      })

      return {
        ...group,
        rules
      }
    }

    return walk(query)
  }

  getAdhocQueryFieldName = (fieldName) => {
    const fieldNameMap = {
      selectedMarkets4G: 'Market_4G',
      selectedMarkets5G: 'Market_5G'
    }

    return fieldNameMap[fieldName] || fieldName
  }

  getJsonLogicOperator = (operator) => {
    const operatorMap = {
      '=': '==',
      '==': '==',
      '!=': '!=',
      '<': '<',
      '<=': '<=',
      '>': '>',
      '>=': '>='
    }

    return operatorMap[operator] || '=='
  }

  escapeSqlIdentifier = (fieldName) => {
    // Backend expects raw column names (spaces allowed, no quoting).
    return String(fieldName)
      .trim()
      .replace(/[^a-zA-Z0-9_ ]/g, '')
  }

  formatSqlValue = (value) => {
    if (value === null || value === undefined) return 'NULL'

    if (typeof value === 'number') return value

    if (typeof value === 'boolean') return value ? 'TRUE' : 'FALSE'

    const stringValue = String(value)

    // Keep numeric strings unquoted so Market_4G = 154 matches your sample format
    if (/^-?\d+(\.\d+)?$/.test(stringValue)) {
      return stringValue
    }

    return `'${stringValue.replace(/'/g, "''")}'`
  }

  normalizeAdhocRuleValue = (rule) => {
    if (Array.isArray(rule.value)) {
      return rule.value
    }

    if (rule.operator === 'in' || rule.operator === 'notIn') {
      return this.getQueryBuilderValueAsArray(rule.value)
    }

    return rule.value
  }

  splitCarrierKeyRuleValues = (rule) => {
    const fieldMap = {
      mktEnbSectorCarrier: ['Market_4G', 'eNB', 'Sector_4G', 'Carrier_4G'],
      mktGnbDuSectorCarrier: ['Market_5G', 'gNB', 'DU', 'Sector_5G', 'Carrier_5G']
    }

    const selectedFields = fieldMap[rule?.field]
    if (!selectedFields) return null

    const values = Array.isArray(rule.value)
      ? rule.value
      : String(rule.value ?? '')
          .split(',')
          .map((token) => token.trim())
          .filter(Boolean)

    if (!values.length) return null

    const marketFieldName = selectedFields[0]

    const tokenGroups = values
      .map((token) => {
        const parts = String(token)
          .split('.')
          .map((part) => part.trim())
          .filter((part) => part !== '')

        if (parts.length !== selectedFields.length) return null

        // Whole-market wildcards (e.g. "70.*.*.*") can't be expressed as field equality since "*"
        // isn't a real value; filter on the market field alone so the clause still combines via
        // and/or with the rest of the rule tree instead of being dropped from the query entirely.
        if (this.isWholeMarketWildcardCarrierToken(token, selectedFields.length)) {
          return { '==': [{ var: marketFieldName }, parts[0]] }
        }

        return { and: selectedFields.map((fieldName, index) => ({ '==': [{ var: fieldName }, parts[index]] })) }
      })
      .filter(Boolean)

    if (!tokenGroups.length) return null

    return tokenGroups.length === 1 ? tokenGroups[0] : { or: tokenGroups }
  }

  isWholeMarketWildcardCarrierToken = (token, patternLength = 5) => {
    const normalizedToken = String(token ?? '').trim()
    if (!normalizedToken) return false

    const parts = normalizedToken
      .split('.')
      .map((part) => part.trim())
      .filter((part) => part !== '')

    if (parts.length !== patternLength) return false
    if (parts[0] === '*' || parts[0] === '') return false

    const wildcardishSegments = parts.slice(1).map((segment) => String(segment).trim())
    return wildcardishSegments.every((segment) => segment === '*' || /^0*\*$/.test(segment))
  }

  buildCarrierKeyJsonLogicRule = (rule, dataFields) => {
    const carrierRule = this.splitCarrierKeyRuleValues(rule)
    if (!carrierRule) return null

    const fieldMap = {
      mktEnbSectorCarrier: ['Market_4G', 'eNB', 'Sector_4G', 'Carrier_4G'],
      mktGnbDuSectorCarrier: ['Market_5G', 'gNB', 'DU', 'Sector_5G', 'Carrier_5G']
    }

    const fields = fieldMap[rule.field] || []
    fields.forEach((fieldName) => dataFields.add(fieldName))

    return carrierRule
  }

  buildCarrierKeySqlRule = (rule) => {
    const fieldMap = {
      mktEnbSectorCarrier: ['Market_4G', 'eNB', 'Sector_4G', 'Carrier_4G'],
      mktGnbDuSectorCarrier: ['Market_5G', 'gNB', 'DU', 'Sector_5G', 'Carrier_5G']
    }

    const selectedFields = fieldMap[rule?.field]
    if (!selectedFields) return null

    const values = Array.isArray(rule.value)
      ? rule.value
      : String(rule.value ?? '')
          .split(',')
          .map((token) => token.trim())
          .filter(Boolean)

    if (!values.length) return null

    const marketFieldName = selectedFields[0]

    const groupSql = values
      .map((token) => {
        const parts = String(token)
          .split('.')
          .map((part) => part.trim())
          .filter((part) => part !== '')

        if (parts.length !== selectedFields.length) return null

        // Whole-market wildcards can't be expressed as field equality since "*" isn't a real
        // value; filter on the market field alone so it still combines via AND/OR correctly.
        if (this.isWholeMarketWildcardCarrierToken(token, selectedFields.length)) {
          return `${this.escapeSqlIdentifier(marketFieldName)} = ${this.formatSqlValue(parts[0])}`
        }

        return `(${selectedFields
          .map((fieldName, index) => `${this.escapeSqlIdentifier(fieldName)} = ${this.formatSqlValue(parts[index])}`)
          .join(' AND ')})`
      })
      .filter(Boolean)

    if (!groupSql.length) return null

    return groupSql.length === 1 ? groupSql[0] : `(${groupSql.join(' OR ')})`
  }

  buildJsonLogicRule = (rule, dataFields) => {
    if (!rule || !rule.field) return null

    if (rule.field === 'mktEnbSectorCarrier' || rule.field === 'mktGnbDuSectorCarrier') {
      return this.buildCarrierKeyJsonLogicRule(rule, dataFields)
    }

    const fieldName = this.getAdhocQueryFieldName(rule.field)
    const operator = rule.operator
    const value = this.normalizeAdhocRuleValue(rule)
    const variable = { var: fieldName }

    const values =
      Array.isArray(value) || operator === 'in' || operator === 'notIn'
        ? this.getQueryBuilderValueAsArray(value).filter((item) => !this.getIsQueryBuilderEmptyValue(item))
        : []

    if (values.length) {
      dataFields.add(fieldName)

      if (operator === 'notIn' || operator === '!=') {
        const notEqualRules = values.map((item) => ({
          '!=': [variable, item]
        }))

        return notEqualRules.length === 1 ? notEqualRules[0] : { and: notEqualRules }
      }

      const equalRules = values.map((item) => ({
        '==': [variable, item]
      }))

      return equalRules.length === 1 ? equalRules[0] : { or: equalRules }
    }

    if (this.getIsQueryBuilderEmptyValue(value) && operator !== 'null' && operator !== 'notNull') {
      return null
    }

    dataFields.add(fieldName)

    if (operator === 'contains') {
      return {
        in: [value, variable]
      }
    }

    if (operator === 'doesNotContain') {
      return {
        '!': [
          {
            in: [value, variable]
          }
        ]
      }
    }

    if (operator === 'null') {
      return {
        or: [{ '==': [variable, null] }, { '==': [variable, ''] }]
      }
    }

    if (operator === 'notNull') {
      return {
        and: [{ '!=': [variable, null] }, { '!=': [variable, ''] }]
      }
    }

    if (operator === 'between') {
      const betweenValues = this.getQueryBuilderValueAsArray(value)

      if (betweenValues.length < 2) return null

      return {
        and: [
          {
            '>=': [variable, betweenValues[0]]
          },
          {
            '<=': [variable, betweenValues[1]]
          }
        ]
      }
    }

    if (operator === 'notBetween') {
      const betweenValues = this.getQueryBuilderValueAsArray(value)

      if (betweenValues.length < 2) return null

      return {
        '!': [
          {
            and: [
              {
                '>=': [variable, betweenValues[0]]
              },
              {
                '<=': [variable, betweenValues[1]]
              }
            ]
          }
        ]
      }
    }

    return {
      [this.getJsonLogicOperator(operator)]: [variable, value]
    }
  }

  buildSqlRule = (rule) => {
    if (!rule || !rule.field) return null

    if (rule.field === 'mktEnbSectorCarrier' || rule.field === 'mktGnbDuSectorCarrier') {
      return this.buildCarrierKeySqlRule(rule)
    }

    const fieldName = this.escapeSqlIdentifier(this.getAdhocQueryFieldName(rule.field))
    const operator = rule.operator
    const value = this.normalizeAdhocRuleValue(rule)

    const values =
      Array.isArray(value) || operator === 'in' || operator === 'notIn'
        ? this.getQueryBuilderValueAsArray(value).filter((item) => !this.getIsQueryBuilderEmptyValue(item))
        : []

    if (values.length) {
      if (operator === 'notIn' || operator === '!=') {
        const notEqualRules = values.map((item) => {
          return `${fieldName} <> ${this.formatSqlValue(item)}`
        })

        return notEqualRules.length === 1 ? notEqualRules[0] : `(${notEqualRules.join(' AND ')})`
      }

      const equalRules = values.map((item) => {
        return `${fieldName} = ${this.formatSqlValue(item)}`
      })

      return equalRules.length === 1 ? equalRules[0] : `(${equalRules.join(' OR ')})`
    }

    if (this.getIsQueryBuilderEmptyValue(value) && operator !== 'null' && operator !== 'notNull') {
      return null
    }

    if (operator === 'contains') {
      return `${fieldName} LIKE ${this.formatSqlValue(`%${value}%`)}`
    }

    if (operator === 'doesNotContain') {
      return `${fieldName} NOT LIKE ${this.formatSqlValue(`%${value}%`)}`
    }

    if (operator === 'beginsWith') {
      return `${fieldName} LIKE ${this.formatSqlValue(`${value}%`)}`
    }

    if (operator === 'doesNotBeginWith') {
      return `${fieldName} NOT LIKE ${this.formatSqlValue(`${value}%`)}`
    }

    if (operator === 'endsWith') {
      return `${fieldName} LIKE ${this.formatSqlValue(`%${value}`)}`
    }

    if (operator === 'doesNotEndWith') {
      return `${fieldName} NOT LIKE ${this.formatSqlValue(`%${value}`)}`
    }

    if (operator === 'null') {
      return `(${fieldName} IS NULL OR ${fieldName} = '')`
    }

    if (operator === 'notNull') {
      return `(${fieldName} IS NOT NULL AND ${fieldName} <> '')`
    }

    if (operator === 'between') {
      const betweenValues = this.getQueryBuilderValueAsArray(value)

      if (betweenValues.length < 2) return null

      return `${fieldName} BETWEEN ${this.formatSqlValue(betweenValues[0])} AND ${this.formatSqlValue(betweenValues[1])}`
    }

    if (operator === 'notBetween') {
      const betweenValues = this.getQueryBuilderValueAsArray(value)

      if (betweenValues.length < 2) return null

      return `${fieldName} NOT BETWEEN ${this.formatSqlValue(betweenValues[0])} AND ${this.formatSqlValue(betweenValues[1])}`
    }

    const sqlOperatorMap = {
      '=': '=',
      '==': '=',
      '!=': '<>',
      '<': '<',
      '<=': '<=',
      '>': '>',
      '>=': '>='
    }

    const sqlOperator = sqlOperatorMap[operator] || '='

    return `${fieldName} ${sqlOperator} ${this.formatSqlValue(value)}`
  }

  combineJsonLogics = (logics, combinator) => {
    // AND/OR are idempotent, so identical clauses (e.g. market picker + market carrier key) collapse.
    const filtered = _.uniqWith(logics.filter(Boolean), _.isEqual)
    if (filtered.length === 0) return null
    if (filtered.length === 1) return filtered[0]
    return { [combinator]: filtered }
  }

  buildJsonLogicGroup = (group, dataFields) => {
    if (!group || !Array.isArray(group.rules)) return null

    const combinator = String(group.combinator || 'and').toLowerCase() === 'or' ? 'or' : 'and'

    const childLogics = group.rules.map((ruleOrGroup) =>
      ruleOrGroup?.rules
        ? this.buildJsonLogicGroup(ruleOrGroup, dataFields)
        : this.buildJsonLogicRule(ruleOrGroup, dataFields)
    )
    const logic = this.combineJsonLogics(childLogics, combinator)

    if (logic === null) return null

    if (group.not || String(group.combinator || '').toLowerCase() === 'not') {
      return {
        '!': [logic]
      }
    }

    return logic
  }

  combineSql = (parts, combinator) => {
    const filtered = _.uniq(parts.filter(Boolean))
    if (filtered.length === 0) return null
    if (filtered.length === 1) return filtered[0]
    return `(${filtered.join(` ${combinator} `)})`
  }

  buildSqlGroup = (group) => {
    if (!group || !Array.isArray(group.rules)) return null

    const combinator = String(group.combinator || 'and').toUpperCase() === 'OR' ? 'OR' : 'AND'

    const childSqls = group.rules.map((ruleOrGroup) =>
      ruleOrGroup?.rules ? this.buildSqlGroup(ruleOrGroup) : this.buildSqlRule(ruleOrGroup)
    )
    const sql = this.combineSql(childSqls, combinator)

    if (sql === null) return null

    if (group.not || String(group.combinator || '').toLowerCase() === 'not') {
      return `NOT (${sql})`
    }

    return sql
  }

  buildQueryFilterConditionsFromQueryBuilder = (queryBuilderQuery) => {
    const dataFields = new Set()

    const logic = this.buildJsonLogicGroup(queryBuilderQuery, dataFields)
    const sql = this.buildSqlGroup(queryBuilderQuery)

    const data = Array.from(dataFields).reduce((acc, fieldName) => {
      acc[fieldName] = null
      return acc
    }, {})

    return {
      jsonCondition: {
        logic: logic || {},
        data
      },
      sqlCondition: sql ? `${sql}` : ''
    }
  }

  render() {
    const normalizeLabel = (key) => {
      const labelMap = {
        mktEnbSectorCarrier: 'CarrierKey',
        Subscriber_MSISDN: 'MSISDN',
        Event_Category: 'Event Category',
        VoLTE_VoNR_Category: 'VoLTE/VoNR Category',
        h3_geobin_res7: 'Geobin IDs',
        only_5G_SA: 'Only 5GSA'
      }
      if (labelMap[key]) return labelMap[key]
      return (key || '').replace(/_/g, ' ')
    }

    const hiddenActiveFilterKeys = new Set(['geoLocationBox', 'jsonCondition', 'sqlCondition', 'queryBuilderQuery'])
    const activeConditionEntries = Object.entries(this.state.conditions || {}).filter(([key, value]) => {
      if (hiddenActiveFilterKeys.has(key)) return false
      if (Array.isArray(value)) return value.length > 0
      if (typeof value === 'string') return value.trim().length > 0
      if (typeof value === 'number') return true
      if (typeof value === 'boolean') return value === true
      return value !== null && value !== undefined
    })

    const activeFlagLabels = [
      this.props.failureRecordReducer ? 'Only Failures' : null,
      this.props.rootOnlyDeviceReducer ? 'Root Only Devices' : null,
      this.props.fwaDataReducer ? 'Only FWA' : null,
      this.props.sipValueReducer ? 'Only SIP' : null,
      this.props.noSipValueReducer ? 'No SIP' : null,
      this.props.only911CallsReducer ? 'E911' : null,
      this.props.only5gSAReducer ? 'Only 5GSA' : null
    ].filter(Boolean)

    const selectedTimeFrameLabel = this.state.timeFrameOptions.find(
      (option) => option.value === this.state.timeFrame
    )?.label
    const activeTimeLabels = [
      this.state.timeFrame === 'last60min' || !this.state.timeFrame
        ? 'Last 60 Minutes'
        : `Time Frame: ${selectedTimeFrameLabel}`
    ]

    const getLabelsForCategory = (categoryKey, categoryValues) => {
      const categoryConfig = this.state.filterConfig
        ?.flatMap((group) => group.fields || [])
        .find((field) => field.id === categoryKey)

      const normalizedValues = Array.isArray(categoryValues) ? categoryValues : [categoryValues]
      if (!categoryConfig || !Array.isArray(categoryConfig.options)) {
        return normalizedValues.map((value) => String(value))
      }

      return normalizedValues.map((value) => {
        const option = categoryConfig.options.find((item) => item.value === value)
        return option ? option.text : String(value)
      })
    }

    // Build filters with keys for individual clearing
    const activeFiltersWithKeys = [
      ...activeConditionEntries.map(([key, value]) => {
        let label = ''
        if (key === 'Event_Category' && Array.isArray(value) && value.length > 0) {
          const labels = getLabelsForCategory('Event_Category', value)
          label = `${normalizeLabel(key)}: ${labels.join(', ')}`
        } else if (key === 'VoLTE_VoNR_Category' && Array.isArray(value) && value.length > 0) {
          const labels = getLabelsForCategory('VoLTE_VoNR_Category', value)
          label = `${normalizeLabel(key)}: ${labels.join(', ')}`
        } else {
          label = normalizeLabel(key)
        }
        return { key, label, type: 'condition' }
      }),
      ...activeFlagLabels.map((label) => {
        // Map flag labels back to their keys
        let key = ''
        if (label.includes('Record')) key = 'failureRecordReducer'
        else if (label.includes('Root Only')) key = 'rootOnlyDevice'
        else if (label.includes('FWA')) key = 'only_FWA'
        else if (label.includes('SIP') && label.includes('No')) key = 'no_sip'
        else if (label.includes('SIP') && !label.includes('No')) key = 'only_sip'
        else if (label.includes('911')) key = 'only_911_calls'
        else if (label.includes('5G SA')) key = 'only_5G_SA'
        else if (label.includes('Geo')) key = 'geoLocationBox'
        return { key, label, type: 'flag' }
      }),
      ...activeTimeLabels.map((label) => ({ key: 'timeInterval', label, type: 'time' }))
    ]

    const activeFilterLabels = activeFiltersWithKeys.map((f) => f.label)
    const activeFilterCount = activeFiltersWithKeys.length

    const hasPrimaryQueryCondition =
      Object.entries(this.state.conditions || {}).some(([key, value]) => {
        if (
          [
            'only_FWA',
            'no_sip',
            'only_sip',
            'only_Failures',
            'only_911_calls',
            'geoLocationBox',
            'jsonCondition',
            'sqlCondition',
            'queryBuilderQuery'
          ].includes(key)
        ) {
          return false
        }
        if (Array.isArray(value)) return value.length > 0
        if (typeof value === 'string') return value.trim().length > 0
        if (typeof value === 'number') return true
        if (typeof value === 'boolean') return value === true
        return value !== null && value !== undefined
      }) ||
      this.state.selectedMarkets4G?.length > 0 ||
      this.state.selectedMarkets5G?.length > 0 ||
      activeFlagLabels.length > 0

    const isGetDataDisabled = this.disableGetData()
    const isCsvDisabled = this.disableCSVGetData() || this.props.csvFlag
    const getDataDisabledReason = 'Add at least one query filter to run data retrieval.'

    const csvDisabledReason = this.props.csvFlag
      ? 'CSV export is currently in progress.'
      : this.state.errormsg
        ? this.state.errormsg
        : !hasPrimaryQueryCondition
          ? 'Add query filters before exporting to CSV.'
          : 'CSV export is enabled after valid filters are set.'

    const lastQueryRunLabel = this.state.lastQueryRunAt
      ? moment(this.state.lastQueryRunAt).format('MMM D, YYYY HH:mm:ss')
      : 'Not run yet'

    const quickPresetOptions = [
      { value: 'last60min', label: 'Last 60m' },
      { value: 'today', label: 'Today' },
      { value: 'yesterday', label: 'Yesterday' },
      { value: 'maxweek', label: 'Max Time' },
      { value: 'SpecificInterval', label: 'Specific Interval' }
    ].filter((preset) => this.state.timeFrameOptions.some((option) => option.value === preset.value))

    const sectionHeaderStyle = {
      width: '100%',
      marginBottom: 0,
      padding: '0.38rem 0.65rem',
      maxHeight: '57px',
      overflow: 'hidden',
      border: '1px solid #e5e7eb',
      borderRadius: '10px',
      background: '#f3f4f6'
    }

    const sectionSubHeaderStyle = {
      width: '100%',
      marginTop: '0.5rem',
      marginBottom: '0.5rem',
      padding: '0.35rem 0.75rem',
      borderLeft: '3px solid #cbd5e1',
      borderRadius: '8px',
      background: '#f8fafc',
      fontWeight: 'bold',
      fontFamily: '"nhg-text-roman"',
      color: '#334155'
    }

    const accordionContentStyle = {
      width: '100%',
      marginTop: '-0.1rem',
      marginBottom: '0.2rem',
      padding: '0.75rem 0.9rem',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      background: '#ffffff',
      boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)'
    }

    const footerPanelStyle = {
      width: '100%',
      marginTop: '0.35rem',
      marginBottom: '0.5rem',
      padding: '0.9rem 1rem 0.9rem',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      background: '#f8fafc'
    }

    const responsiveFieldColumnProps = {
      mobile: 16,
      tablet: 8,
      computer: 8
    }

    const forceInlineFieldIds = ['cell_name', 'mktEnbSectorCarrier', 'Event_Category', 'VoLTE_VoNR_Category']
    const forceInlineColumnProps = {
      mobile: 8,
      tablet: 8,
      computer: 8
    }
    const showTimeZoneSelector =
      window.sessionStorage.getItem('region') === 'WLI_MNI' || window.sessionStorage.getItem('region') === 'WLI_Ecds'

    const queryBuilderFields = this.getQueryBuilderFields()
    const queryBuilderPanelStyle = {
      width: '100%',
      marginTop: '-0.1rem',
      marginBottom: '0.2rem',
      padding: '0.9rem',
      border: '1px solid #e5e7eb',
      borderRadius: '12px',
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0,
      background: '#ffffff',
      boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)'
    }

    return (
      <Grid
        centered
        style={{
          margin: '0.5rem 0.5rem',
          overflow: 'hidden',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <div
          style={{
            width: '100%',
            marginTop: '0.25rem',
            marginBottom: '0.65rem',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            padding: '10px 12px',
            background: '#f9fafb',
            zIndex: 50,
            flexShrink: 0
          }}
          className='transition-shadow duration-200 hover:shadow-sm'
        >
          <div className='flex items-center justify-between gap-2'>
            <span style={{ fontWeight: '600', fontSize: '12px', color: '#111827' }}>
              Active Filters ({activeFilterCount})
            </span>
            {activeFilterCount > 0 ? (
              <button
                className='rounded-sm transition-colors duration-150 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200'
                type='button'
                onClick={this.onClearFilter}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#2563eb',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                Clear all
              </button>
            ) : null}
          </div>
          {activeFilterCount > 0 ? (
            <div className='flex flex-wrap gap-2' style={{ marginTop: '8px' }}>
              {activeFiltersWithKeys.slice(0, 8).map((filter) => (
                <span
                  key={filter.key + filter.label}
                  className='flex items-center gap-2 transition-colors duration-150 hover:border-indigo-300 hover:bg-indigo-100'
                  style={{
                    fontSize: '11px',
                    color: '#334155',
                    background: '#eef2ff',
                    border: '1px solid #c7d2fe',
                    borderRadius: '999px',
                    padding: '3px 8px',
                    display: 'inline-flex'
                  }}
                >
                  <span>{filter.label}</span>
                  <button
                    type='button'
                    onClick={() => this.clearIndividualFilter(filter.key)}
                    className='ml-1 rounded-full hover:bg-indigo-200 focus:outline-none'
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#6366f1',
                      fontSize: '14px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      padding: '0px 2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '16px',
                      height: '16px'
                    }}
                    title={`Remove ${filter.label}`}
                  >
                    ×
                  </button>
                </span>
              ))}
              {activeFilterCount > 8 ? (
                <span
                  className='transition-colors duration-150 hover:bg-slate-200'
                  style={{
                    fontSize: '11px',
                    color: '#475569',
                    background: '#f1f5f9',
                    border: '1px solid #cbd5e1',
                    borderRadius: '999px',
                    padding: '3px 8px'
                  }}
                >
                  +{activeFilterCount - 8} more
                </span>
              ) : null}
            </div>
          ) : (
            <div style={{ marginTop: '6px', fontSize: '12px', color: '#64748b' }}>No filters currently applied</div>
          )}
        </div>

        <div style={{ flex: 1, overflow: 'auto', width: '100%' }}>
          <style>{`
          .query-builder-panel .queryBuilder {
            font-size: 12px;
            color: #334155;
          }
          .query-builder-panel .ruleGroup {
            background: #f8fafc;
            border: 1px solid #000000;
            border-radius: 10px;
            padding: 0.65rem;
          }
          .query-builder-panel .rule {
            background: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 0.45rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            flex-wrap: nowrap;
            min-width: 0;
          }
          .query-builder-panel .rule-fields {
            flex: 1 1 56%;
            max-width: 60%;
            min-width: 220px;
            min-height: 34px;
          }
          .query-builder-panel .rule-fields > div {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
            position: relative;
          }
          .query-builder-panel .rule-fields > div > input {
            min-height: 30px;
            font-size: 11px;
          }
          .query-builder-panel .query-builder-field-typeahead {
            position: absolute;
            top: 31px;
            left: 0;
            right: 0;
            z-index: 5;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            background: #ffffff;
            max-height: 190px;
            overflow-y: auto;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.12);
          }
          .query-builder-panel .query-builder-field-typeahead-item {
            width: 100%;
            text-align: left;
            display: flex;
            justify-content: space-between;
            gap: 0.5rem;
            border: none;
            border-bottom: 1px solid #f1f5f9;
            border-radius: 0;
            padding: 0.4rem 0.5rem;
            font-size: 11px;
            background: #ffffff;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 0.45rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            flex-wrap: nowrap;
            min-width: 0;
          }
          .query-builder-panel .rule-fields {
            flex: 1 1 56%;
            max-width: 60%;
            min-width: 220px;
            min-height: 34px;
          }
          .query-builder-panel .rule-fields > div {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
            position: relative;
          }
          .query-builder-panel .rule-fields > div > input {
            min-height: 30px;
            font-size: 11px;
          }
          .query-builder-panel .query-builder-field-typeahead {
            position: absolute;
            top: 31px;
            left: 0;
            right: 0;
            z-index: 5;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            background: #ffffff;
            max-height: 190px;
            overflow-y: auto;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.12);
          }
          .query-builder-panel .query-builder-field-typeahead-item {
            width: 100%;
            text-align: left;
            display: flex;
            justify-content: space-between;
            gap: 0.5rem;
            border: none;
            border-bottom: 1px solid #f1f5f9;
            border-radius: 0;
            padding: 0.4rem 0.5rem;
            font-size: 11px;
            background: #ffffff;
            color: #0f172a;
          }
          .query-builder-panel .query-builder-field-typeahead-item:hover,
          .query-builder-panel .query-builder-field-typeahead-item.active {
            background: #eff6ff;
          }
          .query-builder-panel .query-builder-field-typeahead-item:last-child {
            border-bottom: none;
          }
          .query-builder-panel .query-builder-field-typeahead-item span:last-child {
            color: #64748b;
            font-family: monospace;
          }
          .query-builder-panel .rule-operators {
            flex: 0 0 18%;
            min-width: 130px;
            min-height: 34px;
          }
          .query-builder-panel .rule-value {
            flex: 1 1 24%;
            min-width: 170px;
            min-height: 34px;
            min-width: 0;
          }
          .query-builder-panel select,
          .query-builder-panel input {
            width: 100%;
            max-width: 100%;
            min-height: 34px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            padding: 0.25rem 0.5rem;
            background: #ffffff;
            color: #111827;
            white-space: nowrap;
            overflow-x: auto;
            overflow-y: auto;
            text-overflow: ellipsis;
          }
          .query-builder-panel .rule-value select[multiple] {
            min-height: 110px;
            max-height: 220px;
            overflow-y: auto;
            white-space: normal;
            text-overflow: initial;
          }
          .query-builder-panel option {
            white-space: nowrap;
          }
          .query-builder-panel button {
            min-height: 32px;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
            padding: 0.25rem 0.6rem;
            background: #ffffff;
            color: #334155;
            font-weight: 600;
          }
          .query-builder-panel button:hover {
            background: #f1f5f9;
          }
          @media (max-width: 1024px) {
            .query-builder-panel .rule {
              flex-wrap: wrap;
            }
            .query-builder-panel .rule-fields,
            .query-builder-panel .rule-operators,
            .query-builder-panel .rule-value {
              flex: 1 1 100%;
              max-width: 100%;
              min-width: 0;
            }
          }
        `}</style>

          <div
            style={{
              ...sectionHeaderStyle,
              maxHeight: 'none',
              minHeight: '72px',
              overflow: 'visible',
              padding: '0.58rem 0.65rem',
              borderBottomLeftRadius: this.state.showQueryBuilder ? 0 : '10px',
              borderBottomRightRadius: this.state.showQueryBuilder ? 0 : '10px'
            }}
          >
            <div className='flex items-center justify-between gap-3' style={{ minWidth: 0 }}>
              <div className='flex flex-col' style={{ minWidth: 0, paddingRight: '0.75rem' }}>
                <span style={{ fontWeight: 'bold', fontFamily: '"nhg-text-roman"', fontSize: '12px' }}>
                  Query Builder
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    color: '#64748b',
                    lineHeight: 1.35,
                    marginTop: '2px'
                  }}
                >
                  Build the same query filters with grouped rules. Existing filter values stay synchronized.
                </span>
              </div>
              <Button
                variant='secondary'
                onClick={() => this.setAccordionVisibility('showQueryBuilder', !this.state.showQueryBuilder)}
                style={{ flexShrink: 0 }}
              >
                <span className='flex items-center gap-2'>
                  <span>{this.state.showQueryBuilder ? 'Hide' : 'Show'}</span>
                  <span
                    className={`inline-block transition-transform duration-200 ${
                      this.state.showQueryBuilder ? 'rotate-180' : 'rotate-0'
                    }`}
                  >
                    v
                  </span>
                </span>
              </Button>
            </div>
          </div>
          {this.state.showQueryBuilder && (
            <div className='query-builder-panel' style={queryBuilderPanelStyle}>
              {queryBuilderFields.length > 0 ? (
                <div>
                  <QueryBuilderDnD dnd={{ ...ReactDnD, ...ReactDndHtml5Backend }}>
                    <QueryBuilder
                      fields={this.getQueryBuilderGroupedFields()}
                      query={this.state.queryBuilderQuery}
                      onQueryChange={this.onQueryBuilderChange}
                      // New groups would otherwise take the first combinator in the list (OR).
                      onAddGroup={(ruleGroup) => ({ ...ruleGroup, combinator: 'and' })}
                      getOperators={this.getQueryBuilderOperators}
                      autoSelectField={false}
                      controlElements={{
                        fieldSelector: QueryBuilderFieldSelector
                      }}
                      combinators={[
                        { name: 'or', label: 'OR' },
                        { name: 'and', label: 'AND' },
                        { name: 'not', label: 'NOT' }
                      ]}
                      controlClassnames={{
                        queryBuilder: 'query-builder-root',
                        ruleGroup: 'query-builder-group',
                        rule: 'query-builder-rule'
                      }}
                      resetOnFieldChange={false}
                      resetOnOperatorChange={false}
                    />
                  </QueryBuilderDnD>
                </div>
              ) : (
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  Query builder fields will appear after filter configuration loads.
                </div>
              )}
            </div>
          )}

          <div
            style={{
              ...sectionHeaderStyle,
              marginTop: '0.35rem',
              borderBottomLeftRadius: this.state.showBasicFilters ? 0 : '10px',
              borderBottomRightRadius: this.state.showBasicFilters ? 0 : '10px'
            }}
          >
            <div className='flex items-center justify-between gap-3'>
              <div className='flex items-center gap-2'>
                <span style={{ fontWeight: 'bold', fontFamily: '"nhg-text-roman"', fontSize: '12px' }}>
                  Basic Filters
                </span>
                {(this.getBasicFiltersApplied() || this.getAdvancedFiltersApplied()) && (
                  <FunnelIcon
                    className='text-blue-500'
                    style={{ width: '14px', height: '14px', marginLeft: '4px' }}
                    title='Filters applied in this section'
                  />
                )}
              </div>
              <Button
                variant='secondary'
                onClick={() => this.setAccordionVisibility('showBasicFilters', !this.state.showBasicFilters)}
              >
                <span className='flex items-center gap-2'>
                  <span>{this.state.showBasicFilters ? 'Hide' : 'Show'}</span>
                  <span
                    className={`inline-block transition-transform duration-200 ${
                      this.state.showBasicFilters ? 'rotate-180' : 'rotate-0'
                    }`}
                  >
                    v
                  </span>
                </span>
              </Button>
            </div>
          </div>
          {this.state.showBasicFilters && (
            <div style={accordionContentStyle} onBlur={this.flushParentUpdates}>
              {this.state.filterConfig.map((eachType, index) => {
                if (eachType.key === 'Customer Fields' || eachType.key === 'Geobin ID Field') {
                  return null
                }
                return (
                  <Fragment key={`${eachType.key}+${index}`}>
                    <div style={sectionSubHeaderStyle}>
                      {eachType.key === 'Site Search' && (
                        <div className='flex items-center gap-2'>
                          <span>Site Search</span>
                          <Switch
                            id='femto-switch'
                            aria-label='femto-switch'
                            checked={this.state.femtoSeach}
                            onCheckedChange={(e) => this.onChangeFilters(e, 'femto-search')}
                          />
                          <span>Femto Search</span>
                        </div>
                      )}
                      {eachType.key !== 'Site Search' && <div>{eachType.key}</div>}
                    </div>
                    <Grid style={{ margin: 0 }}>
                      <Grid.Row columns={2} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
                        {eachType.fields.map((each, index) => {
                          if (each.type === 'search') {
                            return (
                              <Grid.Column
                                {...(forceInlineFieldIds.includes(each.id)
                                  ? forceInlineColumnProps
                                  : responsiveFieldColumnProps)}
                                key={`${each.label}+${index}`}
                              >
                                <div className='flex items-center gap-2'>
                                  <label
                                    style={{
                                      fontSize: '12px',
                                      fontFamily: '"nhg-text-roman"',
                                      fontWeight: '590',
                                      marginBottom: '0px'
                                    }}
                                  >
                                    {each.label === 'Cell Name' && this.state.femtoSeach ? 'Femto Search' : each.label}
                                  </label>
                                  {each.label === 'Cell Name' && !this.state.femtoSeach && (
                                    <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                  )}
                                  {each.label === 'Cell Name' && this.state.femtoSeach && (
                                    <QuestionTooltip>{each.toolTip2}</QuestionTooltip>
                                  )}
                                </div>
                                <div style={{ width: '100%' }}>
                                  <CellSiteSearch
                                    key={window.sessionStorage.getItem('region') + this.state.femtoSeach}
                                    femtoSeach={this.state.femtoSeach}
                                    region={window.sessionStorage.getItem('region')}
                                    timeZone={this.timeZoneOptions.find(
                                      (option) => option.value === this.state.timeZone
                                    )}
                                    username={getCookie('usernameHeader')}
                                    onChangeFilters={this.onChangeFilters}
                                    currentView={this.props.currentView?.conditions}
                                  />
                                </div>
                              </Grid.Column>
                            )
                          } else if (each.type === 'input' && each.id === 'mktEnbSectorCarrier') {
                            const is4GCarrierDisabled = this.state?.geoLocationBox ? true : false
                            const is4GMarketsDisabled = false
                            const is5GMarketsDisabled = false

                            return (
                              <Fragment key={`${each.label}+${index}`}>
                                <Grid.Column
                                  {...(forceInlineFieldIds.includes(each.id)
                                    ? forceInlineColumnProps
                                    : responsiveFieldColumnProps)}
                                >
                                  <>
                                    <div className='flex items-center gap-2'>
                                      <label
                                        style={{
                                          fontSize: '12px',
                                          fontFamily: '"nhg-text-roman"',
                                          fontWeight: '590',
                                          marginBottom: '0px'
                                        }}
                                      >
                                        {each.label}
                                      </label>
                                      <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                    </div>
                                    <BufferedFilterInput
                                      as={ColoredInput}
                                      id={each.id}
                                      autoComplete='on'
                                      placeholder='Enter Value (Comma seperated)'
                                      value={this.handleFiltersMarketEnbGnbSectorCarrierValue(each.id)}
                                      onChange={(value) => this.onChangeFilters(value, each.id)}
                                      className={'filter-grid-text queryScreenCls'}
                                      disabled={is4GCarrierDisabled}
                                      style={{ textAlign: 'left' }}
                                    />
                                  </>
                                </Grid.Column>
                                <Grid.Column
                                  {...(forceInlineFieldIds.includes(each.id)
                                    ? forceInlineColumnProps
                                    : responsiveFieldColumnProps)}
                                >
                                  <div className='flex items-center gap-2'>
                                    <label
                                      style={{
                                        fontSize: '12px',
                                        fontFamily: '"nhg-text-roman"',
                                        fontWeight: '590',
                                        marginBottom: '0px'
                                      }}
                                    >
                                      Markets 4G
                                    </label>
                                    <QuestionTooltip>
                                      Select one or more 4G markets to filter the query results.
                                    </QuestionTooltip>
                                  </div>
                                  <CheckboxMultiSelect
                                    placeholder='Markets 4G'
                                    options={this.state.marketOptions4G}
                                    value={this.getSelectedMarketOptions4G(this.state.selectedMarkets4G)}
                                    onChange={(values) => this.onChangeMarketDropdown4G(values)}
                                    labelKey='label'
                                    valueKey='value'
                                    id='query-markets-4g'
                                    disabled={is4GMarketsDisabled}
                                  />
                                </Grid.Column>
                                <Grid.Column
                                  {...(forceInlineFieldIds.includes(each.id)
                                    ? forceInlineColumnProps
                                    : responsiveFieldColumnProps)}
                                >
                                  <div className='flex items-center gap-2'>
                                    <label
                                      style={{
                                        fontSize: '12px',
                                        fontFamily: '"nhg-text-roman"',
                                        fontWeight: '590',
                                        marginBottom: '0px'
                                      }}
                                    >
                                      Markets 5G
                                    </label>
                                    <QuestionTooltip>
                                      Select one or more 5G markets to filter the query results.
                                    </QuestionTooltip>
                                  </div>
                                  <CheckboxMultiSelect
                                    placeholder='Markets 5G'
                                    options={this.state.marketOptions5G}
                                    value={this.getSelectedMarketOptions5G(this.state.selectedMarkets5G)}
                                    onChange={(values) => this.onChangeMarketDropdown5G(values)}
                                    labelKey='label'
                                    valueKey='value'
                                    id='query-markets-5g'
                                    disabled={is5GMarketsDisabled}
                                  />
                                </Grid.Column>
                              </Fragment>
                            )
                          } else if (each.type === 'input' && each.id === 'geoLocation') {
                            return (
                              <Grid.Column {...responsiveFieldColumnProps} key={`${each.label}+${index}`}>
                                <>
                                  <div className='flex items-center gap-2'>
                                    <label
                                      style={{
                                        fontSize: '12px',
                                        fontFamily: '"nhg-text-roman"',
                                        fontWeight: '590',
                                        marginBottom: '0px'
                                      }}
                                    >
                                      {each.label}
                                    </label>
                                    <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                  </div>
                                  <ColoredInput
                                    id={each.id}
                                    autoComplete='on'
                                    placeholder={each.id === 'geoLocation' ? 'Enter HexIds' : 'Enter Value'}
                                    value={this.props.geoLocationValue || this.state.conditions?.geoLocation || ''}
                                    onChange={(value) => this.onChangeFilters(value, each.id)}
                                    className={'filter-grid-text queryScreenCls'}
                                    disabled={this.state?.geoLocationBox ? false : true}
                                    // multiline
                                  />
                                </>
                              </Grid.Column>
                            )
                          } else if (each.type === 'input' || each.type === 'dummy') {
                            return (
                              <>
                                <Grid.Column {...responsiveFieldColumnProps} key={`${each.label}+${index}`}>
                                  {each.type !== 'dummy' ? (
                                    <>
                                      <div className='flex items-center gap-2'>
                                        <label
                                          style={{
                                            fontSize: '12px',
                                            fontFamily: '"nhg-text-roman"',
                                            fontWeight: '590',
                                            marginBottom: '0px'
                                          }}
                                        >
                                          {each.label}
                                        </label>
                                        <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                      </div>
                                      {(each.id === 'mktEnbSectorCarrier' &&
                                        this.props.carrierKeyPolygon.network === '4G') ||
                                      (each.id === 'mktGnbDuSectorCarrier' &&
                                        this.props.carrierKeyPolygon.network === '5G') ||
                                      (each.id === 'h3_geobin_res7' && this.props.carrierKeyPolygon?.geobins) ? (
                                        <BufferedFilterInput
                                          as='textarea'
                                          id={each.id}
                                          className='query-textarea'
                                          placeholder='Enter Value'
                                          value={this.state.conditions[each.id] || ''}
                                          onChange={(value) => this.onChangeFilters(value, each.id)}
                                          disabled={
                                            !(
                                              each.id === 'Subscriber_MSISDN' ||
                                              each.id === 'IMEI' ||
                                              each.id === 'IMSI' ||
                                              each.id === 'Session_Status' ||
                                              each.id === 'ProcCategory1'
                                            )
                                              ? !(
                                                  each.id === 'mktEnbSectorCarrier' ||
                                                  each.id === 'mktGnbDuSectorCarrier'
                                                )
                                                ? each.id === 'h3_geobin_res7'
                                                  ? this.state.disablehexids
                                                  : this.state.disableWildCardfields
                                                : this.state.disablecarrierkeyfields
                                              : false
                                          }
                                        />
                                      ) : (
                                        <BufferedFilterInput
                                          as={Input}
                                          id={each}
                                          autoComplete='on'
                                          placeholder='Enter Value'
                                          value={this.state.conditions[each.id]}
                                          onChange={(value) => this.onChangeFilters(value, each.id)}
                                          className={'filter-grid-text queryScreenCls'}
                                          disabled={
                                            !(
                                              each.id === 'Subscriber_MSISDN' ||
                                              each.id === 'IMEI' ||
                                              each.id === 'IMSI' ||
                                              each.id === 'Session_Status' ||
                                              each.id === 'ProcCategory1'
                                            )
                                              ? !(
                                                  each.id === 'mktEnbSectorCarrier' ||
                                                  each.id === 'mktGnbDuSectorCarrier'
                                                )
                                                ? each.id === 'h3_geobin_res7'
                                                  ? this.state.disablehexids
                                                  : this.state.disableWildCardfields
                                                : this.state.disablecarrierkeyfields
                                              : false
                                          }
                                        />
                                      )}
                                      {/* {each.id === 'IMEI'
                              ? this.state.conditions['IMEI']?.length > maxIMEILength && (
                                  <span style={{ color: 'red', fontSize: '12px' }}>
                                    IMEI should be less than or equal to 15 digits
                                  </span>
                                )
                              : null} */}
                                      {each.id === 'mktEnbSectorCarrier' &&
                                      (this.state.validationMsg || this.state.validationMessage) ? (
                                        <Grid.Row
                                          columns={1}
                                          style={{
                                            marginBottom: '15px',
                                            paddingBottom: '0px',
                                            paddingTop: '0px',
                                            marginTop: '15px'
                                          }}
                                        >
                                          <Grid.Column style={{ textAlign: 'center' }}>
                                            <Message
                                              hidden={
                                                this.state.mktEnbSectorCarrier === '' ||
                                                this.state.ismarketFieldValid === '' ||
                                                this.state.validationMsg === ''
                                              }
                                              negative={!this.state.ismarketFieldValid}
                                              style={{ textAlign: 'center' }}
                                            >
                                              <p>{this.state.validationMsg}</p>
                                            </Message>
                                            <Message
                                              hidden={
                                                this.state.mktEnbSectorCarrier === '' ||
                                                this.state.validationMessage === '' ||
                                                this.state.ismarketFieldValid === ''
                                              }
                                              style={{ textAlign: 'center', color: 'blue' }}
                                            >
                                              <p>{this.state.validationMessage}</p>
                                            </Message>
                                          </Grid.Column>
                                        </Grid.Row>
                                      ) : (
                                        ''
                                      )}
                                      {each.id === 'mktGnbDuSectorCarrier' &&
                                      (this.state.validationMsg5G || this.state.validationMessage5G) ? (
                                        <Grid.Row
                                          columns={1}
                                          style={{
                                            marginBottom: '15px',
                                            paddingBottom: '0px',
                                            paddingTop: '0px',
                                            marginTop: '15px'
                                          }}
                                        >
                                          <Grid.Column style={{ textAlign: 'center' }}>
                                            <Message
                                              hidden={
                                                this.state.mktGnbDuSectorCarrier === '' ||
                                                this.state.ismarketFieldValid === '' ||
                                                this.state.validationMsg5G === ''
                                              }
                                              negative={!this.state.ismarketFieldValid}
                                              style={{ textAlign: 'center' }}
                                            >
                                              <p>{this.state.validationMsg5G}</p>
                                            </Message>
                                            <Message
                                              hidden={
                                                this.state.mktGnbDuSectorCarrier === '' ||
                                                this.state.validationMessage5G === '' ||
                                                this.state.ismarketFieldValid === ''
                                              }
                                              style={{ textAlign: 'center', color: 'blue' }}
                                            >
                                              <p>{this.state.validationMessage5G}</p>
                                            </Message>
                                          </Grid.Column>
                                        </Grid.Row>
                                      ) : (
                                        ''
                                      )}
                                    </>
                                  ) : null}
                                </Grid.Column>
                              </>
                            )
                          } else if (each.type === 'multiselect') {
                            return (this.props.vendor === 'ECDS' && each.label === 'Event_Category') ||
                              each.label === 'VoLTE_VoNR_Category' ? (
                              <Grid.Column
                                {...(forceInlineFieldIds.includes(each.id)
                                  ? forceInlineColumnProps
                                  : responsiveFieldColumnProps)}
                                key={`${each.label}+${index}`}
                              >
                                <div className='flex items-center gap-2'>
                                  <label
                                    style={{
                                      fontSize: '12px',
                                      fontFamily: '"nhg-text-roman"',
                                      fontWeight: '590',
                                      marginBottom: '0px'
                                    }}
                                  >
                                    {each.label}
                                  </label>
                                  <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                </div>
                                <CheckboxMultiSelect
                                  name={each.id}
                                  id={each.id}
                                  labelKey='label'
                                  valueKey='value'
                                  options={each.options}
                                  value={this.getMultiSelectConditionValue(each.id)}
                                  onChange={(value) => {
                                    this.onChangeFilters(
                                      value.map((e) => e.value),
                                      each.id
                                    )
                                  }}
                                />
                              </Grid.Column>
                            ) : (
                              <Grid.Column
                                {...(forceInlineFieldIds.includes(each.id)
                                  ? forceInlineColumnProps
                                  : responsiveFieldColumnProps)}
                                key={`${each.label}+${index}`}
                              >
                                <div className='flex items-center gap-2'>
                                  <label
                                    style={{
                                      fontSize: '12px',
                                      fontFamily: '"nhg-text-roman"',
                                      fontWeight: '590',
                                      marginBottom: '0px'
                                    }}
                                  >
                                    {each.label}
                                  </label>
                                  <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                </div>
                                <CheckboxMultiSelect
                                  name={each.id}
                                  id={each.id}
                                  labelKey='label'
                                  valueKey='value'
                                  options={each.options}
                                  value={this.getMultiSelectConditionValue(each.id)}
                                  onChange={(value) => {
                                    this.onChangeFilters(
                                      value.map((e) => e.value),
                                      each.id
                                    )
                                  }}
                                />
                              </Grid.Column>
                            )
                          } else {
                            return null
                          }
                        })}
                      </Grid.Row>
                    </Grid>
                    <br />
                  </Fragment>
                )
              })}

              {/* Advanced Filters Content - combined with Basic Filters */}
              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '2px solid #e5e7eb' }}>
                <div style={{ marginBottom: '0.5rem', fontSize: '11px', color: '#64748b' }}>
                  Identity and geobin filters are optional and usually needed for targeted investigations.
                </div>
                {this.state.filterConfig
                  .filter((eachType) => eachType.key === 'Customer Fields' || eachType.key === 'Geobin ID Field')
                  .map((eachType, index) => {
                    return (
                      <Fragment key={`${eachType.key}-advanced-${index}`}>
                        <div style={sectionSubHeaderStyle}>
                          <div>{eachType.key}</div>
                        </div>
                        <Grid style={{ margin: 0 }}>
                          <Grid.Row
                            columns={2}
                            style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}
                          >
                            {eachType.fields.map((each, fieldIndex) => {
                              return (
                                <Grid.Column
                                  {...responsiveFieldColumnProps}
                                  key={`${each.label}-advanced-${fieldIndex}`}
                                >
                                  <div className='flex items-center gap-2'>
                                    <label
                                      style={{
                                        fontSize: '12px',
                                        fontFamily: '"nhg-text-roman"',
                                        fontWeight: '590',
                                        marginBottom: '0px'
                                      }}
                                    >
                                      {each.label}
                                    </label>
                                    <QuestionTooltip>{each.toolTip}</QuestionTooltip>
                                  </div>

                                  {each.id === 'h3_geobin_res7' && this.props.carrierKeyPolygon?.geobins ? (
                                    <BufferedFilterInput
                                      as='textarea'
                                      id={each.id}
                                      className='query-textarea'
                                      placeholder='Enter Value'
                                      value={this.state.conditions[each.id] || ''}
                                      onChange={(value) => this.onChangeFilters(value, each.id)}
                                      disabled={this.state.disablehexids}
                                    />
                                  ) : (
                                    <BufferedFilterInput
                                      as={Input}
                                      id={each.id}
                                      autoComplete='on'
                                      placeholder='Enter Value'
                                      value={this.state.conditions[each.id] || ''}
                                      onChange={(value) => this.onChangeFilters(value, each.id)}
                                      className={'filter-grid-text queryScreenCls'}
                                    />
                                  )}
                                </Grid.Column>
                              )
                            })}
                          </Grid.Row>
                        </Grid>
                        <br />
                      </Fragment>
                    )
                  })}
              </div>
            </div>
          )}
          <div
            style={{
              ...sectionHeaderStyle,
              marginTop: '0.1rem',
              borderBottomLeftRadius: this.state.showNetworkFlags ? 0 : '10px',
              borderBottomRightRadius: this.state.showNetworkFlags ? 0 : '10px'
            }}
          >
            <div className='flex items-center justify-between gap-3'>
              <div className='flex items-center gap-2'>
                <span style={{ fontWeight: 'bold', fontFamily: '"nhg-text-roman"', fontSize: '12px' }}>
                  Network Flags
                </span>
                {this.getNetworkFlagsApplied() && (
                  <FunnelIcon
                    className='text-blue-500'
                    style={{ width: '14px', height: '14px', marginLeft: '4px' }}
                    title='Filters applied in this section'
                  />
                )}
              </div>
              <Button
                variant='secondary'
                onClick={() => this.setAccordionVisibility('showNetworkFlags', !this.state.showNetworkFlags)}
              >
                <span className='flex items-center gap-2'>
                  <span>{this.state.showNetworkFlags ? 'Hide' : 'Show'}</span>
                  <span
                    className={`inline-block transition-transform duration-200 ${
                      this.state.showNetworkFlags ? 'rotate-180' : 'rotate-0'
                    }`}
                  >
                    v
                  </span>
                </span>
              </Button>
            </div>
          </div>
          {this.state.showNetworkFlags && (
            <div style={accordionContentStyle}>
              <div className='grid w-full grid-cols-1 items-center justify-items-start gap-x-5 gap-y-3 md:grid-cols-2 xl:grid-cols-4'>
                {window.sessionStorage.getItem('region') === 'WLL_MNI' ||
                window.sessionStorage.getItem('region') === 'WLL_ECDS' ? null : (
                  <div className='flex items-center gap-2'>
                    <Button
                      variant={this.props.failureRecordReducer ? undefined : 'secondary'}
                      onClick={() => {
                        const value = !this.props.failureRecordReducer
                        let obj = {}
                        if (value === true) {
                          if (this.state.sipValue === true || this.props.sipValueReducer) {
                            obj = {
                              failurRecordValue: false,
                              sipErrmsg: 'Sip and Failure Records both cannot be Selected'
                            }
                          } else {
                            obj = { failurRecordValue: value, sipErrmsg: '' }
                          }
                        } else {
                          obj = { failurRecordValue: false, sipErrmsg: '' }
                        }
                        this.setState(obj)
                        this.props.setFailureRecord(obj.failurRecordValue)
                        this.props.updateView('failureRecordReducer', obj.failurRecordValue)
                      }}
                    >
                      Only Failures
                    </Button>
                    <QuestionTooltip className='w-[400px]'>{tooltipConstants.ONLY_FAILURES}</QuestionTooltip>
                  </div>
                )}
                {this.props.vendor === 'ECDS' || this.props.vendor === 'MNI' ? (
                  <div className='flex items-center gap-2'>
                    <Button
                      variant={this.props.rootOnlyDeviceReducer ? undefined : 'secondary'}
                      onClick={() => {
                        const value = !this.props.rootOnlyDeviceReducer
                        this.setState({ rootOnlyDeviceChecked: value })
                        this.props.setRootOnlyDevice(value)
                        this.props.updateView('rootOnlyDevices', value)
                      }}
                    >
                      Root Only Devices
                    </Button>
                    <QuestionTooltip className='w-[300px]'>{tooltipConstants.ROOT_ONLY_DEVICES}</QuestionTooltip>
                  </div>
                ) : null}
                {GEOLOCATION_REGION.includes(this.props.region) && (
                  <div className='flex items-center gap-2'>
                    <Button
                      variant={this.state?.geoLocationBox ? undefined : 'secondary'}
                      onClick={() => {
                        const value = !this.state?.geoLocationBox
                        this.setState({ geoLocationBox: value })
                        this.onChangeFilters(value, 'geoLocationBox')
                      }}
                    >
                      Search with Geo Location
                    </Button>
                    <QuestionTooltip>
                      This checkbox enables searching based on the provided Geo Location.
                    </QuestionTooltip>
                  </div>
                )}
                {GEOLOCATION_REGION.includes(this.props.region) && (
                  <div className='flex items-center gap-2'>
                    <Button
                      variant={this.state?.fwa_violator || this.state.conditions?.fwa_violator ? undefined : 'secondary'}
                      onClick={() => {
                        const value = !(this.state?.fwa_violator || this.state.conditions?.fwa_violator)
                        this.setState({ fwa_violator: value })
                        this.onChangeFilters(value, 'fwa_violator')
                      }}
                    >
                      FWA Violation Flag
                    </Button>
                    <QuestionTooltip>Filter records flagged as FWA violations.</QuestionTooltip>
                  </div>
                )}

                <div className='flex items-center gap-2'>
                  <Button
                    variant={this.props.fwaDataReducer ? undefined : 'secondary'}
                    onClick={() => {
                      const value = !this.props.fwaDataReducer
                      this.setState({ fwaChecked: value })
                      this.props.setFwaValue(value)
                      this.props.updateView('only_FWA', value)
                    }}
                  >
                    Only FWA
                  </Button>
                  <QuestionTooltip>{tooltipConstants.ONLY_FWA}</QuestionTooltip>
                </div>

                <div className='flex items-center gap-2'>
                  <Button
                    variant={this.props.sipValueReducer ? undefined : 'secondary'}
                    onClick={() => {
                      const value = !this.props.sipValueReducer
                      let obj = {}
                      if (value === true) {
                        if (
                          this.state.noSipValue === true ||
                          this.state.failurRecordValue === true ||
                          this.props.noSipValueReducer === true ||
                          this.props.failureRecordReducer === true
                        ) {
                          if (this.state.noSipValue === true || this.props.noSipValueReducer) {
                            obj = { sipValue: false, sipErrmsg: 'Sip and NoSip both cannot be Selected' }
                          }
                          if (this.state.failurRecordValue === true || this.props.failureRecordReducer === true) {
                            obj = { sipValue: false, sipErrmsg: 'Sip and Failed Records both cannot be Selected' }
                          }
                        } else {
                          obj = { sipValue: true, sipErrmsg: '' }
                        }
                      } else {
                        obj = { sipValue: false, sipErrmsg: '' }
                      }
                      this.setState(obj)
                      this.props.setSipValue(obj.sipValue)
                      this.props.updateView('only_sip', value)
                    }}
                  >
                    Only SIP
                  </Button>
                  <QuestionTooltip>{tooltipConstants.ONLY_SIP}</QuestionTooltip>
                </div>

                <div className='flex items-center gap-2'>
                  <Button
                    variant={this.props.noSipValueReducer ? undefined : 'secondary'}
                    onClick={() => {
                      const value = !this.props.noSipValueReducer
                      let obj = {}
                      if (value === true) {
                        if (this.state.sipValue === true || this.props.sipValueReducer === true) {
                          obj = { noSipValue: false, sipErrmsg: 'Sip and NoSip both cannot be Selected' }
                        } else {
                          obj = { noSipValue: true, sipErrmsg: '' }
                        }
                      } else {
                        obj = { noSipValue: false, sipErrmsg: '' }
                      }

                      this.setState(obj)
                      this.props.setNoSipValue(obj.noSipValue)
                      this.props.updateView('no_sip', obj.noSipValue)
                    }}
                  >
                    No SIP
                  </Button>
                  <QuestionTooltip>{tooltipConstants.NO_SIP}</QuestionTooltip>
                </div>
                <div className='flex items-center gap-2'>
                  <Button
                    variant={this.props.only911CallsReducer ? undefined : 'secondary'}
                    onClick={() => {
                      const value = !this.props.only911CallsReducer
                      this.setState({ only911Calls: value })
                      this.props.setOnly911Calls(value)
                      this.props.updateView('only_911_calls', value)
                    }}
                  >
                    E911
                  </Button>
                  <QuestionTooltip>{tooltipConstants.E911}</QuestionTooltip>
                </div>
                {this.props.vendor === 'ECDS' && (
                  <div className='flex items-center gap-2'>
                    <Button
                      variant={this.props.only5gSAReducer ? undefined : 'secondary'}
                      onClick={() => {
                        const value = !this.props.only5gSAReducer
                        this.setState({ only5gSAReducer: value })
                        this.props.set5gSAonlyValue(value)
                        this.props.updateView('only_5G_SA', value)
                      }}
                    >
                      Only 5GSA
                    </Button>
                    <QuestionTooltip>{tooltipConstants.FG_SA}</QuestionTooltip>
                  </div>
                )}
              </div>
            </div>
          )}

          {this.state.sipErrmsg ? (
            <Grid.Row style={{ padding: '0px', justifyContent: 'flex-start', margin: '0.1rem 0 0.1rem' }}>
              <p style={{ color: 'red' }}>{this.state.sipErrmsg}</p>
            </Grid.Row>
          ) : null}

          <div
            style={{
              ...sectionHeaderStyle,
              marginTop: '0.1rem',
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0
            }}
          >
            <div className='flex items-center justify-between gap-3'>
              <span style={{ fontWeight: 'bold', fontFamily: '"nhg-text-roman"', fontSize: '12px' }}>
                Grid Configuration
              </span>
            </div>
          </div>
          <div style={accordionContentStyle}>
            <div className='flex flex-col'>
              <div style={{ marginTop: '0.1rem' }}>
                <span
                  style={{
                    fontSize: '12px',
                    color: '#374151',
                    fontWeight: 600,
                    display: 'inline-block',
                    marginBottom: '8px'
                  }}
                >
                  Quick Presets:
                </span>
                <div
                  className='grid gap-2'
                  style={{
                    gridTemplateColumns: `repeat(${quickPresetOptions.length}, minmax(0, 1fr))`,
                    alignItems: 'stretch'
                  }}
                >
                  {quickPresetOptions.map((preset) => (
                    <Button
                      key={preset.value}
                      variant={this.state.timeFrame === preset.value ? undefined : 'secondary'}
                      onClick={() => this.applyQuickPreset(preset.value)}
                      className='w-full justify-center'
                    >
                      {preset.label}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                {this.state.errormsg ? (
                  <Message warning style={{ textAlign: 'center' }}>
                    {this.state.errormsg}
                  </Message>
                ) : null}
              </div>
              <Grid.Row
                columns={1}
                style={{ marginBottom: '5px', paddingBottom: '0px', paddingTop: '0px', marginTop: '5px' }}
              >
                <Grid.Column style={{ textAlign: 'center' }}>
                  {this.state.downloadCsvStatus === 'downloading' && this.state.showDownloadCsvMessage && (
                    <Message
                      info
                      style={{
                        textAlign: 'center',
                        width: '300px',
                        margin: '0 auto',
                        paddingLeft: '0',
                        paddingRight: '0',
                        paddingBottom: '0'
                      }}
                      onDismiss={this.handleDismissDownloadCsvMessage}
                    >
                      <p style={{ fontSize: '13px' }}>
                        <b>Downloading the Report. Please wait...</b>
                      </p>
                    </Message>
                  )}
                  {this.state.downloadCsvStatus === 'success' && this.state.showDownloadCsvMessage && (
                    <Message
                      success
                      style={{
                        textAlign: 'center',
                        width: '300px',
                        margin: '0 auto',
                        paddingLeft: '0',
                        paddingRight: '0',
                        paddingBottom: '0'
                      }}
                      onDismiss={this.handleDismissDownloadCsvMessage}
                    >
                      <p style={{ fontSize: '13px' }}>
                        <b>
                          File downloaded successfully
                          {this.state.downloadCsvTime ? ` in ${this.state.downloadCsvTime} secs` : ''}.
                        </b>
                      </p>
                    </Message>
                  )}
                  {this.state.downloadCsvStatus === 'failure' && this.state.showDownloadCsvMessage && (
                    <Message
                      error
                      style={{
                        textAlign: 'center',
                        width: '300px',
                        margin: '0 auto',
                        paddingLeft: '0',
                        paddingRight: '0',
                        paddingBottom: '0'
                      }}
                      onDismiss={this.handleDismissDownloadCsvMessage}
                    >
                      <p style={{ fontSize: '13px' }}>
                        <b>Failed to download CSV.</b>
                      </p>
                    </Message>
                  )}
                </Grid.Column>
              </Grid.Row>
            </div>
            <div
              className={`grid gap-3 ${showTimeZoneSelector ? 'md:grid-cols-3' : 'md:grid-cols-2'} grid-cols-1`}
              style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}
            >
              {showTimeZoneSelector ? (
                <div>
                  <Label>TimeZone</Label>
                  <Select
                    options={this.timeZoneOptions}
                    value={this.timeZoneOptions.find((option) => option.value === this.state.timeZone)}
                    onChange={(option) => this.onChangeConfigTimeZone(option.value, 'timeZone')}
                    placeholder='Choose'
                  />
                </div>
              ) : null}
              <div style={{ position: 'relative' }}>
                <div className='flex items-center gap-2'>
                  <Label>Max Records</Label>
                  <QuestionTooltip className='w-[400px]'>
                    <p>
                      The table below shows the limits on the number of rows that can be downloaded depending on the
                      number of columns that are selected.
                    </p>
                    <div className='grid grid-cols-2'>
                      <div>Columns: </div>
                      <div>Row Limit: </div>
                      <div>1 - 50</div>
                      <div>50000</div>
                      <div>51 - 100</div>
                      <div>20000</div>
                      <div>101 - 500</div>
                      <div>10000</div>
                      <div>501 - 1000</div>
                      <div>7000</div>
                      <div>1001 - 1400</div>
                      <div>5000</div>
                      <div>1401 - 2500</div>
                      <div>1000</div>
                      <div>2500+</div>
                      <div>10</div>
                    </div>
                  </QuestionTooltip>
                </div>
                <Input
                  autoComplete='on'
                  value={this.props.queryThreshold}
                  required
                  onChange={(e) => {
                    this.setThreshold(e.target.value)
                  }}
                />
              </div>
              <div style={{ position: 'relative' }}>
                <div className='flex items-center gap-2'>
                  <Label>CSV Max Limit</Label>
                  <QuestionTooltip className='w-[400px]'>
                    <p>
                      The table below shows the limits on the number of rows that can be downloaded directly to csv
                      depending on the number of columns that are selected.
                    </p>
                    <div className='grid grid-cols-2'>
                      <div>Columns: </div>
                      <div>Row Limit: </div>
                      <div>1 - 50</div>
                      <div>500000</div>
                      <div>51 - 100</div>
                      <div>100000</div>
                      <div>101 - 300</div>
                      <div>30000</div>
                      <div>301 - 500</div>
                      <div>20000</div>
                      <div>501 - 1000</div>
                      <div>7500</div>
                      <div>1001 - 1400</div>
                      <div>5000</div>
                      <div>1401 - 2000</div>
                      <div>3000</div>
                      <div>2001 - 3000</div>
                      <div>2500</div>
                      <div>3000+</div>
                      <div>1000</div>
                    </div>
                  </QuestionTooltip>
                </div>
                <Input
                  autoComplete='on'
                  value={this.props.csvQueryThreshold}
                  required
                  onChange={(e) => {
                    this.setCSVThresholds(e.target.value)
                  }}
                />
              </div>
            </div>
            {this.state.timeFrame === 'SpecificInterval' ? (
              <Grid.Row columns={1} style={{ margin: '1px', padding: '5px 0px' }}>
                <Grid.Column>
                  <RangePicker
                    style={{ width: 'inherit', marginBottom: '1rem' }}
                    defaultValue={this.state.timeInterval}
                    disabledDate={this.disabledDate}
                    onOk={this.setInterval}
                    showTime={{
                      hideDisabledOptions: true,
                      defaultValue: [moment('00:00:00.000', 'HH:mm:ss.SSS'), moment('11:59:59.000', 'HH:mm:ss.SSS')]
                    }}
                    format='YYYY-MM-DD HH:mm:ss.SSS'
                  />
                </Grid.Column>
              </Grid.Row>
            ) : null}
          </div>
        </div>

        <div
          style={{
            ...footerPanelStyle,
            zIndex: 100,
            marginLeft: '-0.5rem',
            marginRight: '-0.5rem',
            marginBottom: '-0.5rem',
            marginTop: 'auto',
            width: 'calc(100% + 1rem)',
            flexShrink: 0
          }}
        >
          <Grid.Row
            columns={3}
            style={{
              marginBottom: 0,
              paddingTop: '0px',
              marginTop: '0px'
            }}
          >
            <Grid.Column width={16} style={{ textAlign: 'right', paddingBottom: '8px' }}>
              <span style={{ fontSize: '11px', color: '#64748b' }}>Last query run: {lastQueryRunLabel}</span>
            </Grid.Column>
            <Grid.Column width={16} style={{ textAlign: 'center' }}>
              <div className='grid w-full gap-4 md:grid-cols-4'>
                <div className='flex flex-col items-center gap-2'>
                  <div className='flex items-center justify-center gap-2'>
                    <Button disabled={isGetDataDisabled} onClick={() => this.handleGetData()}>
                      Get Data
                    </Button>
                    <QuestionTooltip>{tooltipConstants.GET_DATA_BUTTON}</QuestionTooltip>
                  </div>
                  {isGetDataDisabled ? (
                    <span style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.35, maxWidth: '220px' }}>
                      {getDataDisabledReason}
                    </span>
                  ) : (
                    <span style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.35, maxWidth: '220px' }}>
                      Run query with current filters.
                    </span>
                  )}
                </div>
                <div className='flex flex-col items-center gap-2'>
                  <div className='flex items-center justify-center gap-2'>
                    <Button
                      variant='secondary'
                      disabled={!this.state.isApiLoading}
                      onClick={this.handleCancelApiRequest}
                      title='Cancel the current API request'
                    >
                      Cancel
                    </Button>
                  </div>
                  <span style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.35, maxWidth: '220px' }}>
                    {this.state.isApiLoading ? 'Request in progress' : 'No active request'}
                  </span>
                </div>
                <div className='flex flex-col items-center gap-2'>
                  <div className='flex items-center justify-center gap-2'>
                    <Button variant='secondary' disabled={isCsvDisabled} onClick={this.onDownloadCSV}>
                      Download CSV
                    </Button>
                    <QuestionTooltip>{tooltipConstants.DOWNLOAD_CSV_BUTTON}</QuestionTooltip>
                  </div>
                  {isCsvDisabled ? (
                    <span style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.35, maxWidth: '220px' }}>
                      {csvDisabledReason}
                    </span>
                  ) : (
                    <span style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.35, maxWidth: '220px' }}>
                      Export current query results as CSV.
                    </span>
                  )}
                </div>
                <div className='flex flex-col items-center gap-2'>
                  <div className='flex items-center justify-center gap-2'>
                    <Button variant='secondary' onClick={this.onClearFilter}>
                      Clear Filters
                    </Button>
                    <QuestionTooltip>{tooltipConstants.CLEAR_FILTER_BUTTON}</QuestionTooltip>
                  </div>
                  <span style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.35, maxWidth: '220px' }}>
                    Reset all filters and thresholds to defaults.
                  </span>
                </div>
              </div>
            </Grid.Column>
          </Grid.Row>
        </div>
      </Grid>
    )
  }
}

QueryFilters.propTypes = {
  queryViewFilterConditions: PropTypes.object,
  queryThreshold: PropTypes.number,
  queryTimeFrame: PropTypes.string,
  queryTimeZone: PropTypes.string,
  csvFlag: PropTypes.bool,
  vendor: PropTypes.string,
  region: PropTypes.string,
  technology: PropTypes.string,
  only5gSAReducer: PropTypes.bool,
  set5gSAonlyValue: PropTypes.func,
  updateView: PropTypes.func,
  checkCPNIDialog: PropTypes.func,
  setNoSipValue: PropTypes.func,
  setOnly911Calls: PropTypes.func,
  only911CallsReducer: PropTypes.bool,
  noSipValueReducer: PropTypes.bool,
  sipValueReducer: PropTypes.bool,
  failureRecordReducer: PropTypes.bool,
  rootOnlyDeviceReducer: PropTypes.bool,
  setSipValue: PropTypes.func,
  fwaDataReducer: PropTypes.bool,
  setFwaValue: PropTypes.func,
  setFailureRecord: PropTypes.func,
  setRootOnlyDevice: PropTypes.func,
  carrierKeyPolygon: PropTypes.object,
  setQueryConfigurations: PropTypes.func,
  setQueryFilterConditions: PropTypes.func,
  SetresetToStandardView: PropTypes.func,
  setFilterFlag: PropTypes.func,
  setCSVFlag: PropTypes.func,
  currentView: PropTypes.object,
  showQueryData: PropTypes.bool,
  additionalColumns: PropTypes.array,
  additionalColumnsOptions: PropTypes.array,
  queryAdditionalColumnsTotal: PropTypes.array,
  queryDefaultColumnsTotal: PropTypes.array,
  onAdditionalColumnsChange: PropTypes.func,
  disableGetData: PropTypes.func,
  isPreFilterApplied: PropTypes.bool,
  setGoToFlag: PropTypes.func,
  queryTimeInterval: PropTypes.array,
  resetToStandardView: PropTypes.bool,
  setChartType: PropTypes.func,
  setQueryOnClearFilter: PropTypes.func,
  viewName: PropTypes.string,
  csvQueryThreshold: PropTypes.number,
  callLocationFeatureFlag: PropTypes.bool,
  setRegion: PropTypes.func,
  setDoubleClickValue: PropTypes.func,
  mobileNoDoubleClickValue: PropTypes.bool,
  geoLocationValue: PropTypes.string,

  // ADD THESE ENFORCEMENT PROPTYPES FOR THE JOURNEY FEATURE:
  journeyEstimatedLocationData: PropTypes.array,
  journeyRawColumns: PropTypes.array,
  journeySubscriberKpiFields: PropTypes.array,
  onJourneyKpiFieldsChange: PropTypes.func,
  journeyPlayIndex: PropTypes.number,
  onJourneyIndexChange: PropTypes.func,
  on4GSectorLayerToggle: PropTypes.func,
  on5GSectorLayerToggle: PropTypes.func,
  onJourneyClose: PropTypes.func,
  journeyResetToken: PropTypes.number
}

const mapStateToProps = (state) => {
  return {
    queryTimeZone: state.QueryReducer.queryTimeZone,
    simpleQueryConditionsDraft: state.QueryReducer.simpleQueryConditionsDraft,
    queryTimeInterval: state.QueryReducer.queryTimeInterval,
    resetToStandardView: state.UserReducer.resetToStandardView,
    isPreFilterApplied: state.QueryReducer.isPreFilterApplied,
    mobileNoDoubleClickValue: state.QueryReducer.mobileNoDoubleClickValue,
    queryAdditionalColumnsTotal: state.QueryReducer.queryAdditionalColumnsTotal,
    queryDefaultColumnsTotal: state.QueryReducer.queryDefaultColumnsTotal
  }
}
const mapDispatchToProps = (dispatch) => {
  return {
    setQueryFilters: (payload) => dispatch(setQueryFilters(payload)),
    setQueryOnClearFilter: (flag) => dispatch(setQueryOnClearFilter(flag)),
    setFilterFlag: (flag) => dispatch(setFilterFlag(flag)),
    setQueryColumns: (columns) => dispatch(setQueryColumns(columns)),
    setQueryConfigurations: (payload) => dispatch(setQueryConfigurations(payload)),
    setSimpleQueryConditionsDraft: (conditions) => dispatch(setSimpleQueryConditionsDraft(conditions)),
    SetresetToStandardView: (payload) => dispatch(SetresetToStandardView(payload)),
    setChartType: (chartType) => dispatch(setChartType(chartType)),
    setGoToFlag: (flag) => dispatch(setGoToFlag(flag)),
    setRegion: (data) =>
      dispatch({
        type: SETDEFAULTREGION,
        payload: data
      }),
    setDoubleClickValue: (data) => dispatch(setDoubleClickValue(data))
  }
}
export default withRouter(connect(mapStateToProps, mapDispatchToProps)(QueryFilters))

