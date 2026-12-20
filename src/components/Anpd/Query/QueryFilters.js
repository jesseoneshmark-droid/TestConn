import React, { Component, Fragment } from 'react'
import PropTypes from 'prop-types'
import { Grid, Message } from 'semantic-ui-react'
import { connect } from 'react-redux'
import { DatePicker } from 'antd'
import moment from 'moment'
import axios from 'axios'
import exportFromJSON from 'export-from-json'
import { ANPDQueryFilterConfig } from '../../../config/QuickFilters'
import { hostName, ssl } from '../../../config/Config'
import {
  setQueryFilters,
  setQueryFilterConditions,
  setChartType,
  setQueryColumns,
  setQueryConfigurations,
  setFilterFlag,
  setQueryOnClearFilter,
  setFailureRecords,
  setSipValue,
  setNoSipValue,
  setFwaValue,
  setSimpleQueryConditionsDraft,
  setGoToFlag,
  setAdditionalColumns,
  setANPDDoubleClickValue,
  setANPDQueryRegionList
} from '../../../store/actions/QueryActions'
import { SetresetToStandardView } from '../../../store/actions/UserActions'
import { jsonToQueryString } from '../../../Utils/QueryUtils'
import { getStartAndEndTime, regExpreesionPatternCheck } from '../../../Utils/CommonUtils'
import { getIsGsamDataAllowed } from '../../../Utils/UserDataRoleUtil'
import { fetchQueryTableData, fetchANPDDropdownVal, fetchMarketData } from '../../../api/actions.js'
import { API_Config } from '../../../config/APIConfig'
import { getCookie } from '../../../Utils/http_utils'
import {
  maxRecordsLength,
  hourlyDateLimit,
  failurehourlyDateLimit,
  WLIhourlyDateLimit,
  tooltipConstants,
  gotoConstants,
  AMFDrillDownKPI
} from '../../../Constants'
import { timeOptions, timeForWLIOptions, timeZoneOptions } from './utils/constants'
import * as _ from 'lodash'
import { QuestionTooltip } from 'components/ui/Tooltip'
import { Input } from 'components/ui/Input'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { Label } from 'components/ui/Label'
import { Select } from 'components/ui/Select'
import { Checkbox } from 'components/ui/Checkbox'
import { CheckboxLabel } from 'components/ui/CheckboxLabel'
import { Button } from 'components/ui/Button'
import { TreeSelect } from 'components/ui/TreeSelect'
import CellSiteSearch from '../../QueryScreen/CellSiteSearch'
import ColoredInput from '../../QueryScreen/ColoredInput'
import { getCSVMaxRecords } from '../../QueryScreen/QueryAdditionalColumnsModal'

const validateMarketField5G = RegExp(/^([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+|\*)\.+([\0-9]+(|[,]{1}))/)
// const specChar = new RegExp(/[~`!#$%\^&+=\-\[\]\\',;/{}|\\":<>\?]/)
const { RangePicker } = DatePicker

export class QueryFilters extends Component {
  constructor(props) {
    super(props)
    this.state = {
      conditions: this.props.queryViewFilterConditions,
      additionalColumns: this.props.queryAdditionalColumns,
      thresholdValues: this.props.queryThreshold,
      threshold: this.props.queryThreshold || 5000,
      csvThreshold: this.props.csvQueryThreshold || 500000,
      timeFrame: this.props.queryTimeFrame || 'last60min',
      timeZone: this.props.queryTimeZone,
      timeInterval: [],
      disableGetData: true,
      errormsg: '',
      buttonDisable: true,
      count: '',
      selectedValue: '',
      failurRecordValue: false,
      sipValue: false,
      noSipValue: false,
      fwaChecked: false,
      sipErrmsg: '',
      systemCategoryDD: [],
      ranCategoryDD: [],
      eventCategoryDD: [],
      regionDD: [],
      regionFullList: this.props.anpdQueryRegionList,
      disableWildCardfields: false,
      disablecarrierkeyfields: false,
      validationMsg5G: '',
      timeFrameOptions:
        window.sessionStorage.getItem('region') === 'WLI_MNI' || window.sessionStorage.getItem('region') === 'WLI_Ecds'
          ? timeForWLIOptions
          : timeOptions,
      smf_Flag: false,
      loading: false,
      MarketOptions: [], // Market dropdown options from API
      selectedMarkets: [], // Selected market values
      allMarketsData: {} // Store all markets data grouped by region
    }
  }
  anpdDDEmptyCheck = ['RAN_Procedure_Category', 'Event_Category', 'System_Procedure_Category', 'SMF_Procedure_Category']

  static DATASOURCE_DROPDOWN_RULES = {
    AMF: ['System_Procedure_Category', 'Event_Category'],
    GNB: ['System_Procedure_Category', 'Event_Category', 'RAN_Procedure_Category'],
    SMF: ['System_Procedure_Category', 'SMF_Procedure_Category'],
    AMFGNB: ['System_Procedure_Category', 'RAN_Procedure_Category'],
    SMFGNB: ['System_Procedure_Category', 'RAN_Procedure_Category', 'SMF_Procedure_Category']
  }

  static DATASOURCE_FILTER_FIELDS = [
    'System_Procedure_Category',
    'Event_Category',
    'RAN_Procedure_Category',
    'SMF_Procedure_Category'
  ]

  mergeRegionOptions = (...regionLists) => {
    const mergedOptions = new Map()

    regionLists
      .flat()
      .filter(Boolean)
      .forEach((option) => {
        const optionKey = `${option?.value || ''}|${option?.label || ''}`
        if (!mergedOptions.has(optionKey)) {
          mergedOptions.set(optionKey, option)
        }
      })

    return Array.from(mergedOptions.values())
  }

  buildRegionFullList = (regionFullList = {}) => {
    const amfRegions = regionFullList.AMF || []
    const gnbRegions = regionFullList.GNB || []
    const smfRegions = regionFullList.SMF || []

    return {
      AMF: amfRegions,
      GNB: gnbRegions,
      AMFGNB: regionFullList.AMFGNB?.length ? regionFullList.AMFGNB : this.mergeRegionOptions(amfRegions, gnbRegions),
      SMF: smfRegions,
      SMFGNB: regionFullList.SMFGNB?.length ? regionFullList.SMFGNB : this.mergeRegionOptions(smfRegions, gnbRegions)
    }
  }

  getResolvedDataSourceSelections = (conditions = {}) => {
    const explicitSelections = conditions?.dataSourceSelections
    if (Array.isArray(explicitSelections) && explicitSelections.length > 0) {
      return explicitSelections.filter((source) => source !== null && source !== undefined && source !== '')
    }

    const legacyStringValue = conditions?.dataSource
    if (typeof legacyStringValue === 'string' && legacyStringValue.trim() !== '') {
      return [legacyStringValue]
    }

    if (Array.isArray(legacyStringValue) && legacyStringValue.length > 0) {
      return legacyStringValue.filter((source) => source !== null && source !== undefined && source !== '')
    }

    return ['AMF']
  }

  getViewConditions = (currentView = this.props.currentView, fallbackConditions = this.props.queryViewFilterConditions) => {
    const candidates = [
      currentView?.conditions,
      currentView?.view?.conditions,
      fallbackConditions,
      currentView?.view,
      currentView
    ]

    for (const candidate of candidates) {
      if (candidate && typeof candidate === 'object' && !Array.isArray(candidate) && Object.keys(candidate).length > 0) {
        if (candidate.dataSourceSelections || candidate.dataSource || candidate.Region || candidate.RegionName) {
          return candidate
        }
      }
    }

    return {}
  }

  normalizeConditionsDataSources = (conditions = {}) => {
    const normalizedConditions = { ...(conditions || {}) }

    QueryFilters.DATASOURCE_FILTER_FIELDS.forEach((fieldId) => {
      const fieldValue = normalizedConditions[fieldId]
      if (Array.isArray(fieldValue)) {
        normalizedConditions[fieldId] = fieldValue.filter((value) => value !== null && value !== undefined && value !== '')
      } else if (fieldValue !== null && fieldValue !== undefined && fieldValue !== '') {
        normalizedConditions[fieldId] = [fieldValue]
      }
    })

    const sourceScopedEventCategory = normalizedConditions?.Event_Category_By_Source
    if (sourceScopedEventCategory && typeof sourceScopedEventCategory === 'object' && !Array.isArray(sourceScopedEventCategory)) {
      normalizedConditions.Event_Category_By_Source = Object.keys(sourceScopedEventCategory).reduce((acc, source) => {
        const sourceValue = sourceScopedEventCategory[source]
        if (Array.isArray(sourceValue)) {
          acc[source] = sourceValue.filter((value) => value !== null && value !== undefined && value !== '')
        } else if (sourceValue !== null && sourceValue !== undefined && sourceValue !== '') {
          acc[source] = [sourceValue]
        } else {
          acc[source] = []
        }
        return acc
      }, {})
    }

    const normalizedSelections = this.getResolvedDataSourceSelections(normalizedConditions)
    const fallbackDataSource = normalizedSelections[0] || 'AMF'
    normalizedConditions.dataSourceSelections = normalizedSelections
    normalizedConditions.dataSource = fallbackDataSource
    return normalizedConditions
  }

  syncRegionLists = (regionFullList = {}) => {
    if (!regionFullList || Object.keys(regionFullList).length === 0) {
      return
    }

    const mergedRegionFullList = this.buildRegionFullList(regionFullList)
    const activeDataSource =
      this.state.conditions?.dataSource || this.props.currentView?.conditions?.dataSource || 'AMF'
    const activeRegionOptions = mergedRegionFullList[activeDataSource] || []
    const hasRegionListChanged = !_.isEqual(this.state.regionFullList, mergedRegionFullList)
    const hasRegionOptionsChanged = !_.isEqual(this.state.regionDD, activeRegionOptions)

    if (!hasRegionListChanged && !hasRegionOptionsChanged) {
      return
    }

    this.setState(
      {
        regionFullList: mergedRegionFullList,
        regionDD: activeRegionOptions
      },
      () => {
        if (!_.isEqual(this.props.anpdQueryRegionList, mergedRegionFullList)) {
          this.props.setANPDQueryRegionList(mergedRegionFullList)
        }
        this.props.setDSOptions(activeRegionOptions)
      }
    )
  }

  syncRegionListsFromProps = () => {
    if (this.props.anpdRegionFullAllDSList && Object.keys(this.props.anpdRegionFullAllDSList).length > 0) {
      this.syncRegionLists(this.props.anpdRegionFullAllDSList)
    }
  }

  UNSAFE_componentWillMount() {
    delete this.props.simpleQueryConditionsDraft.Event_Category
    if (Object.keys(this.props.simpleQueryConditionsDraft).length !== 0) {
      const normalizedDraftConditions = this.normalizeConditionsDataSources(this.props.simpleQueryConditionsDraft)
      this.setState({ conditions: normalizedDraftConditions })
    } else {
      const currentViewConditions = this.getViewConditions(this.props.currentView, this.props.queryViewFilterConditions)
      const hasCurrentViewConditions = Object.keys(currentViewConditions).length > 0
      const normalizedViewConditions = this.normalizeConditionsDataSources(currentViewConditions)
      const regionName =
        currentViewConditions?.Region || currentViewConditions?.region || this.props.currentView?.conditions?.Region || localStorage.getItem('region') || 'upny'
      const sourceSelectionsFromView = hasCurrentViewConditions ? normalizedViewConditions.dataSourceSelections : []
      const sourceName = hasCurrentViewConditions
        ? normalizedViewConditions.dataSource
        : localStorage.getItem('datasource') || 'AMF'
      const sourceSelections =
        Array.isArray(sourceSelectionsFromView) && sourceSelectionsFromView.length > 0
          ? sourceSelectionsFromView
          : [sourceName]
      const primaryDataSource = sourceSelections[0] || 'AMF'
      if (_.isEmpty(this.props.currentView) || this.props.currentView) {
        this.props.updateView('conditions', {
          dataSource: primaryDataSource,
          dataSourceSelections: sourceSelections,
          Region: regionName
        })
        this.setState({
          conditions: { dataSource: primaryDataSource, dataSourceSelections: sourceSelections, Region: regionName },
          disableGetData: false
        })
      } else {
        this.setState({ conditions: normalizedViewConditions, disableGetData: false })
      }
    }
    this.setFilterConfig()
    this.setSpecificInterval()
  }

  componentDidMount() {
    const savedViewConditions = this.getViewConditions(this.props.currentView, this.props.queryViewFilterConditions)
    if (Object.keys(this.props.queryViewFilterConditions).length > 0 || Object.keys(savedViewConditions).length > 0) {
      const sourceConditions = Object.keys(savedViewConditions).length > 0 ? savedViewConditions : this.props.queryViewFilterConditions
      const normalizedQueryViewConditions = this.normalizeConditionsDataSources(sourceConditions)
      // console.log(this.props.queryViewFilterConditions)
      if (
        normalizedQueryViewConditions?.dataSource !== '' ||
        this.props?.queryViewFilterConditions?.Region !== ''
      ) {
        this.setState({ conditions: normalizedQueryViewConditions })
      } else {
        const normalizedCurrentViewConditions = this.normalizeConditionsDataSources(this.props?.currentView?.conditions || {})
        this.setState({ conditions: normalizedCurrentViewConditions })
      }
    }
    // Restore selectedMarkets from view if available
    if (this.props.currentView?.selectedMarkets && this.props.currentView.selectedMarkets.length > 0) {
      this.setState({ selectedMarkets: this.props.currentView.selectedMarkets })
    }
    //this.props.setQueryFilterConditions(this.state.conditions)
    //this.setDDValuesFromAPI('Region')
    this.syncRegionListsFromProps()
    this.fetchAndSetMarkets()
    const initialSelectedSources = this.getSelectedDataSources(this.state.conditions)
    this.props.setDDValuesFromAPI('System_Procedure_Category')
    //uncomment below line after enabling gNB datasource
    this.props.setDDValuesFromAPI('RAN_Procedure_Category')
    this.props.setDDValuesFromAPI('SMF_Procedure_Category')
    this.props.setDDValuesFromAPI('Event_Category', initialSelectedSources)
    if (this.props.queryAdditionalColumns.length !== 0) {
      const x = this.props.queryAdditionalColumns.length
      if (x <= 50 && this.state.threshold > 50000) {
        this.setState({ threshold: 50000 })
      } else if (x > 50 && x <= 100 && this.state.threshold > 20000) {
        this.setState({ threshold: 20000 })
      } else if (x > 100 && x <= 500 && this.state.threshold > 10000) {
        this.setState({ threshold: 10000 })
      } else if (x > 500 && x <= 1000 && this.state.threshold > 7000) {
        this.setState({ threshold: 7000 })
      } else if (x > 1000 && x <= 1400 && this.state.threshold > 5000) {
        this.setState({ threshold: 5000 })
      } else if (x > 1400 && this.state.threshold > 1000) {
        this.setState({ threshold: 1000 })
      }
      this.checkCSVThreshold()
    }
    if (localStorage.getItem('selectedRegionDoubleClick') && localStorage.getItem('DoubleClickMobileNumber')) {
      this.props.setANPDDoubleClickValue(false)
    }

    if (localStorage.getItem('gotoStoreANPD')) {
      const inputCondition = JSON.parse(localStorage.getItem('gotoStoreANPD'))
      const checkIfDUIsValid = inputCondition?.mktGnbDuSectorCarrier?.split('.')[2]
      localStorage.removeItem('gotoStoreANPD')
      this.props.setGoToFlag(true)
      if (checkIfDUIsValid !== '*') {
        this.onChangeFilters('GNB', 'dataSource')
      } else {
        if (inputCondition?.dataSource) {
          this.onChangeFilters(inputCondition.dataSource, 'dataSource')
        } else {
          this.onChangeFilters('AMF', 'dataSource')
        }
      }
      setTimeout(() => {
        this.setState({
          conditions: {
            ...inputCondition,
            dataSource: checkIfDUIsValid !== '*' ? 'GNB' : inputCondition?.dataSource || 'AMF'
          },
          disableGetData: false
        })
        this.props.setQueryFilterConditions(inputCondition)
        this.props.updateView('conditions', inputCondition)

        const regionName = localStorage.getItem('region') || inputCondition?.Region || 'upny'
        this.onChangeFilters(regionName, 'Region')
        this.onChangeFilters(inputCondition.mktGnbDuSectorCarrier, 'mktGnbDuSectorCarrier')
        //this.onSubmit()
        this.props.setGoToFlag(false)
      }, 1000)
    }
    this.setSpecificInterval()
    if (this.props?.viewName === '' || this.props?.viewName === undefined) {
      this.setChartgotoData()
    }
    if (localStorage.getItem('QuerySectorDetails_anpd')) {
      this.setState({ loading: true })
      const inputCondition = JSON.parse(localStorage.getItem('QuerySectorDetails_anpd'))
      localStorage.removeItem('QuerySectorDetails_anpd')
      this.props.setGoToFlag(true)
      const homeGotoKPI = localStorage.getItem('kpiQueryDrillDown_anpd')
      localStorage.removeItem('kpiQueryDrillDown_anpd')
      if (!AMFDrillDownKPI.includes(homeGotoKPI)) {
        this.onChangeFilters('GNB', 'dataSource')
      } else {
        this.onChangeFilters('AMF', 'dataSource')
      }
      setTimeout(() => {
        this.setState({
          conditions: { ...inputCondition, dataSource: !AMFDrillDownKPI.includes(homeGotoKPI) ? 'GNB' : 'AMF' },
          disableGetData: false
        })
        this.props.setQueryFilterConditions(inputCondition)
        this.props.updateView('conditions', inputCondition)
        const regionName = localStorage.getItem('region') || 'upny'
        this.onChangeFilters(regionName, 'Region') //upny Region
        this.props.setGoToFlag(false)
        this.setState({ loading: false })
      }, 2000)
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (
      prevProps.anpdMobileNoDoubleCLick !== this.props.anpdMobileNoDoubleCLick &&
      localStorage.getItem('selectedRegionDoubleClick') &&
      localStorage.getItem('DoubleClickMobileNumber')
    ) {
      this.onClearFilter()
      const setMobileNODoubleData = JSON.parse(localStorage.getItem('DoubleClickMobileNumber'))
      const setRegionFromLocal = localStorage.getItem('selectedRegionDoubleClick') || 'upny'
      const setSelectedDataSource = localStorage.getItem('selectedDataSource')
      setTimeout(() => {
        const [firstKeyValue, SSKeyValue] = Object.entries(setMobileNODoubleData)[0]
        const newObject = { [firstKeyValue]: SSKeyValue }
        this.setState({
          conditions: newObject,
          disableGetData: false
        })
        this.props.updateView('conditions', newObject)
        this.onChangeFilters(setSelectedDataSource, 'dataSource')
        localStorage.removeItem('DoubleClickMobileNumber')
        localStorage.removeItem('selectedRegionDoubleClick')
        localStorage.removeItem('selectedDataSource')
        this.props.setANPDDoubleClickValue(false)
        this.onChangeFilters(setRegionFromLocal, 'Region') //upny Region
      }, 3000)
    }

    if (prevProps.queryAdditionalColumns !== this.props.queryAdditionalColumns) {
      const x = this.props.queryAdditionalColumns.length
      if (x <= 50 && this.state.threshold > 50000) {
        this.setState({ threshold: 50000 })
      } else if (x > 50 && x <= 100 && this.state.threshold > 20000) {
        this.setState({ threshold: 20000 })
      } else if (x > 100 && x <= 500 && this.state.threshold > 10000) {
        this.setState({ threshold: 10000 })
      } else if (x > 500 && x <= 1000 && this.state.threshold > 7000) {
        this.setState({ threshold: 7000 })
      } else if (x > 1000 && x <= 1400 && this.state.threshold > 5000) {
        this.setState({ threshold: 5000 })
      } else if (x > 1400 && this.state.threshold > 1000) {
        this.setState({ threshold: 1000 })
      }
      this.checkCSVThreshold()
    }
    if (
      prevProps.queryViewFilterConditions !== this.props.queryViewFilterConditions &&
      localStorage.getItem('gotoStoreANPD') === null
    ) {
      if (Object.keys(this.props.queryViewFilterConditions).length > 0) {
        const hasCurrentViewConditions = Object.keys(this.props?.currentView?.conditions || {}).length > 0
        const sourceConditions = hasCurrentViewConditions
          ? this.props.currentView.conditions
          : this.props.queryViewFilterConditions
        const normalizedQueryViewConditions = this.normalizeConditionsDataSources(sourceConditions)
        this.setState({ conditions: normalizedQueryViewConditions, disableGetData: false })
      } else {
        this.setState({ conditions: {}, disableGetData: true })
      }
    }
    if (prevProps.queryThreshold !== this.props.queryThreshold) {
      this.setState({ threshold: this.props.queryThreshold })
    }
    if (prevProps.anpdRegionFullAllDSList !== this.props.anpdRegionFullAllDSList) {
      this.syncRegionListsFromProps()
    }
    if (prevProps.queryTimeFrame !== this.props.queryTimeFrame) {
      this.setState({ timeFrame: this.props.queryTimeFrame }, () => {
        this.setSpecificInterval()
      })
    }

    if (
      prevProps.queryTimeInterval !== this.props.queryTimeInterval ||
      prevProps?.currentView?.timeInterval !== this.props?.currentView?.timeInterval
    ) {
      this.setSpecificInterval()
    }
    if (prevProps.vendor !== this.props.vendor) {
      this.setFilterConfig()
    }
    if (prevProps.region !== this.props.region) {
      this.onClearFilter()
      this.setState({
        timeZone: 'US/Central',
        timeFrame: 'last60min',
        timeFrameOptions:
          this.props.region === 'WLI_MNI' || this.props.region === 'WLI_Ecds' ? timeForWLIOptions : timeOptions
      })
    }
    if (this.props.resetToStandardView) {
      this.onClearFilter()
      this.props.setChartType([])
    }
    if (prevProps.newViewLoaded !== this.props.newViewLoaded && this.props.newViewLoaded) {
      //const regionOptionView = []
      const getDataSource = this.state.conditions.dataSource
      // this.getANPDRegionFromDS().then((res) => {
      //   res.forEach((data) => {
      //     regionOptionView.push({ value: data.value, label: data.region })
      //   })
      //   this.setState({ regionDD: regionOptionView })
      // })
      if (getDataSource) {
        if (_.isEmpty(this.state.regionFullList[getDataSource])) {
          this.setState({ regionDD: this.state.regionFullList[getDataSource] })
        }
      }
    }
    const prevSavedViewConditions = this.getViewConditions(prevProps.currentView, prevProps.queryViewFilterConditions)
    const nextSavedViewConditions = this.getViewConditions(this.props.currentView, this.props.queryViewFilterConditions)
    if (
      prevSavedViewConditions !== nextSavedViewConditions &&
      Object.keys(nextSavedViewConditions).length > 0
    ) {
      const normalizedCurrentViewConditions = this.normalizeConditionsDataSources(nextSavedViewConditions)
      if (Object.keys(normalizedCurrentViewConditions).length > 0) {
        if (normalizedCurrentViewConditions.dataSource === 'SMF' && !this.state.smf_Flag) {
          this.props.setDataSource(normalizedCurrentViewConditions.dataSource)
          this.setState({ smf_Flag: true })
          this.props.setDDValuesFromAPI('SMF_Procedure_Category')
        }
        this.setState({ conditions: normalizedCurrentViewConditions, disableGetData: false })
      }
      // Restore selectedMarkets from view when view changes
      if (this.props.currentView?.selectedMarkets && this.props.currentView.selectedMarkets.length > 0) {
        this.setState({ selectedMarkets: this.props.currentView.selectedMarkets })
      } else {
        this.setState({ selectedMarkets: [] })
      }
      if (localStorage.getItem('chartGotoMarket') && localStorage.getItem('chartGotoNetwork')) {
        const getCondition = {}
        const gotoObj = JSON.parse(localStorage.getItem('chartGotoMarket'))
        const inputCondition = {
          ...this.props?.currentView?.conditions,
          dataSource: gotoObj.DU ? 'GNB' : 'AMF',
          mktGnbDuSectorCarrier: gotoObj.market + '.' + (gotoObj.gNB || '*') + '.' + (gotoObj.DU || '*') + '.*.*'
        }
        if (inputCondition !== null) {
          getCondition.mktGnbDuSectorCarrier = inputCondition.mktGnbDuSectorCarrier
        }
        this.setState({ conditions: inputCondition })
        this.props.setQueryFilterConditions(inputCondition)
        localStorage.removeItem('chartGotoMarket'), localStorage.removeItem('chartGotoNetwork')
        this.props.setRegion(inputCondition?.Region)
        this.props.setDataSource(inputCondition?.dataSource)
        this.props.updateView('conditions', inputCondition)
        this.props.setGoToFlag(true)
        setTimeout(() => {
          //this.onSubmit()
          this.props.setGoToFlag(false)
        }, 2000)
      }
    }
    if (
      prevProps.carrierKeyPolygon !== this.props.carrierKeyPolygon &&
      Object.keys(this.props.carrierKeyPolygon).length > 0
    ) {
      // Clear selected markets when carrier keys are committed from Map
      this.setState({ selectedMarkets: [], disablecarrierkeyfields: false, disableWildCardfields: true })
      this.props.updateView('selectedMarkets', [])
      this.onChangeFilters(this.props.carrierKeyPolygon.carrierKey, 'mktGnbDuSectorCarrier')
    }
    if (this.props.showQueryData) {
      this.onSubmit()
      this.props.disableGetData()
    }
    if (prevProps?.currentViewV?.refresh !== this.props?.currentViewV?.refresh) {
      if (this.props?.currentViewV?.refresh !== 'norefresh') {
        // Validate carrier entry limit for ALL refresh intervals
        this.validateCarrierEntryLimitForRefresh()
      } else {
        this.clearCarrierValidation()
      }
    }
  }

  validateCarrierEntryLimitForRefresh = () => {
    const conditions = this.props.queryViewFilterConditions || {}
    const mktGnbEntries = conditions.mktGnbDuSectorCarrier?.split(',').filter((entry) => entry.trim() !== '') || []
    if (mktGnbEntries.length > 8) {
      this.setState({
        ismarketFieldValid: false,
        disableGetData: true,
        validationMsg5G: 'Maximum 8 entries allowed for auto refresh option'
      })
      return false
    }
    return true
  }

  clearCarrierValidation = () => {
    this.setState({
      ismarketFieldValid: true,
      validationMsg5G: ''
    })
  }

  componentWillUnmount() {
    this.props.setSimpleQueryConditionsDraft(this.state.conditions || {})
  }

  validateCarrierEntryLimitFor5min = () => {
    const conditions = this.state.conditions || {}
    const mktGnbEtries = conditions.mktGnbDuSectorCarrier?.split(',').filter((entry) => entry.trim() !== '') || []
    return mktGnbEtries <= 8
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
      if (gotoObj.DU) {
        inputCondition = {
          ...this.props?.currentView?.conditions,
          dataSource: gotoObj.DU ? 'GNB' : 'AMF',
          mktGnbDuSectorCarrier: gotoObj.market + '.' + (gotoObj.gNB || '*') + '.' + (gotoObj.DU || '*') + '.*.*'
        }
      } else {
        inputCondition = {
          ...this.props?.currentView?.conditions,
          dataSource: gotoObj.DU ? 'GNB' : 'AMF',
          mktGnbDuSectorCarrier: gotoObj.market + '.' + (gotoObj.gNB || '*') + '.' + (gotoObj.DU || '*') + '.*.*'
        }
      }
      const getCondition = {}
      if (inputCondition !== null) {
        getCondition.mktGnbDuSectorCarrier = inputCondition?.mktGnbDuSectorCarrier
      }
      this.setState({ conditions: inputCondition })
      this.props.setQueryFilterConditions(inputCondition)
      this.props.updateView('conditions', inputCondition)
      this.props.setRegion(inputCondition?.Region)
      this.props.setDataSource(inputCondition?.dataSource)
      this.props.setGoToFlag(true)
      localStorage.removeItem('chartGotoMarket'), localStorage.removeItem('chartGotoNetwork')
      setTimeout(() => {
        //this.onSubmit()
        this.props.setGoToFlag(false)
      }, 2000)
    }
  }

  setSpecificInterval = () => {
    const sourceInterval =
      Array.isArray(this.props?.queryTimeInterval) && this.props.queryTimeInterval.length === 2
        ? this.props.queryTimeInterval
        : this.props?.currentView?.timeInterval
    const normalizedInterval = this.normalizeTimeInterval(sourceInterval)
    this.setState({ timeInterval: normalizedInterval })
  }

  normalizeTimeInterval = (interval) => {
    if (!Array.isArray(interval) || interval.length !== 2) {
      return []
    }

    const startTime = moment(interval[0])
    const endTime = moment(interval[1])
    if (!startTime.isValid() || !endTime.isValid()) {
      return []
    }

    return [startTime, endTime]
  }

  isSpecificIntervalTimeFrame = () => {
    return (this.state.timeFrame || '').toLowerCase() === 'specificinterval'
  }

  setFilterConfig = () => {
    this.setState({ filterConfig: ANPDQueryFilterConfig, disableGetData: false })
  }

  validatePatternOnChange(val, validateMarketField) {
    const screenName = gotoConstants.ANPDQUERY
    if (regExpreesionPatternCheck(screenName, val, validateMarketField, '5G')) {
      return true
    } else {
      return false
    }
  }

  getSelectedDataSources = (conditions = this.state.conditions) => {
    return this.getResolvedDataSourceSelections(conditions || {})
  }

  getSelectedEventCategoryValues = () => {
    const eventCategories = this.state.conditions?.Event_Category
    if (Array.isArray(eventCategories)) {
      return eventCategories.map((value) => String(value))
    }
    return eventCategories !== null && eventCategories !== undefined && eventCategories !== ''
      ? [String(eventCategories)]
      : []
  }

  EVENT_CATEGORY_KEY_DELIMITER = '::'

  getEventCategorySelectionMap = (conditions = this.state.conditions) => {
    const map = conditions?.Event_Category_By_Source
    if (map && typeof map === 'object' && !Array.isArray(map)) {
      return Object.keys(map).reduce((acc, source) => {
        acc[source] = Array.isArray(map[source]) ? map[source].map((value) => String(value)) : []
        return acc
      }, {})
    }

    return {}
  }

  getEventCategoryTreeSelectedValues = (eventCategoryGroups = []) => {
    const selectionMap = this.getEventCategorySelectionMap()
    const hasMap = Object.keys(selectionMap).length > 0

    if (hasMap) {
      return eventCategoryGroups.flatMap((group) => {
        const source = String(group.value || group.label || '')
        const selectedValues = selectionMap[source] || []
        return selectedValues.map((value) => `${source}${this.EVENT_CATEGORY_KEY_DELIMITER}${String(value)}`)
      })
    }

    // Backward compatibility for old views that store only flat Event_Category.
    const selectedFlatValues = this.getSelectedEventCategoryValues()
    return eventCategoryGroups.flatMap((group) => {
      const source = String(group.value || group.label || '')
      return (group.options || [])
        .map((option) => String(option.value || ''))
        .filter((value) => selectedFlatValues.includes(value))
        .map((value) => `${source}${this.EVENT_CATEGORY_KEY_DELIMITER}${value}`)
    })
  }

  parseEventCategoryTreeSelection = (selectedTreeValues = []) => {
    const eventCategoryBySource = {}

    selectedTreeValues.forEach((entry) => {
      const [source, value] = String(entry).split(this.EVENT_CATEGORY_KEY_DELIMITER)
      if (!source || value === undefined || value === '') {
        return
      }
      if (!eventCategoryBySource[source]) {
        eventCategoryBySource[source] = []
      }
      eventCategoryBySource[source].push(String(value))
    })

    Object.keys(eventCategoryBySource).forEach((source) => {
      eventCategoryBySource[source] = [...new Set(eventCategoryBySource[source])]
    })

    const flatEventCategories = [...new Set(Object.values(eventCategoryBySource).flat())]
    return {
      eventCategoryBySource,
      flatEventCategories
    }
  }

  buildEventCategoryHierarchy = (eventCategoryGroups = []) => {
    return eventCategoryGroups.map((group, groupIndex) => ({
      id: `${group.value || group.label || 'group'}-${groupIndex}`,
      label: String(group.label || group.value || `Source ${groupIndex + 1}`),
      value: (group.options || []).map((option, optionIndex) => ({
        id: `${group.value || group.label || 'group'}-${option.value || option.label || optionIndex}`,
        label: String(option.label || option.value || ''),
        value: `${String(group.value || group.label || `group-${groupIndex}`)}${this.EVENT_CATEGORY_KEY_DELIMITER}${String(option.value || '')}`,
        parentId: String(group.value || group.label || `group-${groupIndex}`)
      }))
    }))
  }

  isDatasourceDependentDropdown = (fieldId) => {
    return QueryFilters.DATASOURCE_FILTER_FIELDS.includes(fieldId)
  }

  isDropdownEnabledForSelectedSources = (fieldId, selectedSources = this.getSelectedDataSources()) => {
    if (!this.isDatasourceDependentDropdown(fieldId)) {
      return true
    }

    return selectedSources.some((source) => (QueryFilters.DATASOURCE_DROPDOWN_RULES[source] || []).includes(fieldId))
  }

  pruneUnsupportedFieldsForSelectedSources = (conditions, selectedSources) => {
    const nextConditions = { ...(conditions || {}) }
    QueryFilters.DATASOURCE_FILTER_FIELDS.forEach((fieldId) => {
      if (!this.isDropdownEnabledForSelectedSources(fieldId, selectedSources)) {
        delete nextConditions[fieldId]
      }
    })

    const sourceScopedEventCategory = nextConditions?.Event_Category_By_Source
    if (sourceScopedEventCategory && typeof sourceScopedEventCategory === 'object' && !Array.isArray(sourceScopedEventCategory)) {
      const eventSupportedSources = selectedSources.filter((source) =>
        (QueryFilters.DATASOURCE_DROPDOWN_RULES[source] || []).includes('Event_Category')
      )
      const filteredMap = eventSupportedSources.reduce((acc, source) => {
        const values = Array.isArray(sourceScopedEventCategory[source])
          ? sourceScopedEventCategory[source].map((value) => String(value))
          : []
        if (values.length > 0) {
          acc[source] = values
        }
        return acc
      }, {})

      if (Object.keys(filteredMap).length > 0) {
        nextConditions.Event_Category_By_Source = filteredMap
        nextConditions.Event_Category = [...new Set(Object.values(filteredMap).flat())]
      } else {
        delete nextConditions.Event_Category_By_Source
        delete nextConditions.Event_Category
      }
    }

    return nextConditions
  }

  sanitizeFilterConditionForDataSource = (conditions, source) => {
    const sanitizedCondition = { ...(conditions || {}) }
    const supportedFields = QueryFilters.DATASOURCE_DROPDOWN_RULES[source] || []

    QueryFilters.DATASOURCE_FILTER_FIELDS.forEach((fieldId) => {
      if (!supportedFields.includes(fieldId)) {
        delete sanitizedCondition[fieldId]
      }
    })

    if (supportedFields.includes('Event_Category')) {
      const sourceScopedEventCategory = sanitizedCondition?.Event_Category_By_Source
      if (sourceScopedEventCategory && typeof sourceScopedEventCategory === 'object' && !Array.isArray(sourceScopedEventCategory)) {
        const sourceValues = Array.isArray(sourceScopedEventCategory[source])
          ? sourceScopedEventCategory[source].map((value) => String(value))
          : []
        if (sourceValues.length > 0) {
          sanitizedCondition.Event_Category = sourceValues
        } else {
          delete sanitizedCondition.Event_Category
        }
      }
    }

    delete sanitizedCondition.Event_Category_By_Source

    sanitizedCondition.dataSource = source
    sanitizedCondition.dataSourceSelections = [source]
    return sanitizedCondition
  }

  buildPayloadByDataSource = (basePayload, conditions, selectedSources) => {
    return selectedSources.reduce((acc, source) => {
      acc[source] = {
        ...basePayload,
        dataSource: source,
        filterCondition: this.sanitizeFilterConditionForDataSource(conditions, source)
      }
      return acc
    }, {})
  }

  hasDataSource = (source) => {
    return this.getSelectedDataSources().includes(source)
  }

  // Which datasources each checkbox is applicable to is mapped below, In future if this rules change, we can update this mapping instead of changing the code logic.
  static CHECKBOX_APPLICABILITY = {
    failureRecs: ['AMF', 'GNB', 'AMFGNB', 'SMFGNB'], // Only Failures
    secondaryCellValue: ['GNB', 'AMFGNB', 'SMFGNB'], // Secondary Cell
    isVoNR: ['GNB', 'AMFGNB', 'SMFGNB'], // Only VONR
    onlyNg1: ['GNB', 'AMFGNB', 'SMFGNB'], // Only NG1
    rootFlag: ['AMF', 'GNB', 'AMFGNB', 'SMF', 'SMFGNB'], // Root Only Devices
    fwaFlag: ['AMF', 'GNB', 'AMFGNB', 'SMF', 'SMFGNB'] // Only FWA
  }

  // Returns true if at least one currently-selected DS supports this checkbox
  isCheckboxVisible = (flagKey) => {
    const applicable = QueryFilters.CHECKBOX_APPLICABILITY[flagKey] || []
    return this.getSelectedDataSources().some((ds) => applicable.includes(ds))
  }

  // Returns selected datasources that do NOT support this checkbox (for indicator)
  getInapplicableSources = (flagKey) => {
    const applicable = QueryFilters.CHECKBOX_APPLICABILITY[flagKey] || []
    return this.getSelectedDataSources().filter((ds) => !applicable.includes(ds))
  }

  // Renders a small badge listing which datasources this checkbox is ignored for
  renderApplicabilityBadge = (flagKey) => {
    const inapplicable = this.getInapplicableSources(flagKey)
    if (inapplicable.length === 0) return null
    const applicable = QueryFilters.CHECKBOX_APPLICABILITY[flagKey] || []
    const tip = `Applies to ${applicable.join(', ')} only. Not applicable for ${inapplicable.join(', ')}.`
    return (
      <div className='flex items-center' style={{ marginLeft: '2px' }}>
        <QuestionTooltip>{tip}</QuestionTooltip>
      </div>
    )
  }

  onChangeFilters = (value, id, options = {}) => {
    let conditions = { ...this.state.conditions }
    let normalizedSources = []
    if (id === 'dataSource') {
      const selectedSources = Array.isArray(value) ? value : [value]
      const nonEmptySources = selectedSources.filter((source) => source)
      normalizedSources = nonEmptySources.length > 0 ? nonEmptySources : ['AMF']
      const primaryDataSource = normalizedSources[0]

      conditions.dataSourceSelections = normalizedSources
      conditions.dataSource = primaryDataSource
      conditions = this.pruneUnsupportedFieldsForSelectedSources(conditions, normalizedSources)
    }

    if ((Array.isArray(value) ? value[0] : value) === 'SMF') {
      this.setState({ smf_Flag: true })
    } else if (
      (Array.isArray(value) ? value[0] : value) === 'AMF' ||
      (Array.isArray(value) ? value[0] : value) === 'GNB' ||
      (Array.isArray(value) ? value[0] : value) === 'AMFGNB' ||
      (Array.isArray(value) ? value[0] : value) === 'SMFGNB'
    ) {
      this.setState({ smf_Flag: false })
    }

    if ((Array.isArray(value) ? value[0] : value) !== 'GNB') {
      this.props.updateView('isVONR', false)
      this.props.updateView('onlyNg1', false)
    }

    if (conditions.Region === '') {
      conditions.Region = this.props.currentView?.conditions?.Region || 'upny'
    }
    if (conditions.dataSource === '') {
      conditions.dataSource = this.props.currentView?.conditions?.dataSource || 'AMF'
    }
    if (id !== 'dataSource') {
      conditions[id] = value
    }
    if (id === 'Event_Category') {
      if (options?.eventCategoryBySource && Object.keys(options.eventCategoryBySource).length > 0) {
        conditions.Event_Category_By_Source = options.eventCategoryBySource
      } else {
        delete conditions.Event_Category_By_Source
      }
    }
    // Keep only fields valid for currently-selected datasources.
    if (id === 'dataSource') {
      this.props.regionFullList(this.state.regionFullList)
    }
    // if (value != '') {
    //   conditions[id] = value
    // } else {
    //   delete conditions[id]
    // }
    this.cleanConditions(conditions, this.anpdDDEmptyCheck)
    this.setState({ conditions: conditions }, () => {
      if (
        (this.state.conditions?.Market_5G && this.state.conditions.Market_5G !== '') ||
        (this.state.conditions?.Sector_5G && this.state.conditions.Sector_5G !== '') ||
        (this.state.conditions?.Carrier_5G && this.state.conditions.Carrier_5G !== '') ||
        (this.state.conditions?.gNB && this.state.conditions.gNB !== '') ||
        (this.state.conditions?.DU && this.state.conditions.DU !== '')
      ) {
        this.setState({ disablecarrierkeyfields: true })
      } else if (this.state.conditions?.mktGnbDuSectorCarrier && this.state.conditions.mktGnbDuSectorCarrier !== '') {
        this.setState({ disableWildCardfields: true })
      } else {
        this.setState({ disablecarrierkeyfields: false, disableWildCardfields: false })
      }
    })

    const isEmpty = !Object.values(conditions).some((x) => x !== null && x !== '' && x.length !== 0)
    if (!isEmpty && this.state.disableGetData) {
      this.setState({ disableGetData: false })
    } else if (isEmpty) {
      this.setState({ disableGetData: true })
    }
    if (id === 'mktGnbDuSectorCarrier') {
      // Clear selected markets when carrier key is entered
      if (value && value.toString().trim() !== '' && !options.fromMarkets) {
        this.setState({ selectedMarkets: [] })
        this.props.updateView('selectedMarkets', [])
      }
      if (!_.isEmpty(value)) {
        const isPatternValid = this.validatePatternOnChange(value, validateMarketField5G)
        const isLimitValid = this.validateCarrierEntryLimit(value, id)
        const validationMsg =
          isPatternValid && isLimitValid
            ? ''
            : isPatternValid && !isLimitValid
              ? 'Maximum 8 entries allowed for auto refresh option'
              : 'Pattern is wrong, please retry eg) 300.50.*.*.10 or *.*.*.*.*'
        this.setState({
          ismarketFieldValid: isPatternValid && isLimitValid,
          validationMsg5G: validationMsg
        })
        if (isPatternValid && isLimitValid) {
          const maxRecords = this.props.queryThreshold
          if (!isNaN(maxRecords) && maxRecords.toString().length < maxRecordsLength) {
            this.setState({ disableGetData: false })
          } else {
            this.setState({ disableGetData: true })
          }
        } else {
          this.setState({ disableGetData: true })
        }
      } else {
        this.setState({
          ismarketFieldValid: false,
          validationMsg5G: ''
        })
      }
    }
    this.props.updateView('conditions', conditions, true)
    this.props.setQueryFilterConditions(conditions)
    if (id === 'dataSource') {
      //this.setState({additionalColumns: [], disableGetData: false, timeInterval: ''})
      //this.props.setQueryConfigurations({additionalColumns: [], timeInterval: ''})
      // Only clear grids when datasources are removed or fully replaced.
      // When the user is purely adding a new datasource (superset of the current selection),
      // existing grids should keep their filter/sort/column state.
      const oldSelections = this.getSelectedDataSources(this.state.conditions)
      const isAddingOnly =
        normalizedSources.length > oldSelections.length && oldSelections.every((ds) => normalizedSources.includes(ds))
      if (!isAddingOnly) {
        this.props.setQueryOnClearFilter(true)
      }
      this.props.setDataSource(normalizedSources)

      //on data source change check if region value is not matching with the ds and set it to default
      const primaryDataSourceForRegion = conditions.dataSource
      const regionListForDS = this.state.regionFullList[primaryDataSourceForRegion] || []
      const checkIfRegionMatchesWithDS = regionListForDS.filter(
        (e) => e.value === this.props.currentView?.conditions?.Region
      )
      if (checkIfRegionMatchesWithDS.length === 0) {
        const setFirstVal = regionListForDS[0]?.value ?? 'upny'
        this.setState({ conditions: { ...this.state.conditions, Region: setFirstVal } })
        this.props.updateView('conditions', { ...this.state.conditions, Region: setFirstVal })
        this.props.setRegion(setFirstVal)
      }
      //this.setDDValuesFromAPI('Region')
      //this.props.setQueryFilterConditions({})
      this.props.setDDValuesFromAPI('Event_Category', normalizedSources)
    } else if (id === 'Region') {
      this.props.setRegion(value)
      const regionOptions = this.state.regionFullList[this.state.conditions['dataSource']]
      const selectedTimezone = regionOptions?.find((option) => option.value === value)?.timezone || 'US/Eastern'
      this.props.updateView('anpdRegionTZ', selectedTimezone)
      sessionStorage.setItem('selectedANPDQueryTZ', selectedTimezone)
      // Update market dropdown options based on new region and clear selected markets
      this.updateMarketOptionsForRegion(value)
      this.setState({ selectedMarkets: [] })
      this.props.updateView('selectedMarkets', [])
    }
    if (id === 'dataSource') {
      this.props.setDDValuesFromAPI('System_Procedure_Category')
      this.props.setDDValuesFromAPI('RAN_Procedure_Category')
      this.props.setDDValuesFromAPI('SMF_Procedure_Category')
      this.props.setDDValuesFromAPI('Event_Category', normalizedSources)
    }
  }

  /*onChangeConfigFilters = (value, id) => {
    this.setState({ [id]: value })
  }*/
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

  onSubmit = () => {
    /*if (
      sessionStorage.getItem('timezoneselected') === null &&
      (this.props.region === 'WLI_Ecds' || this.props.region === 'WLI_MNI')
    ) {
      sessionStorage.setItem('timezoneselected', this.state.timeZone)
    }*/
    const selectedSources = this.getSelectedDataSources(this.state.conditions)
    const hasAMForGNB = selectedSources.includes('AMF') || selectedSources.includes('GNB')
    const failureRecord = hasAMForGNB ? this.props.failurRecordValue : false
    const sipValue = this.props.sipValueReducer
    const noSipValue = this.props.noSipValueReducer
    const fwaValue = this.props.fwaChecked
    const { conditions, threshold, timeFrame, timeInterval, timeZone, selectedMarkets } = this.state
    const regionOptions = this.state.regionFullList[conditions['dataSource']]
    const getTZforselectedRegion =
      regionOptions?.find((option) => option.value === conditions['Region'])?.timezone || 'US/Eastern'
    this.props.updateView('anpdRegionTZ', getTZforselectedRegion)
    //console.log("------", this.state.conditions)
    sessionStorage.setItem('selectedANPDQueryTZ', getTZforselectedRegion)
    // const filterCondition = _.pickBy(conditions, (value) => !_.isEmpty(value) || _.isNumber(value))
    const payload = {
      threshold: threshold,
      timeFrame: timeFrame,
      timeZone: this.props.currentView?.view?.anpdRegionTZ,
      timeInterval: timeInterval,
      isAdhocFilter: false,
      dataSourceSelections: selectedSources,
      ...(selectedMarkets?.length > 0 && { marketIds: selectedMarkets })
    }
    const dataSourcePayloads = this.buildPayloadByDataSource(payload, conditions, selectedSources)
    this.props.setFwaValue(fwaValue)
    this.props.setSipValue(sipValue)
    this.props.setNoSipValue(noSipValue)
    this.props.setFailureRecord(failureRecord)
    this.props.setQueryConfigurations({
      ...payload,
      dataSourcePayloads
    })
    this.props.setQueryFilterConditions(conditions)
    this.props.SetresetToStandardView(false)
    this.props.setFilterFlag(true)
  }

  onClearFilter = () => {
    this.setState({
      additionalColumns: [],
      disableGetData: true,
      timeInterval: [],
      fwaChecked: false,
      failurRecordValue: false,
      secondaryCellValue: false,
      fwaDataValue: false,
      sipValue: false,
      noSipValue: false,
      sipErrmsg: ''
    })
    this.setState((prevState) => ({
      conditions: Object.keys(prevState.conditions).reduce((acc, key) => {
        if (key === 'dataSource') acc[key] = 'AMF'
        else if (key === 'dataSourceSelections') acc[key] = ['AMF']
        else if (key === 'Region') acc[key] = prevState.conditions[key]
        else if (
          key === 'System_Procedure_Category' ||
          key === 'RAN_Procedure_Category' ||
          key === 'Event_Category' ||
          key === 'SMF_Procedure_Category'
        )
          acc[key] = []
        else acc[key] = ''
        return acc
      }, {})
    }))
    this.props.setQueryConfigurations({ additionalColumns: [], timeInterval: '' })
    // this.props.setQueryFilterConditions({})
    // this.props.setQueryFilters("");
    this.setState({
      timeFrame: 'last60min',
      threshold: this.props.queryThreshold,
      disableWildCardfields: false,
      disablecarrierkeyfields: false,
      validationMsg5G: '',
      selectedMarkets: []
    })

    this.props.setFilterFlag(false)
    this.props.setQueryOnClearFilter(true)
    this.props.SetresetToStandardView(false)
    this.props.secondaryCellValue(false)
    this.props.rootOnlyDeviceValue(false)
    this.props.fwaDataValue(false)
    this.props.updateView('failurRecordValue', false)
    this.props.updateView('threshold', '')
    this.props.updateView('csvmaxlimit', '')
    this.props.updateView('timeFrame', '')
    this.props.updateView('onlyNg1', false)
    this.props.updateView('isVONR', false)
    this.props.updateView('selectedMarkets', [])
    const updatedCondition = this.makeValuesEmpty(this.props.currentView?.conditions)
    this.props.updateView('conditions', updatedCondition)
  }
  makeValuesEmpty = (obj) => {
    Object.keys(obj).forEach((key) => {
      if (key === 'dataSource') {
        obj[key] = 'AMF'
      } else if (key === 'dataSourceSelections') {
        obj[key] = ['AMF']
      } else {
        obj[key] = ''
      }
    })
    return obj
  }
  setInterval = (params) => {
    this.setState({ timeInterval: params }, () => {
      this.saveQueryConfigViewOnChange()
    })
  }

  disabledDate = (current) => {
    if (this.state.failurRecordValue === false && this.props.currentView?.conditions?.Region !== 'wlimei') {
      const startDate = moment().subtract(hourlyDateLimit, 'd').toDate()
      const endDate = moment('23:59:59', 'HH:mm:ss')
      return current.isAfter(endDate) || current.isSameOrBefore(startDate)
    } else if (this.state.failurRecordValue === false && this.props.currentView?.conditions?.Region === 'wlimei') {
      const startDate = moment().subtract(WLIhourlyDateLimit, 'd').toDate()
      const endDate = moment('23:59:59', 'HH:mm:ss')
      return current.isAfter(endDate) || current.isSameOrBefore(startDate)
    } else {
      const startDate = moment().subtract(failurehourlyDateLimit, 'd').toDate()
      const endDate = moment('23:59:59', 'HH:mm:ss')
      return current.isAfter(endDate) || current.isSameOrBefore(startDate)
    }
  }

  onDownloadCSV = async () => {
    const { csvThreshold, timeFrame, timeInterval, timeZone, conditions, selectedMarkets } = this.state
    const { startTime, endTime } = getStartAndEndTime(timeFrame, timeInterval)
    const selectedSources = this.getSelectedDataSources(conditions)
    const rawFilterCondition = this.props?.currentView?.conditions || conditions || {}
    const resolvedTimeZone =  timeZone ||this.props?.currentView?.view?.anpdRegionTZ || 'US/Eastern' 
    const selectedRegion = rawFilterCondition?.Region || conditions?.Region || 'upny'
    const Regions = ['hgc','centraltexas','southcentral','wlimei']

    // Cap the CSV threshold based on the number of selected columns before download.
    let thresholdCSV = csvThreshold || this.props.csvQueryThreshold || 500000
    const csvMaxRecords = getCSVMaxRecords(this.props.queryAdditionalColumns?.length || 0)
    if (thresholdCSV > csvMaxRecords) {
      thresholdCSV = csvMaxRecords
      this.setState({ csvThreshold: thresholdCSV })
      this.props.updateView('csvmaxlimit', thresholdCSV)
    }
    // Normalize filterCondition — keep user-entered filters only. Region and
    // datasource selections are sent at the payload root, not inside filterCondition.
    const normalizedFilterCondition = { ...rawFilterCondition }
    delete normalizedFilterCondition.dataSource
    delete normalizedFilterCondition.dataSourceSelections
    delete normalizedFilterCondition.Region
    delete normalizedFilterCondition.no_sip
    delete normalizedFilterCondition.only_FWA
    delete normalizedFilterCondition.only_Failures
    delete normalizedFilterCondition.only_sip
    delete normalizedFilterCondition.only_911_calls

    // Per-datasource flag applicability — a checkbox only sends `true` when the
    // specific datasource supports it (see CHECKBOX_APPLICABILITY map).
    const flagFor = (key, dataSource, value) =>
      (QueryFilters.CHECKBOX_APPLICABILITY[key] || []).includes(dataSource) && Boolean(value)

    const buildPayload = (dataSource) => ({
      additionalColumn: this.props.queryAdditionalColumns || [],
      adhoc: false,
      dataSource: dataSource,
      startDate: startTime,
      endDate: endTime,
      failureRecs: flagFor('failureRecs', dataSource, this.props.failurRecordValue),
      filterCondition: normalizedFilterCondition,
      fwaFlag: flagFor('fwaFlag', dataSource, this.props.fwaData),
      gsamData: getIsGsamDataAllowed(),
      isVoNR: flagFor('isVoNR', dataSource, this.props.isVONR),
      noSipData: this.props.noSipValueReducer || false,
      onlySipData: this.props.sipValueReducer || false,
      queryBuilderCondition: {},
      rootFlag: flagFor('rootFlag', dataSource, this.props.rootOnlyDeviceData),
      region: selectedRegion,
      timezone: Regions.includes(selectedRegion) ? 'US/Central' : 'US/Eastern',
      secondaryCellValue: flagFor('secondaryCellValue', dataSource, this.props.secondarycell),
      thresholdValue: thresholdCSV || 5000,
      username: getCookie('usernameHeader') ?? '',
      csvDownload: true
    })

    const url = ssl + hostName + API_Config['ANPD'].csvDownloadUri
    this.setState({ isExportClicked: true })

    // Fire one request per selected datasource in parallel; each response
    // downloads its own CSV file (filename tagged with the datasource).
    const results = await Promise.allSettled(
      selectedSources.map((dataSource) =>
        axios
          .post(url, buildPayload(dataSource), {
            timeout: 400000,
            responseType: 'blob'
          })
          .then((response) => {
            const contentDisposition = response.headers['content-disposition']
            const serverFilename = contentDisposition ? contentDisposition.split('filename=')[1].replace(/"/g, '') : ''
            const filename =
              serverFilename || (selectedSources.length > 1 ? `download_${dataSource}.csv` : 'download.csv')
            const blob = new Blob([response.data], { type: 'text/csv' })
            const link = document.createElement('a')
            link.href = window.URL.createObjectURL(blob)
            link.download = filename
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.URL.revokeObjectURL(link.href)
            return dataSource
          })
      )
    )

    const failed = results
      .map((result, index) => ({ result, dataSource: selectedSources[index] }))
      .filter(({ result }) => result.status === 'rejected')

    if (failed.length > 0) {
      alert(`Failed to download CSV for: ${failed.map((f) => f.dataSource).join(', ')}`)
    }
    this.setState({ isExportClicked: false })
  }

  onExport = () => {
    this.setState({ isExportClicked: true })
    this.getData().then((res) => {
      if (res && res.length > 0) {
        const record = Object.entries(res[0])
          .sort()
          .reduce((o, [k, v]) => (o[k] = v), {})
        res[0] = record
        const data = JSON.stringify(res)
        const filename = 'download'
        const exportType = 'csv'
        exportFromJSON({ data, filename, exportType })
      } else {
        alert('No data to export')
      }
      this.setState({ isExportClicked: false })
    })
  }

  getData = async () => {
    const { startTime, endTime } = getStartAndEndTime(this.state.timeFrame, this.state.timeInterval)
    let responseData = []
    const requestBody = {
      startDate: startTime,
      endDate: endTime,
      additionalColumn: this.value,
      thresholdValue: this.state.threshold,
      filterCondition: jsonToQueryString(this.props?.currentView?.conditions || this.state.conditions)
    }
    const response = await fetchQueryTableData(requestBody, API_Config[this.props.vendor].queryExportAllColumns)
    responseData = response

    return responseData
  }

  // limiting the number of digits in Max Records
  getThresholds = (e) => {
    e.target.value = parseInt(e.target.value.replace(/[^\d]/g, ''))
    this.props.updateView('threshold', parseInt(e.target.value.replace(/[^\d]/g, '')))

    if (!isNaN(e.target.value)) {
      const x = this.props.queryAdditionalColumns.length
      if (x <= 50 && e.target.value > 50000) {
        this.setState({ threshold: 50000 })
        if (e.target.value > 50000 && e.target.value.length < maxRecordsLength && getCookie('role') !== 'admin') {
          this.setState({
            errormsg: 'Max Records should not be greater than',
            disableGetData: true,
            selectedValue: 50000
          })
        }
      } else if (x > 50 && x <= 100 && e.target.value > 20000) {
        this.setState({ threshold: 20000 })
        if (e.target.value > 20000 && e.target.value.length < maxRecordsLength && getCookie('role') !== 'admin') {
          this.setState({
            errormsg: 'Max Records should not be greater than',
            disableGetData: true,
            selectedValue: 20000
          })
        }
      } else if (x > 100 && x <= 500 && e.target.value > 10000) {
        this.setState({ threshold: 10000 })
        if (e.target.value > 10000 && e.target.value.length < maxRecordsLength && getCookie('role') !== 'admin') {
          this.setState({
            errormsg: 'Max Records should not be greater than',
            disableGetData: true,
            selectedValue: 10000
          })
        }
      } else if (x > 500 && x <= 1000 && e.target.value > 7000) {
        this.setState({ threshold: 7000 })
        if (e.target.value > 7000 && e.target.value.length < maxRecordsLength && getCookie('role') !== 'admin') {
          this.setState({
            errormsg: 'Max Records should not be greater than',
            disableGetData: true,
            selectedValue: 7000
          })
        }
      } else if (x > 1000 && x <= 1400 && e.target.value > 5000) {
        this.setState({ threshold: 5000 })
        if (e.target.value > 5000 && e.target.value.length < maxRecordsLength && getCookie('role') !== 'admin') {
          this.setState({
            errormsg: 'Max Records should not be greater than',
            disableGetData: true,
            selectedValue: 5000
          })
        }
      } else if (x > 1400 && e.target.value > 1000) {
        this.setState({ threshold: 1000 })
        if (e.target.value > 1000 && e.target.value.length < maxRecordsLength && getCookie('role') !== 'admin') {
          this.setState({
            errormsg: 'Max Records should not be greater than',
            disableGetData: true,
            selectedValue: 1000
          })
        }
      } else {
        this.setState({ errormsg: '' })
        if (Object.keys(this.props.queryViewFilterConditions).length > 0) {
          this.setState({ disableGetData: false })
        }
      }

      this.setState({
        threshold: e.target.value
      })
    } else {
      this.setState({
        threshold: 5000,
        disableGetData: false,
        errormsg: ''
      })
    }
  }

  // Caps the CSV Max Limit whenever the selected column count changes, mirroring QueryScreen/QueryFilters.js's checkCSVThreshold.
  checkCSVThreshold = (newMaxRecords = this.state.csvThreshold) => {
    const numOfColumns = this.props.queryAdditionalColumns?.length || 0
    const maxRecords = getCSVMaxRecords(numOfColumns)
    if (newMaxRecords > maxRecords) {
      this.setState({ csvThreshold: maxRecords })
      this.props.updateView('csvmaxlimit', maxRecords)
    }
  }

  // limiting the number of digits in CSV Max Limit
  getCSVThresholds = (e) => {
    const value = e.target.value.replace(/[^\d]/g, '')
    const newMaxRecords = parseInt(value)
    if (isNaN(newMaxRecords)) {
      this.setState({ csvThreshold: '' })
      this.props.updateView('csvmaxlimit', '')
      return
    }
    const numOfColumns = this.props.queryAdditionalColumns?.length || 0
    const maxRecords = getCSVMaxRecords(numOfColumns)
    if (newMaxRecords > maxRecords) {
      this.setState({
        csvThreshold: maxRecords,
        errormsg: `CSV Records should not be greater than ${maxRecords}`,
        selectedValue: ''
      })
      this.props.updateView('csvmaxlimit', maxRecords)
    } else {
      this.setState({ csvThreshold: newMaxRecords, errormsg: '' })
      this.props.updateView('csvmaxlimit', newMaxRecords)
    }
  }

  getANPDDropdownAPI = async (ddname) => {
    let responseData = []
    const requestBody = {
      fieldName: ddname,
      dataSource: this.state.conditions.dataSource
    }
    const response = await fetchANPDDropdownVal(requestBody, API_Config['ANPD'].amfSysProcCategory)
    responseData = response
    return responseData
  }

  getANPDRegionFromDS = async (dataSource) => {
    const ddOptions = await this.props.getANPDRegionFromDS(dataSource)
    this.syncRegionLists({ ...this.state.regionFullList, [dataSource]: ddOptions })
  }
  // Fetch markets from API
  getMarkets = async () => {
    const response = await fetchMarketData({ vendor: 'ANPD', region: [''] }, API_Config['ANPD'].marketsUrl, '_5G')
    return response[0] ? response[0].resultData[0].Market : {}
  }

  // Fetch and set markets data, then update dropdown based on selected region
  fetchAndSetMarkets = () => {
    this.getMarkets().then((res) => {
      if (res) {
        // Store the full markets data grouped by region
        this.setState({ allMarketsData: res }, () => {
          // Update dropdown options based on current region after state is set
          this.updateMarketOptionsForRegion(this.state.conditions['Region'] || 'upny', res)
        })
      }
    })
  }

  // Update market dropdown options based on selected region
  updateMarketOptionsForRegion = (regionValue, marketsData = this.state.allMarketsData) => {
    const MarketOptions = []
    if (marketsData && Object.keys(marketsData).length > 0) {
      // Get the region label from the regionList
      const dataSource = this.state.conditions['dataSource'] || 'AMF'
      const regionList = this.state.regionFullList[dataSource] || []
      const regionObj = regionList.find((r) => r.value?.toLowerCase() === regionValue?.toLowerCase())
      const regionLabel = regionObj?.label || regionValue

      // Find the matching region key in market data (try both label and value)
      const regionKey = Object.keys(marketsData).find(
        (key) => key.toLowerCase() === regionLabel?.toLowerCase() || key.toLowerCase() === regionValue?.toLowerCase()
      )

      if (regionKey && marketsData[regionKey]) {
        // Get markets for the specific region
        marketsData[regionKey].forEach((market) => {
          MarketOptions.push({ id: market, value: market, label: market.toString() })
        })
      }
      // If region not found in market data, MarketOptions stays empty (no fallback to all markets)
    }
    // Sort markets numerically
    MarketOptions.sort((a, b) => a.value - b.value)
    this.setState({ MarketOptions: MarketOptions })
  }

  // Handle market dropdown change
  onChangeMarketDropdown = (selectedValues) => {
    const markets = selectedValues.map((e) => e.value)
    this.setState({ selectedMarkets: markets })
    this.props.updateView('selectedMarkets', markets)

    const marketCarrierKeys = markets.map((market) => `${market}.*.*.*.*`).join(', ')
    this.onChangeFilters(marketCarrierKeys, 'mktGnbDuSectorCarrier', { fromMarkets: true })
  }

  getSelectedMarketOptions = (markets) => {
    if (!markets || markets.length === 0) return []
    return this.state.MarketOptions.filter((option) => markets.includes(option.value))
  }

  // setDDValuesFromAPI = (ddname) => {
  //   switch (ddname) {
  //     case 'System_Procedure_Category': {
  //       const ddOptions = []
  //       this.props.getANPDDropdownAPI(ddname).then((res) => {
  //         res.forEach((data) => {
  //           ddOptions.push({ value: data.fieldValue, label: data.fieldValue + '-' + data.fieldValueMapping })
  //         })
  //         this.setState({ systemCategoryDD: ddOptions })
  //       })
  //       break
  //     }
  //     case 'RAN_Procedure_Category': {
  //       const ddOptions = []
  //       this.props.getANPDDropdownAPI(ddname).then((res) => {
  //         res.forEach((data) => {
  //           ddOptions.push({ value: data.fieldValue, label: data.fieldValue + '-' + data.fieldValueMapping })
  //         })
  //         this.setState({ ranCategoryDD: ddOptions })
  //       })
  //       break
  //     }
  //     case 'Event_Category': {
  //       const ddOptions = []
  //       this.props.getANPDDropdownAPI(ddname).then((res) => {
  //         res.forEach((data) => {
  //           ddOptions.push({ value: data.fieldValue, label:data.fieldValueMapping })
  //         })
  //         this.setState({ eventCategoryDD: ddOptions })
  //       })
  //       break
  //     }
  //     case 'Region': {
  //       const ddOptions = []
  //       if (_.isEmpty(this.state.regionFullList.AMF) || _.isEmpty(this.state.regionFullList.GNB) || _.isEmpty(this.state.regionFullList.AMFGNB)) {
  //         this.getANPDRegionFromDS().then((res) => {
  //           res.forEach((data) => {
  //             ddOptions.push({ value: data.value, label: data.region })
  //           })
  //           this.props.setDSOptions(ddOptions)
  //           this.setState({ regionDD: ddOptions })
  //         })
  //       }
  //       break
  //     }
  //     default:
  //       return []
  //   }
  // }

  saveQueryConfigViewOnChange = () => {
    const { threshold, timeFrame, timeInterval, timeZone } = this.state
    const saveQueryConfig = {
      threshold: threshold,
      timeFrame: timeFrame,
      timeZone: this.props.currentView?.view?.anpdRegionTZ,
      timeInterval: timeInterval,
      isAdhocFilter: false
    }
    this.props.updateView('threshold', threshold)
    this.props.updateView('timeFrame', timeFrame)
    this.props.updateView('timeZone', timeZone)
    this.props.updateView('timeInterval', timeInterval)
    this.props.setQueryConfigurations(saveQueryConfig)
  }

  cleanConditions = (conditions, keysToCheck) => {
    keysToCheck.forEach((key) => {
      if (Array.isArray(conditions[key]) && conditions[key]?.length === 0) {
        delete conditions[key]
      }
    })
  }

  render() {
    return this.state.loading ? (
      <div
        style={{
          height: '100%',
          textAlign: 'center',
          justifyContent: 'center',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <span style={{ padding: '8px', fontFamily: '"nhg-text-roman"', border: '1px solid grey' }}>Loading...</span>
      </div>
    ) : (
      <Grid centered style={{ margin: '0.5rem 0.5rem', height: '100%', overflow: 'auto' }}>
        {this.state.filterConfig.map((eachType, index) => {
          return (
            <Fragment key={index}>
              <div className='flex items-center gap-2'>
                <Label>{eachType.key}</Label>
                {eachType.toolTip ? <QuestionTooltip>{eachType.toolTip}</QuestionTooltip> : null}
              </div>
              <Grid.Row columns={2} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
                {eachType.fields.map((each, index) => {
                  if (each.type === 'search') {
                    return (
                      <Grid.Column key={`${each.label}+${index}`}>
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
                        <div style={{ width: '100%' }}>
                          <CellSiteSearch
                            region={window.sessionStorage.getItem('region')}
                            timeZone={timeZoneOptions.find((option) => option.value === this.state.timeZone)}
                            username={getCookie('usernameHeader')}
                            onChangeFilters={this.onChangeFilters}
                            technology={'5GNR'}
                            value={this.props.currentView?.conditions?.['mktGnbDuSectorCarrier'] || ''}
                            currentView={this.props.currentView?.conditions}
                            filterKey='mktGnbDuSectorCarrier'
                          />
                        </div>
                      </Grid.Column>
                    )
                  } else if (each.type === 'input' || each.type === 'dummy') {
                    // Check if this is the mktGnbDuSectorCarrier field to add Markets dropdown after it
                    if (each.id === 'mktGnbDuSectorCarrier') {
                      const carrierKeyValue = this.props.currentView?.conditions?.[each.id] || ''
                      const isMarketsDisabled = carrierKeyValue.toString().trim() !== ''
                      return (
                        <Fragment key={index}>
                          <Grid.Column>
                            <>
                              <div id={each?.id} className='flex items-center gap-2'>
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
                                id={each?.id}
                                placeholder='Enter Value (Comma seperated)'
                                value={carrierKeyValue}
                                onChange={(value) => this.onChangeFilters(value, each.id)}
                                className={'filter-grid-text queryScreenCls'}
                                disabled={false}
                                style={{ textAlign: 'left' }}
                                only5G={true}
                              />
                            </>
                            {this.state.validationMsg5G ? (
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
                                      this.state.validationMsg5G === ''
                                    }
                                    negative={!this.state.ismarketFieldValid}
                                    style={{ textAlign: 'center' }}
                                  >
                                    <p>{this.state.validationMsg5G}</p>
                                  </Message>
                                </Grid.Column>
                              </Grid.Row>
                            ) : null}
                          </Grid.Column>
                          <Grid.Column>
                            <Label>Markets</Label>
                            <CheckboxMultiSelect
                              name='markets'
                              id='markets'
                              labelKey='label'
                              valueKey='value'
                              options={this.state.MarketOptions}
                              disabled={isMarketsDisabled}
                              value={this.getSelectedMarketOptions(this.state.selectedMarkets)}
                              onChange={(value) => this.onChangeMarketDropdown(value)}
                              placeholder='Select Markets'
                              menuPlacement='auto'
                            />
                          </Grid.Column>
                        </Fragment>
                      )
                    }
                    return (
                      <Grid.Column key={index}>
                        {each.type !== 'dummy' ? (
                          <>
                            <div id={each?.id} className='flex items-center gap-2'>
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
                            <Input
                              id={each?.id}
                              placeholder='Enter Value'
                              value={this.props.currentView?.conditions?.[each.id] || ''}
                              onChange={(value) => this.onChangeFilters(value.target.value, each.id)}
                            />
                          </>
                        ) : null}
                      </Grid.Column>
                    )
                  } else if (each.type === 'multiselect') {
                    if (each.id === 'dataSource') {
                      const selectedSources = this.getSelectedDataSources()
                      return (
                        <Grid.Column key={each.id}>
                          <CheckboxMultiSelect
                            name='dataSourceSelections'
                            id='dataSourceSelections'
                            labelKey='label'
                            valueKey='value'
                            options={each.options}
                            value={selectedSources.map((source) => ({ value: source }))}
                            onChange={(items) => this.onChangeFilters(items.map((item) => item.value), 'dataSource')}
                          />
                        </Grid.Column>
                      )
                    }

                    const isDataSourceControlledDropdown = this.isDatasourceDependentDropdown(each.id)
                    const isDropdownDisabled =
                      isDataSourceControlledDropdown &&
                      !this.isDropdownEnabledForSelectedSources(each.id, this.getSelectedDataSources())
                    if (each.id === 'Event_Category') {
                      const eventCategoryGroups =
                        this.props.eventCategoryGroupedDD?.length > 0
                          ? this.props.eventCategoryGroupedDD
                          : [
                              {
                                value: 'AMF',
                                label: 'AMF',
                                options: this.props.eventCategoryDD || []
                              }
                            ]
                      const eventCategoryHierarchy = this.buildEventCategoryHierarchy(eventCategoryGroups)
                      return (
                        <Grid.Column key={index}>
                          {each.label === '' ? null : (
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
                          )}
                            <TreeSelect
                              hierarchy={eventCategoryHierarchy}
                              name='Event_Category[]'
                              id='Event_Category'
                              value={this.getEventCategoryTreeSelectedValues(eventCategoryGroups)}
                              disabled={isDropdownDisabled}
                              onChange={(value) => {
                                const { eventCategoryBySource, flatEventCategories } =
                                  this.parseEventCategoryTreeSelection(value)
                                this.onChangeFilters(flatEventCategories, each.id, {
                                  eventCategoryBySource
                                })
                              }}
                            />
                        </Grid.Column>
                      )
                    }
                    return (
                      <Grid.Column key={index}>
                        {each.label === '' ? null : (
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
                        )}
                        <CheckboxMultiSelect
                          name={each.id}
                          id={each.id}
                          labelKey='label'
                          valueKey='value'
                          options={
                            each.id === 'System_Procedure_Category'
                              ? this.props.systemCategoryDD
                              : each.id === 'RAN_Procedure_Category'
                                ? this.props.ranCategoryDD
                                : each.id === 'Event_Category'
                                  ? this.props.eventCategoryDD
                                  : each.id === 'SMF_Procedure_Category'
                                    ? this.props.smfCategoryDD
                                    : each.options
                          }
                          value={
                            (Array.isArray(this.state.conditions?.[each.id])
                              ? this.state.conditions[each.id]
                              : this.state.conditions?.[each.id] !== null &&
                                  this.state.conditions?.[each.id] !== undefined &&
                                  this.state.conditions?.[each.id] !== ''
                                ? [this.state.conditions[each.id]]
                                : []
                            ).map((value) => ({ value }))
                          }
                          onChange={(value) => {
                            this.onChangeFilters(
                              value.map((e) => e.value),
                              each.id
                            )
                          }}
                          disabled={isDropdownDisabled}
                        />
                      </Grid.Column>
                    )
                  } else if (each.id === 'Region') {
                    const activeDataSource =
                      this.getSelectedDataSources()[this.getSelectedDataSources()?.length - 1] || 'AMF'
                    const options = this.props.anpdQueryRegionList[activeDataSource] ?? []
                    const selectedOption = options.find((option) => option.value === this.state.conditions['Region'])

                    return (
                      <Grid.Column key={each.id}>
                        <Select
                          options={options}
                          value={selectedOption}
                          onChange={(value) => this.onChangeFilters(value.value, 'Region')}
                        />
                      </Grid.Column>
                    )
                  } else if (each.id === 'dataSource') {
                    const selectedSources = this.getSelectedDataSources()
                    return (
                      <Grid.Column key={each.id}>
                        <CheckboxMultiSelect
                          name='dataSourceSelections'
                          id='dataSourceSelections'
                          labelKey='label'
                          valueKey='value'
                          options={each.options}
                          value={selectedSources.map((source) => ({ value: source }))}
                          onChange={(items) =>
                            this.onChangeFilters(
                              items.map((item) => item.value),
                              'dataSource'
                            )
                          }
                        />
                      </Grid.Column>
                    )
                  } else {
                    return null
                  }
                })}
              </Grid.Row>
              <br />
            </Fragment>
          )
        })}

        <div className='flex w-full items-center justify-center gap-5'>
          {/* Only Failures — AMF, GNB */}
          {this.isCheckboxVisible('failureRecs') ? (
            <div className='flex items-center gap-0.5'>
              <Checkbox
                required
                checked={this.props.failurRecordValue}
                onCheckedChange={(value) => {
                  if (value) {
                    if (this.state.sipValue === true) {
                      this.props.updateView('failurRecordValue', false)
                      this.setState({
                        failurRecordValue: false,
                        sipErrmsg: 'Sip and Failure Records both cannot be Selected'
                      })
                    } else {
                      this.props.updateView('failurRecordValue', value)
                      this.setState({
                        failurRecordValue: value,
                        sipErrmsg: ''
                      })
                    }
                  } else {
                    this.props.updateView('failurRecordValue', false)
                    this.setState({
                      failurRecordValue: false,
                      sipErrmsg: ''
                    })
                  }
                }}
              />
              <CheckboxLabel>Only Failures</CheckboxLabel>
              <QuestionTooltip>Applies failure-only filtering. Applicable for AMF and GNB datasources.</QuestionTooltip>
            </div>
          ) : null}

          {/* Secondary Cell — GNB only */}
          {this.isCheckboxVisible('secondaryCellValue') ? (
            <div className='flex items-center gap-0.5'>
              <Checkbox
                checked={this.props.secondarycell}
                disabled={!(this.state.conditions.SUPI || this.state.conditions.GPSI || this.state.conditions.PEI)}
                onCheckedChange={(value) => {
                  this.props.updateView('secondaryCellValue', value)
                  this.props.secondaryCellValue(value)
                }}
              />
              <CheckboxLabel>Secondary Cell</CheckboxLabel>
              {this.renderApplicabilityBadge('secondaryCellValue')}
            </div>
          ) : null}

          {/* Only VONR — GNB only */}
          {this.isCheckboxVisible('isVoNR') ? (
            <div className='flex items-center gap-0.5'>
              <Checkbox
                required
                checked={this.props.isVONR}
                onCheckedChange={(value) => {
                  this.props.updateView('isVONR', value)
                }}
              />
              <CheckboxLabel>Only VONR</CheckboxLabel>
              {this.renderApplicabilityBadge('isVoNR')}
            </div>
          ) : null}

          {/* Only NG1 — GNB only */}
          {this.isCheckboxVisible('onlyNg1') ? (
            <div className='flex items-center gap-0.5'>
              <Checkbox
                required
                checked={this.props.onlyNg1}
                onCheckedChange={(value) => {
                  this.props.updateView('onlyNg1', value)
                }}
              />
              <CheckboxLabel>Only NG1</CheckboxLabel>
              {this.renderApplicabilityBadge('onlyNg1')}
            </div>
          ) : null}

          {/* Root Only Devices — AMF, GNB, SMF */}
          {this.isCheckboxVisible('rootFlag') ? (
            <div className='flex items-center gap-0.5'>
              <Checkbox
                checked={this.props.rootOnlyDeviceData}
                onCheckedChange={(value) => {
                  this.props.updateView('rootOnlyDeviceANPD', value)
                  this.props.rootOnlyDeviceValue(value)
                }}
              />
              <CheckboxLabel>Root Only Devices</CheckboxLabel>
              <QuestionTooltip>
                Returns root-only device records. Applicable for AMF, GNB, and SMF datasources.
              </QuestionTooltip>
              {this.renderApplicabilityBadge('rootFlag')}
            </div>
          ) : null}

          {/* Only FWA — AMF, GNB, SMF */}
          {this.isCheckboxVisible('fwaFlag') ? (
            <div className='flex items-center gap-0.5'>
              <Checkbox
                checked={this.props.fwaData}
                onCheckedChange={(value) => {
                  this.props.updateView('fwaDataValue', value)
                  this.props.fwaDataValue(value)
                }}
              />
              <CheckboxLabel>Only FWA</CheckboxLabel>
              <QuestionTooltip>
                Returns Fixed Wireless Access records only. Applicable for AMF, GNB, and SMF datasources.
              </QuestionTooltip>
              {this.renderApplicabilityBadge('fwaFlag')}
            </div>
          ) : null}
          {/*<Grid.Column>
              <CanvasCheckbox
                isRequired
                checked={this.props.fwaChecked}
                name='checkbox'
                onClick={(value) => {
                  this.props.updateView('fwaChecked', value)
                  this.setState({
                    fwaChecked: value
                  })
                }}
                title='Only FWA'
              />
            </Grid.Column>
               <Grid.Column>
                <CanvasCheckbox
                  isRequired
                  checked={this.props.sipValueReducer}
                  name='checkbox'
                  onClick={(value) => {
                    if (value === true) {
                      if (this.state.noSipValue === true || this.state.failurRecordValue === true) {
                        if (this.state.noSipValue === true) {
                          this.props.updateView('sipValue', false)
                          this.setState({
                            sipValue: false,
                            sipErrmsg: 'Sip and NoSip both cannot be Selected'
                          })
                        }
                        if (this.state.failurRecordValue === true) {
                          this.props.updateView('sipValue', false)
                          this.setState({
                            sipValue: false,
                            sipErrmsg: 'Sip and Failed Records both cannot be Selected'
                          })
                        }
                      } else {
                        this.props.updateView('sipValue', true)
                        this.setState({
                          sipValue: true,
                          sipErrmsg: ''
                        })
                      }
                    } else {
                      this.props.updateView('sipValue', false)
                      this.setState({
                        sipValue: false,
                        sipErrmsg: ''
                      })
                    }
                  }}
                  title='Only SIP'
                />
              </Grid.Column>

              <Grid.Column>
                <CanvasCheckbox
                  isRequired
                  checked={this.props.noSipValueReducer}
                  name='checkbox'
                  onClick={(value) => {
                    if (value === true) {
                      if (this.state.sipValue === true) {
                        this.props.updateView('noSipValue', false)
                        this.setState({
                          noSipValue: false,
                          sipErrmsg: 'Sip and NoSip both cannot be Selected'
                        })
                      } else {
                        this.props.updateView('noSipValue', true)
                        this.setState({
                          noSipValue: true,
                          sipErrmsg: ''
                        })
                      }
                    } else {
                      this.props.updateView('noSipValue', false)
                      this.setState({
                        noSipValue: false,
                        sipErrmsg: ''
                      })
                    }
                  }}
                  title='No SIP'
                />
              </Grid.Column> */}
        </div>
        <br />
        <br />
        {this.state.sipErrmsg ? (
          <Grid.Row style={{ padding: '0px', justifyContent: 'flex-start', margin: '0.5rem' }}>
            <p style={{ color: 'red' }}>{this.state.sipErrmsg}</p>
          </Grid.Row>
        ) : null}

        <span style={{ fontWeight: 'bold', padding: '0px', marginTop: '0.5rem', fontFamily: '"nhg-text-roman"' }}>
          Grid Configuration
        </span>
        <Grid.Row columns={2} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
          <Grid.Column>
            <div className='flex items-center gap-2'>
              <Label>Time Frame</Label>
              <QuestionTooltip>{tooltipConstants.TIMEFRAME}</QuestionTooltip>
            </div>
            <Select
              menuPlacement='top'
              options={this.state.timeFrameOptions}
              value={this.state.timeFrameOptions.find((option) => option.value === this.state.timeFrame)}
              onChange={(option) => this.onChangeConfigFilters(option.value, 'timeFrame')}
            />
          </Grid.Column>
          {this.state.conditions['Region'] === 'WLI_MNI' || this.state.conditions['Region'] === 'WLI_Ecds' ? (
            <Grid.Column>
              <Label>TimeZone</Label>
              <Select
                options={timeZoneOptions}
                value={timeZoneOptions.find((option) => option.value === this.state.timeZone)}
                onChange={(option) => this.onChangeConfigTimeZone(option.value, 'timeZone')}
              />
            </Grid.Column>
          ) : null}
          <Grid.Column>
            <div style={{ position: 'relative' }}>
              <div className='flex items-center gap-2'>
                <Label>Max Records</Label>
                <QuestionTooltip>{tooltipConstants.MAXRECORDS}</QuestionTooltip>
              </div>
              <Input
                required
                value={this.state.threshold}
                onChange={(e) => {
                  this.getThresholds(e)
                }}
              />

              {this.state.threshold.length >= maxRecordsLength && (
                <span style={{ color: 'red', fontSize: '12px' }}>
                  Max records should be less than or equal to 6 digits
                </span>
              )}
            </div>
          </Grid.Column>
        </Grid.Row>
        <Grid.Row columns={2} style={{ marginBottom: '1px', paddingBottom: '0px', paddingTop: '0px' }}>
          <Grid.Column>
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
                required
                value={this.state.csvThreshold}
                onChange={(e) => {
                  this.getCSVThresholds(e)
                }}
              />
            </div>
          </Grid.Column>
        </Grid.Row>
        {this.isSpecificIntervalTimeFrame() ? (
          <Grid.Row columns={1} style={{ margin: '1px', padding: '5px 0px' }}>
            <Grid.Column>
              <RangePicker
                style={{ width: 'inherit', marginBottom: '1rem' }}
                value={this.state.timeInterval}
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
        <div className='flex w-full items-center justify-around gap-2'>
          <Grid.Column style={{ textAlign: 'center' }}>
            <div className='flex gap-2'>
              <Button disabled={this.state.disableGetData} onClick={this.props.checkCPNIDialog}>
                Get Data
              </Button>
              <QuestionTooltip>{tooltipConstants.GET_DATA_BUTTON}</QuestionTooltip>
            </div>
          </Grid.Column>
          <Grid.Column style={{ textAlign: 'center' }}>
            <div className='flex gap-2'>
              <Button
                variant='secondary'
                disabled={this.state.disableGetData || this.state.isExportClicked || this.state.conditions?.dataSourceSelections?.length > 1}
                onClick={this.onDownloadCSV}
              >
                Download CSV
              </Button>
              <QuestionTooltip>{tooltipConstants.DOWNLOAD_CSV_BUTTON}</QuestionTooltip>
            </div>
          </Grid.Column>
          <Grid.Column style={{ textAlign: 'center' }}>
            <div className='flex gap-2'>
              <Button onClick={this.onClearFilter}>Clear Filter</Button>
              <QuestionTooltip>{tooltipConstants.CLEAR_FILTER_BUTTON}</QuestionTooltip>
            </div>
          </Grid.Column>
        </div>
        <Grid.Row
          columns={1}
          style={{ marginBottom: '15px', paddingBottom: '0px', paddingTop: '0px', marginTop: '15px' }}
        >
          <Grid.Column style={{ textAlign: 'center' }}>
            {this.state.errormsg ? (
              <Message warning style={{ textAlign: 'center' }}>
                <p>
                  {this.state.errormsg}
                  <span style={{ paddingLeft: '5px' }}>{this.state.selectedValue}</span>
                </p>
              </Message>
            ) : null}
          </Grid.Column>
        </Grid.Row>
        {this.state.isExportClicked ? (
          <span style={{ color: 'green' }}>
            <b>Downloading...Please wait</b>
          </span>
        ) : null}
      </Grid>
    )
  }
}

QueryFilters.propTypes = {
  checkCPNIDialog: PropTypes.func,
  setRegion: PropTypes.func,
  getANPDRegionFromDS: PropTypes.func,
  failurRecordValue: PropTypes.bool,
  updateView: PropTypes.func,
  systemCategoryDD: PropTypes.array,
  ranCategoryDD: PropTypes.array,
  eventCategoryDD: PropTypes.array,
  eventCategoryGroupedDD: PropTypes.array,
  smfCategoryDD: PropTypes.array,
  carrierKeyPolygon: PropTypes.object,
  showQueryData: PropTypes.bool,
  disableGetData: PropTypes.func,
  regionFullList: PropTypes.func,
  setQueryConfigurations: PropTypes.func,
  currentView: PropTypes.object,
  setDSOptions: PropTypes.func,
  queryViewFilterConditions: PropTypes.object,
  queryAdditionalColumns: PropTypes.array,
  vendor: PropTypes.string,
  setQueryFilterConditions: PropTypes.func,
  queryThreshold: PropTypes.number,
  csvQueryThreshold: PropTypes.number,
  setFilterFlag: PropTypes.func,
  setQueryOnClearFilter: PropTypes.func,
  SetresetToStandardView: PropTypes.func,
  sipValueReducer: PropTypes.bool,
  fwaChecked: PropTypes.bool,
  setFwaValue: PropTypes.func,
  setSipValue: PropTypes.func,
  setNoSipValue: PropTypes.func,
  setFailureRecord: PropTypes.func,
  setDataSource: PropTypes.func,
  setDDValuesFromAPI: PropTypes.func,
  noSipValueReducer: PropTypes.bool,
  setGoToFlag: PropTypes.func,
  queryTimeInterval: PropTypes.array,
  region: PropTypes.string,
  resetToStandardView: PropTypes.bool,
  setChartType: PropTypes.func,
  newViewLoaded: PropTypes.bool,
  viewName: PropTypes.string,
  queryTimeFrame: PropTypes.string,
  queryTimeZone: PropTypes.string,
  simpleQueryConditionsDraft: PropTypes.object,
  setSimpleQueryConditionsDraft: PropTypes.func,
  isVONR: PropTypes.bool,
  onlyNg1: PropTypes.bool,
  secondarycell: PropTypes.bool,
  secondaryCellValue: PropTypes.func,
  anpdMobileNoDoubleCLick: PropTypes.bool,
  rootOnlyDeviceData: PropTypes.bool,
  rootOnlyDeviceValue: PropTypes.func,
  fwaData: PropTypes.bool,
  fwaDataValue: PropTypes.func,
  loading: PropTypes.bool,
  setANPDQueryRegionList: PropTypes.func,
  anpdQueryRegionList: PropTypes.object,
  anpdRegionFullAllDSList: PropTypes.object
}

const mapStateToProps = (state) => {
  return {
    queryAdditionalColumns: state.QueryReducer.queryAdditionalColumns,
    // queryThreshold: state.QueryReducer.queryThreshold,
    // queryTimeFrame: state.QueryReducer.queryTimeFrame,
    queryTimeZone: state.QueryReducer.queryTimeZone,
    simpleQueryConditionsDraft: state.QueryReducer.simpleQueryConditionsDraft,
    //queryFilterConditions: state.QueryReducer.queryFilterConditions,
    queryViewFilterConditions: state.QueryReducer.queryViewFilterConditions,
    queryTimeInterval: state.QueryReducer.queryTimeInterval,
    vendor: state.LoginReducer.vendor,
    //region: state.LoginReducer.region,
    resetToStandardView: state.UserReducer.resetToStandardView,
    newViewLoaded: state.UserReducer.newViewLoaded,
    isFilterApplied: state.QueryReducer.isFilterApplied,
    anpdMobileNoDoubleCLick: state.QueryReducer.anpdMobileNoDoubleCLick,
    anpdQueryRegionList: state.QueryReducer.anpdQueryRegionList,
    anpdRegionFullAllDSList: state.QueryReducer.anpdRegionFullAllDSList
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
    setQueryFilterConditions: (conditions) => dispatch(setQueryFilterConditions(conditions)),
    SetresetToStandardView: (payload) => dispatch(SetresetToStandardView(payload)),
    setChartType: (chartType) => dispatch(setChartType(chartType)),
    setGoToFlag: (flag) => dispatch(setGoToFlag(flag)),
    setFailureRecord: (payload) => dispatch(setFailureRecords(payload)),
    setSipValue: (payload) => dispatch(setSipValue(payload)),
    setNoSipValue: (payload) => dispatch(setNoSipValue(payload)),
    setFwaValue: (payload) => dispatch(setFwaValue(payload)),
    setAdditionalColumns: (data) => dispatch(setAdditionalColumns(data)),
    setANPDDoubleClickValue: (data) => dispatch(setANPDDoubleClickValue(data)),
    setANPDQueryRegionList: (data) => dispatch(setANPDQueryRegionList(data))
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(QueryFilters)
