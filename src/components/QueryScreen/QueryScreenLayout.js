import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { withRouter } from 'react-router'
import QueryGrid from './QueryGrid'
import { dropByCacheKey } from 'react-router-cache-route'
import EventsGrid from './EventsGrid'
import LadderDiagram from './LadderDiagram'
import SubFieldsGrid2 from './SubFieldsGrid2'
import NestedTabset from 'components/QueryScreen/NestedTabset'
import PopupTooltip from '../../Utils/PopupTooltip'
import { Actions, Model, Layout, DockLocation, TabNode } from 'flexlayout-react'
import 'flexlayout-react/style/light.css'
import QueryFilters from './QueryFilters'
import { PlusIconNew } from 'components/ui/icons/PlusIconNew'
import { ChevronDownIcon } from 'components/ui/icons/ChevronDownIcon'
import { setDisplayTime } from '../../store/actions/LoadTimeActions'
import { fetchEcdsQueryTableData, fetchQueryTableData, triggerFWAQueryTest, isDmcRegionForRouting } from '../../api/actions.js'
import {
  setPlotFlag,
  setMapKPIDetails,
  setShowSector,
  setSelectedDistance,
  setMapLayer,
  setOpenMapPopup,
  setQueryColumns,
  setAdditionalColumns,
  setQueryColumnOrder,
  setQueryViewData,
  setOpenSummary,
  setPreFilterFlag,
  setQuerySubFieldTableData,
  setSelectedMarkets,
  setToggleSwitch,
  setNewRecordSelected,
  setShowFWAQueryTest,
  setQueryConfigurations
} from '../../store/actions/QueryActions'
import { fetchMarketData } from '../../api/actions.js'
import { API_Config } from '../../config/APIConfig.js'
import { distanceBinColors } from '../../config/SummaryReportConfig'
import '../../css/Chart.css'
import { getCookie } from './../../Utils/http_utils'
import { getMandatoryColumns } from '../../config/QueryGridConfig'
import SaveView from '../UserView/SaveView2'
import LoadView from '../UserView/LoadView2'
import { setViewData, setNewViewLoaded } from '../../store/actions/UserActions'
import * as _ from 'lodash'
import SummaryReportWrapper from '../SummaryReportScreen/SummaryReportWrapper'
import { region_config } from '../../config/RegionConfig'
import { Grid } from 'semantic-ui-react'
import '../../App.css'
import L from 'leaflet'
import axios from 'axios'
import { getStartAndEndTime } from 'Utils/CommonUtils'
import { distanceBinHostName, ecdsmapHostName, mapHostName, pcmddistanceBinHostName, ssl } from 'config/Config'
import MapContainer from '../MapScreen/MapContainer'
import EventMap from '../MapScreen/EventMap'
import { GEOLOCATION_REGION, gotoConstants } from '../../Constants'
import GeoFence from 'components/GeoFence/GeoFence'
import { Checkbox } from 'components/ui/Checkbox'
import { TransparencySlider } from 'components/ui/TransparencySlider'
import { CheckboxLabel } from 'components/ui/CheckboxLabel'
import { Switch } from 'components/ui/Switch'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { Select } from 'components/ui/Select'
import { Button } from 'components/ui/Button'
import { QueryAdditionalColumnsModal } from './QueryAdditionalColumnsModal'
import NEGrid from './NEGrid'
import KPIColorPickerValues from './KPIColorPickerValues'
import AnalyticsGrid from 'components/QueryScreen/AnalyticsGrid'
import KPIExplorer from './KPIExplorer'
import { json } from './layout'
import { removeMissingColsQuery } from './../../Utils/calculateMissingColumns.js'
import CPNIDialog from 'components/ui/CPNIDialog'
import { ErrorBoundary } from 'components/ErrorBoundary/ErrorBoundary'
import { ErrorFallback } from 'components/ErrorBoundary/ErrorFallback'
import { DialogCloseButton, DialogContent, DialogPortal, DialogRoot, Overlay } from 'components/ui/Dialog'
import FWAModal from './FWAModal'
import RTTAssistant from './RttAssistant'
import '../QueryScreen/TabBlinking.css'
import { chartColumns } from '../../config/QueryGridConfig'
import { getIsGsamDataAllowed } from '../../Utils/UserDataRoleUtil'
import moment from 'moment'
import ThroughputChart from './ThroughputChart'
import { toast } from 'react-toastify'
import GeoLocationKPIColorPickerValues from './GeoLocationKPIColorPickerValues'
import { REFRESH_OPTIONS_5MIN } from '../../constantsRefreshOptions.js'
import { getHashColor } from '../../Utils/ThematicColorUtils'
import { dedupeLayoutNodeIds } from '../../Utils/CompareLayouts.js'
import { getVoiceKpis } from '../../Utils/VoiceKpiUtils'
import {
  MAP_TABSET_ID,
  migrateChartMapLayout,
  migrateChartMapModel,
  filterRemovedTabsHistory
} from './chartMapLayoutMigration'
import * as Popover from '../ui/Popover'
import { DropdownButton } from '../ui/DropdownButton'
import { DatePicker } from 'antd'
import { Input } from 'components/ui/Input'
import { Label } from 'components/ui/Label'
import { QuestionTooltip } from 'components/ui/Tooltip'
import { CheckIcon } from 'components/ui/icons/CheckIcon'
import { XIcon } from 'components/ui/icons/XIcon'
import { SearchInput } from 'components/ui/SearchInput'
import JourneyKpiChart from './JourneyKpiChart'
const { RangePicker } = DatePicker
const CancelToken = axios.CancelToken

const source = CancelToken.source()

let regionChanged = false
const role = getCookie('role')?.toLocaleLowerCase() || 'eng'
const layout = json
const dmcBlockedAdditionalColumns = ['UniqueID', 'Event_List']
const normalizeDmcAdditionalColumn = (column) => `${column || ''}`.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
const dmcBlockedAdditionalColumnSet = new Set(
  dmcBlockedAdditionalColumns.map((column) => normalizeDmcAdditionalColumn(column))
)
// Returns the value when it is present, otherwise the fallback (used to avoid undefined categories)
const resolveCategoryValue = (value, fallback) =>
  value !== undefined && value !== null && `${value}`.trim() !== '' ? value : fallback
// Case-insensitive lookup of KPI code from distanceBinColors (e.g. 'None' -> 'NONE')
const distanceBinColorsUpperCaseMap = Object.keys(distanceBinColors).reduce((acc, key) => {
  acc[`${key}`.toUpperCase()] = distanceBinColors[key]
  return acc
}, {})
const getDistanceBinKpiCode = (category) => {
  const exactMatch = distanceBinColors[category]
  if (exactMatch !== undefined || category === undefined || category === null) {
    return exactMatch
  }
  return distanceBinColorsUpperCaseMap[`${category}`.trim().toUpperCase()]
}
// if (role === 'admin') {
//   const adminJson = json
//   adminJson.borders[1].children = [
//     {
//       type: 'tab',
//       id: 'RttAssistant',
//       name: 'GPT Assistant',
//       component: 'RTTAssistant',
//       enableClose: false,
//       enableDrop: true,
//       enableDrag: true
//     }
//   ]
//   layout = adminJson
// }

const defaultECDSCharts = [
  { id: '1', value: false, label: 'Event_Category' },
  { id: '2', value: false, label: 'VoLTE_VoNR_Category' },
  { id: '3', value: false, label: 'SipFailures' },
  { id: '4', value: false, label: 'SipDrop' }
]
const defaultMNICharts = [
  {
    key: 'Samsung & Nokia',
    options: [
      { value: false, label: 'RRCCategory' },
      { value: false, label: 'VoLTE_Category' },
      { value: false, label: 'SipFailures' },
      { value: false, label: 'SipDrop' }
    ]
  },
  {
    key: 'Samsung Only',
    options: [
      { value: false, label: '4G_CSL_Event' },
      { value: false, label: '5G_CSL_Event_1' },
      { value: false, label: '5G_CSL_Event_2' },
      { value: false, label: '5G_CSL_Event_3' },
      { value: false, label: '5G_CSL_Event_4' },
      { value: false, label: '5G_Release_Reason_1' },
      { value: false, label: '5G_Release_Reason_2' },
      { value: false, label: '5G_Release_Reason_3' },
      { value: false, label: '5G_Release_Reason_4' },
      { value: false, label: '5G_Event_Category_1' },
      { value: false, label: '5G_Event_Category_2' },
      { value: false, label: '5G_Event_Category_3' },
      { value: false, label: '5G_Event_Category_4' }
    ]
  },
  {
    key: 'Nokia Only',
    options: [
      { label: 'ProcCategory1', value: false },
      { label: 'ProcCategory2', value: false },
      { label: 'ProcCategory3', value: false },
      { value: false, label: 'AllHoCatGood' },
      { value: false, label: 'IcsEvents' },
      { value: false, label: 'IcsFails' }
    ]
  }

  // { id: '1', value: false, label: 'RRCCategory' },
  // { id: '2', value: false, label: 'ProcCategory1' },
  // { id: '3', value: false, label: 'ProcCategory2' },
  // { id: '4', value: false, label: 'ProcCategory3' },
  // { id: '5', value: false, label: 'AllHoCatGood' },
  // { id: '6', value: false, label: 'IcsEvents' },
  // { id: '7', value: false, label: 'IcsFails' },
  // { id: '8', value: false, label: 'VoLTE_Category' },
  // { id: '9', value: false, label: '5G_Event_Category_1' },
  // { id: '10', value: false, label: '5G_Event_Category_2' },
  // { id: '11', value: false, label: '5G_Event_Category_3' },
  // { id: '12', value: false, label: '5G_Event_Category_4' }
]
const defaultDMCCharts = [
  {
    key: '',
    options: [
    { value: false, label: 'Event_Category' },
    {  value: false, label: 'VoLTE_VoNR_Category' },
    { value: false, label: 'SipFailures' },
    {  value: false, label: 'SipDrop' }
    ]
  },
  {
    key: '',
    options: [
      { value: false, label: '5G_Event_Category_1' },
      { value: false, label: '5G_Event_Category_2' },
      { value: false, label: '5G_Event_Category_3' },
      { value: false, label: '5G_Event_Category_4' }

    ]
  }
]

const getFreshECDSCharts = (selectedChartTypes = []) =>
  defaultECDSCharts.map((item) => ({
    ...item,
    value:
      Array.isArray(selectedChartTypes) &&
      (selectedChartTypes.includes(item.label) || Boolean(item.field && selectedChartTypes.includes(item.field)))
  }))

const getFreshGroupedCharts = (defaultGroups, selectedChartTypes = []) =>
  defaultGroups.map((group) => ({
    ...group,
    options: group.options.map((opt) => ({
      ...opt,
      value:
        Array.isArray(selectedChartTypes) &&
        (selectedChartTypes.includes(opt.label) || Boolean(opt.field && selectedChartTypes.includes(opt.field)))
    }))
  }))

const getFreshMNICharts = (selectedChartTypes = []) => getFreshGroupedCharts(defaultMNICharts, selectedChartTypes)
const getFreshDMCCharts = (selectedChartTypes = []) => getFreshGroupedCharts(defaultDMCCharts, selectedChartTypes)

class QueryScreenLayout extends Component {
  constructor(props) {
    super(props)
    this.didAutoApplyMapFiltersFromView = false
    this.shouldAutoApplyMapFiltersAfterGetData = false
    this.waitingForRawDataAfterGetData = false
    this.isDualListUpdateRef = React.createRef()
    this.isDualListUpdateRef.current = false
    this.deletedTabsHistory = filterRemovedTabsHistory(this.props.currentView?.view?.deletedTabsHistory)
    this.state = {
      model: Model.fromJson(migrateChartMapLayout(this.props?.currentView?.view?.layout || layout)),
      originalModel: null, // Store original unfiltered model for DMC switching
      prevIsDmcRegion: false, // Track previous DMC status to detect changes
      additionalColumnsOptions: [],
      isTabColorApplied: false,
      additionalColumns: [],
      activeTabId: 'QuickFilters',
      viewName: '',
      configFields: [],
      config: {},
      selectedCount: 0,
      totalCount: 0,
      showModal: false,
      disableArc: true,
      disableSector: true,
      disableGetData: true,
      mapLayer: [],
      selectedMarkets: [],
      selectedMarkets5G: [],
      mapSelectedMarkets5G: [],
      selectedDistance: '',
      MarketOptions: [],
      MarketOptions5G: [],
      disablePlot: true,
      mapKPIDetails: [],
      toggleStates: {},
      toggleSwitch: false,
      rawRecords: {},
      network: '4G',
      csvFlag: false,
      summaryReportWarningFlag: false,
      goto: undefined,
      mapData: undefined,
      gridParams: {},
      totalKPICount: {},
      getDataButton: false,
      arcData: [],
      splitByCarrier: 'No',
      selectedLabel: 'No',
      selectedLabelType: 'cell_name',
      showFemtoLabels: 'No',
      queryViewFilterConditions: this.props.currentView?.view?.conditions || {},
      failureRecordReducer: this.props.currentView?.view?.failureRecordReducer || false,
      rootOnlyDevice: this.props.currentView?.view?.rootOnlyDevices || false,
      SipValue: false,
      NoSipValue: false,
      FwaValue: false,
      isTooltipVisible: false,
      tooltipText: '',
      tooltipPosition: { top: 0, left: 0 },
      clicked: false,
      buttonVisible: false,
      only911Calls: false,
      carrierKeyPolygon: {},
      polygonCoordinates: [],
      inMapSelectedPolygon: [],
      neTabledata: [],
      carrierKeyFromLeaflet: '',
      commitButtonValue: '',
      selectedRowKey: '',
      kpiListObject: this.props.currentView.view?.kpiListObject || [],
      neGridOptions: {},
      nodeData: {},
      plotClicked: false,
      ecdsCharts: defaultECDSCharts,
      mniCharts: defaultMNICharts,
      dmcCharts: defaultDMCCharts, 
      chartSearch: '',
      chartType: [],
      currentChartTab: 'event',
      IMSI_from_Killer_UE: '',
      only5gSA: false,
      showQueryData: false,
      showPopupCPNI: false,
      fetchNeTableData: false,
      makeNETableDataEmpty: false,
      isSubfieldsGridNew: true,
      isEventsGridNew: true, // Will be updated in componentDidMount based on vendor and region
      fwaQueryModal: false,
      fwaQueryResultData: [],
      showAnalyticsLoading: false,
      isLoading: false,
      latLong: [],
      deletedTabsCount: this.props.currentView?.view?.deletedTabsCount || 0,
      showCallLocation: false,
      showHeatMapLayer: false,
      isCVSdownload: false,
      rawData: [],
      rawColumns: [],
      loading: false,
      isAdhoc: false,
      protectedFields: {},
      callLocationLatLong: {},
      flag: false,
      defaultColor: false,
      callLocationOpacity: 100,
      geobinHeatmapLayerOpacity: 100,
      initialColor: '#0000FF',
      hexCounts: {},
      filterLatLng: null,
      spiderLinePoints: null,
      isGetDataEnabled: false,
      selectedRecord: {},
      isGetDataClicked: false,
      ladderDiagramEvent: '',
      ladderDiagramEventsFullRow: [],
      selectedRecordEvents: {},
      lastRegion: props.region,
      resetGridGoto: true,
      throughputIMSI: '',
      throughputObject: {},
      kpiData: [],
      selectedKpi: '',
      kpiExplorerData: [],
      getDataForRefresh: false,
      carrier_key: '',
      geoLocationData: {},
      estimatedLocationData: [],
      estimatedLocationSpiderLines: [],
      geoLocationBox: false,
      geoLocationKpiListObject: this.props.currentView.view?.geoLocationKpiListObject || [],
      showGeoLocationLayer: this.props.currentView?.view?.showGeoLocationLayer ?? false,
      showSpiderLines: false,
      showArc: false,
      showSector: false,
      geoLocationValue: '',
      activeSpiderLineRecord: null,
      thematicColorMap: {},
      selectedThematicColumn: '',
      gradientColorMap: {},
      subscriberJourneyLoading: false,
      subscriberJourneyTowers: [],
      journeyPlayIndex: -1,
      journeyPlaying: false,
      journeyPlaySpeed: 1500,
      subscriberKpiField: null,
      getSubscriberJourneyFromFilter: false,
      journeySubscriberKpiFields: [],
      showJourney4GSectorLayer: false,
      showJourney5GSectorLayer: false,
      journey4GMarkets: [],
      journey5GMarkets: [],
      journeyResetToken: 0,
      fwa_violator: false,
      showFwaViolationLayer: this.props.currentView?.view?.showFwaViolationLayer ?? false,
      fwaViolationData: [],
      highlightedGeoLocation: null,
      showMarketsDropdown: false,
      showGeoLocationColoringDropdown: false,
      showKpiDetailsColoringDropdown: false
    }
    this._journeyPlayInterval = null
    this.state.model.setOnAllowDrop(this.allowDrop)
    this.layoutRef = React.createRef()
    this.queryGrid = React.createRef()
    this.ladderRef = React.createRef()
    this.marketsDropdownRef = React.createRef()
    this.geoColorDropdownRef = React.createRef()
    this.kpiColorDropdownRef = React.createRef()
    this.lastSessionRegion = window.sessionStorage.getItem('region') || ''
    this.handleMapKPI(this.state.mapKPIDetails)
    // Initialize CancelToken source for API request cancellation
    this.cancelSource = CancelToken.source()
  }

  hasSavedMapCenterInView = (view = this.props.currentView?.view || {}) => {
    const lat = Number(view?.center?.lat)
    const lng = Number(view?.center?.lng)
    return Number.isFinite(lat) && Number.isFinite(lng)
  }

  isViewActive = () => {
    return Boolean(this.props.currentView?.viewname)
  }

  shouldAutoApplyMapFiltersFromView = (view = this.props.currentView?.view || {}) => {
    if (!this.isViewActive()) return false
    if (!this.hasSavedMapCenterInView(view)) return false

    const viewNetwork = `${view?.network || ''}`.toLowerCase()
    const is5G = viewNetwork ? viewNetwork === '5g' : view?.toggleSwitch === true
    const is4G = viewNetwork ? viewNetwork === '4g' : view?.toggleSwitch !== true
    const has4GMarkets = Array.isArray(view?.selectedMarkets) && view.selectedMarkets.length > 0
    const has5GMarkets =
      (Array.isArray(view?.mapSelectedMarkets5G) && view.mapSelectedMarkets5G.length > 0) ||
      (Array.isArray(view?.selectedMarkets5G) && view.selectedMarkets5G.length > 0)

    return (is4G && has4GMarkets) || (is5G && has5GMarkets)
  }

  tryAutoApplyMapFiltersFromView = (view = this.props.currentView?.view || {}) => {
    if (this.didAutoApplyMapFiltersFromView) return
    if (!this.shouldAutoApplyMapFiltersFromView(view)) return

    this.didAutoApplyMapFiltersFromView = true
    this.shouldAutoApplyMapFiltersAfterGetData = true
    this.waitingForRawDataAfterGetData = false
  }

  tryAutoApplyMapFiltersFromUrlView = (view = this.props.currentView?.view || {}) => {
    this.tryAutoApplyMapFiltersFromView(view)
  }

  refreshOptions = [
    {
      label: '5 min',
      value: '5min',
      disabled: false
    },
    {
      label: 'no refresh',
      value: 'norefresh',
      disabled: false
    }
  ]
  
  handleGlobalDropdownClickAway = (event) => {
    const target = event?.target
    if (!target || typeof target.closest !== 'function') {
      return
    }

    const insideTriggerContainer =
      this.marketsDropdownRef.current?.contains(target) ||
      this.geoColorDropdownRef.current?.contains(target) ||
      this.kpiColorDropdownRef.current?.contains(target)

    const insidePopoverContent =
      Boolean(target.closest('.query-map-markets-dropdown-content')) ||
      Boolean(target.closest('.query-map-filters-inline-dropdown-content-portal'))

    if (insideTriggerContainer || insidePopoverContent) {
      return
    }

    if (
      this.state.showMarketsDropdown ||
      this.state.showGeoLocationColoringDropdown ||
      this.state.showKpiDetailsColoringDropdown
    ) {
      this.setState({
        showMarketsDropdown: false,
        showGeoLocationColoringDropdown: false,
        showKpiDetailsColoringDropdown: false
      })
    }
  }

  handleGeoLocationUpdate = (geoData) => {
    this.setState({ geoLocationData: geoData })

    if (geoData.coordinates) {
      this.props.updateView('geoLocationFilter', geoData)
      // Only update the textbox value in conditions
      const currentConditions = this.props.currentView?.view?.conditions || {}
      let geoLocationConverted = geoData.coordinates
      if (Array.isArray(geoLocationConverted)) {
        geoLocationConverted = geoLocationConverted.join(', ')
      }
      const updatedConditions = {
        ...currentConditions,
        geoLocation: geoLocationConverted
        // Don't update geoLocationBox checkbox
      }
      this.setState({ geoLocationValue: geoLocationConverted })
      this.props.updateView('conditions', updatedConditions)
    }
  }
  parseGeoLocationHexIds = (geoLocationValue) => {
    if (Array.isArray(geoLocationValue)) {
      return geoLocationValue
        .map((value) => (value !== null && value !== undefined ? `${value}`.trim() : ''))
        .filter((value) => value !== '')
    }

    if (typeof geoLocationValue === 'string') {
      return geoLocationValue
        .split(',')
        .map((value) => value.trim())
        .filter((value) => value !== '')
    }

    return []
  }

  hydrateGeoLocationFromView = (view = this.props.currentView?.view || {}) => {
    const conditions = view?.conditions || {}
    const queryViewConditions = view?.queryViewFilterConditions || {}
    const mergedConditions = { ...queryViewConditions, ...conditions }
    const isGeoLocationEnabled = mergedConditions?.geoLocationBox === true

    if (!isGeoLocationEnabled) {
      return
    }

    const hexIds = this.parseGeoLocationHexIds(mergedConditions?.geoLocation)
    if (hexIds.length === 0) {
      return
    }

    const geoLocationValue = hexIds.join(', ')
    this.setState((prevState) => {
      const prevHexIds = Array.isArray(prevState.geoLocationData?.coordinates) ? prevState.geoLocationData.coordinates : []
      if (prevState.geoLocationValue === geoLocationValue && _.isEqual(prevHexIds, hexIds)) {
        return null
      }

      return {
        geoLocationValue,
        geoLocationData: { coordinates: hexIds }
      }
    })
  }

  handleGeoLocationCommit = (hexids) => {
    if (!Array.isArray(hexids) || hexids.length === 0 || !GEOLOCATION_REGION.includes(this.props.region)) {
      return
    }

    const geoLocationValue = hexids.join(', ')
    const currentConditions = this.props.currentView?.view?.conditions || {}
    const updatedConditions = {
      ...currentConditions,
      geoLocation: geoLocationValue,
      geoLocationBox: true
    }

    delete updatedConditions.mktEnbSectorCarrier
    delete updatedConditions.mktGnbDuSectorCarrier

    this.setState(
      {
        geoLocationData: { coordinates: hexids },
        geoLocationValue,
        showGeoLocationLayer: true,
        queryViewFilterConditions: updatedConditions
      },
      () => {
        this.checkCPNI(false, updatedConditions)
      }
    )

    this.props.updateView('geoLocationFilter', { coordinates: hexids })
    this.props.updateView('showGeoLocationLayer', true)
    this.props.updateView('conditions', updatedConditions)
    this.setQueryFilterConditions(updatedConditions)
  }
clearHexIds = () => {
    this.setState({ geoLocationData: {}, geoLocationValue: '', showGeoLocationLayer: false })
    const currentConditions = this.props.currentView?.view?.conditions || {}
    const updatedConditions = {
      ...currentConditions,
      geoLocation: '',
      geoLocationBox: false
    }
    this.props.updateView('showGeoLocationLayer', false)
    this.props.updateView('conditions', updatedConditions)
    this.setQueryFilterConditions(updatedConditions)
  }

  handleGetDataClick = (clicked) => {
    this.setState({ isGetDataClicked: clicked })
  }
  handleQueryFiltersGetDataState = (isEnabled) => {
    if (isEnabled !== this.state.isGetDataEnabled) {
      this.setState({ isGetDataEnabled: isEnabled })
    }
  }

  handleCloseQueryFilters = () => {
    // Close the QuickFilters panel by hiding the left border
    const config = this.state.model.toJson()
    config.borders[0].selected = -1
    this.setLayoutModel(Model.fromJson(config))
  }

  cancelApiRequest = () => {
    // Cancel the current API request
    if (this.cancelSource) {
      this.cancelSource.cancel('Request cancelled by user')
    }
    // Create a new cancel source for future requests
    this.cancelSource = CancelToken.source()
  }

  handleFechtNeTableData = (fetchNeTableDataFlag, neTableData) => {
    this.setState({ fetchNeTableData: fetchNeTableDataFlag })
    this.setState({ neTabledata: neTableData })
  }
  handlemakeNETableDataEmpty = (makeNETableDataEmptyFlag) => {
    this.setState({ makeNETableDataEmpty: makeNETableDataEmptyFlag })
    this.setState({ neTabledata: [] })
  }
  additionalColumnsOptions = []
  isMaximized = false
  maximisedIndex = 0

  distanceList = [
    { value: 'FirstDistanceMi_VZW', label: 'First Distance' },
    { value: 'LastDistanceMi_VZW', label: 'Last Distance' },
    { value: 'FirstPUSCHDistanceMi_VZW', label: 'First PUSCH Distance' }
  ]
  ecdsDistanceList = [
    { value: 'FirstDistanceMi', label: 'FirstDistanceMi' },
    { value: 'LastDistanceMi', label: 'LastDistanceMi' }
  ]

  dmcDistanceList = [
    { value: 'FirstDistanceMi', label: 'FirstDistanceMi' },
    { value: 'LastDistanceMi', label: 'LastDistanceMi' },
    { value: 'FirstPUSCHDistanceMi', label: 'FirstPUSCHDistanceMi' }
  ]

  ecdsDistanceList5G = [{ value: 'Last_Distance_Miles_DU_VZW', label: 'Last_Distance_Miles_DU_VZW' }]
  setQueryFilterConditions = (res) => {
    const nextConditions = res || {}
    this.props.updateView('queryViewFilterConditions', nextConditions)
    this.props.updateView('conditions', nextConditions)
    this.setState({ queryViewFilterConditions: nextConditions })
  }
  setFailureRecord = (res) => {
    this.setState({ failureRecordReducer: res })
  }
  setRootOnlyDevice = (res) => {
    this.setState({ rootOnlyDevice: res })
  }
  setSipValue = (res) => {
    this.setState({ SipValue: res })
  }
  setNoSipValue = (res) => {
    this.setState({ NoSipValue: res })
  }
  setFwaValue = (res) => {
    this.setState({ FwaValue: res })
  }
  setApiData = (res) => {
    this.setState({ rawRecords: res })
  }
  setAnalyticsGridToggle = (res) => {
    this.handleToggle(false, 'AnalyticsGridToggle')
  }
  setSummaryToggle = (res) => {
    this.handleToggle(false, 'summaryToggle')
  }

  setRawSelectedRow = (res, enums) => {
    this.setState({ rawSelectedRow: res, rawSelectedEnums: enums, AI_RawRecordData: {} })
  }
  setEventsSelectedRow = (data, recordType) => {
    if (data && recordType) {
      this.setState({ eventsSelectedRow: data, eventType: recordType })
    } else if (data && !recordType) {
      const rType = data.record_Type
      this.setState({ eventsSelectedRow: data, eventType: rType })
    }
  }
  setSubfieldSelectedRow = (res, enums) => {
    this.setState({ subfieldsSelectedRow: res, subfieldsSelectedEnums: enums })
  }
  setOnly911Calls = (res) => {
    this.setState({ only911Calls: res })
  }
  set5gSAonlyValue = (res) => {
    this.setState({ only5gSA: res })
  }
  setcallLocationOpacity = (res) => {
    this.setState({ callLocationOpacity: res / 100 })
  }
  setGeobinHeatmapLayerOpacity = (res) => {
    this.setState({ geobinHeatmapLayerOpacity: res / 100 })
  }
  setSelectedRecord = (selectedRecord) => {
    this.setState({ selectedRecord })
  }
  setThroughputIMSI = (throughputIMSI) => {
    this.setState({ throughputIMSI })
  }
  setThroughputObject = (throughputObject) => {
    this.setState({ throughputObject })
  }
  allowDrop(dragNode, dropInfo) {
    return true
  }
  setRecordEventData = (selectedRecordEvents) => {
    this.setState({ selectedRecordEvents })
  }

  clearRegionScopedQueryState = () => {
    this.props.setQuerySubFieldTableData([])
    this.setRecordEventData({})
    this.props.setNewRecordSelected(false)
    this.props.setShowFWAQueryTest(false)
    this.setState({
      rawData: [],
      mapData: [],
      rawColumns: [],
      subfieldsSelectedRow: [],
      eventsSelectedRow: [],
      eventType: null,
      selectedRecordEvents: {},
      ladderDiagramEvent: '',
      ladderDiagramEventsFullRow: [],
      chartType: [],
      kpiExplorerData: [],
      additionalColumns: [],
      additionalColumnsOptions: [],
      totalCount: 0,
      selectedCount: 0
    })
  }

  setResetGridGoto = (resetGridGoto) => {
    this.setState({ resetGridGoto })
  }
  getDataOnRefresh = (data) => {
    this.setState({ getDataForRefresh: data })
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.region && prevState.lastRegion && nextProps.region !== prevState.lastRegion) {
      return {
        lastRegion: nextProps.region,
        selectedRecordEvents: {},
        ladderDiagramEvent: '',
        ladderDiagramEventsFullRow: [],
        subfieldsSelectedRow: [],
        eventsSelectedRow: [],
        eventType: null,
        rawData: [],
        rawColumns: [],
        mapData: null,
        kpiData: null,
        arcData: null
      }
    }
    if (nextProps.region && !prevState.lastRegion) {
      return {
        lastRegion: nextProps.region
      }
    }
    return null
  }

  componentDidMount() {
    // Capture phase ensures clicks on Leaflet/map canvas still close dropdowns even if bubbling is stopped.
    document.addEventListener('pointerdown', this.handleGlobalDropdownClickAway, true)
    if (this.props.currentView?.viewname) {
      const view = this.props.currentView.view
      this.hydrateGeoLocationFromView(view)
      this.setState({
        selectedMarkets: view?.selectedMarkets,
        mapSelectedMarkets5G: view?.mapSelectedMarkets5G || [],
        selectedDistance: view?.selectedDistance,
        csvmaxlimit: view?.csvmaxlimit,
        mapKPIDetails: view.mapKPIDetails,
        kpiListObject: view?.kpiListObject || [],
        geoLocationKpiListObject: view?.geoLocationKpiListObject || [],
        network: view?.network,
        only_FWA: view?.only_FWA,
        showArc: view?.showArc ?? false,
        showSector: view?.showSector,
        threshold: view?.threshold,
        toggleSwitch: view?.toggleSwitch,
        chartType: view?.chartType ?? [],
        isSubfieldsGridNew: view?.subfieldToggle ?? true,
        isEventsGridNew: (() => {
          const region = window.sessionStorage.getItem('region') || ''
          const isDmcRegion = region_config[region]?.isDmcRegion === true
          const isLadderEnabled = this.props.vendor === 'ECDS' || (this.props.vendor === 'MNI' && isDmcRegion)
          const result = isLadderEnabled ? (view?.eventsGridToggle ?? true) : false
          return result
        })(),
        showCallLocation: view?.showCallLocation,
        defaultColor: view?.defaultColor,
        initialColor: view?.defaultColorChange ?? '#0000FF',
        showHeatMapLayer: view?.showHeatMapLayer,
        showGeoLocationLayer: view?.showGeoLocationLayer ?? false,
        showFwaViolationLayer: view?.showFwaViolationLayer ?? false,
        disablePlot:
          (view.showArc && view.selectedDistance !== '' && !view.showSector) ||
          (view.showSector && view.selectedMarkets?.length > 0 && !view.showArc) ||
          (view.showArc && view.showSector && view.selectedDistance !== '' && view.selectedMarkets?.length > 0)
            ? false
            : true
      }, () => {
        this.tryAutoApplyMapFiltersFromView(view)
      })

      const savedChartTypes = Array.isArray(view?.chartType) ? view.chartType : []
      this.setState({
        ecdsCharts: getFreshECDSCharts(savedChartTypes),
        mniCharts: getFreshMNICharts(savedChartTypes),
        dmcCharts: getFreshDMCCharts(savedChartTypes)
      })
      this.props.setShowSector(view?.showSector ?? false)

      if (view?.layout && view?.layout?.global) {
        let queryScreenLayout = view?.layout
        queryScreenLayout = dedupeLayoutNodeIds(queryScreenLayout)

        const selected = queryScreenLayout?.layout?.children[0]?.children[1]?.selected
        if (selected === 1) {
          this.setState({ currentChartTab: 'throughput' })
        }

        const model = Model.fromJson(migrateChartMapLayout(queryScreenLayout))
        model.setOnAllowDrop(this.allowDrop)
        this.setState({ model: model })
      }
    }

    this.props.screenHeading('Query')
    document.title = 'Query'

    const mandatoryColumns = getMandatoryColumns(this.props.vendor)
    // uncomment below code if map tab is enabled
    this.getMarkets().then((res) => {
      const MarketOptions = []
      res &&
        res.Market.forEach((market) => {
          MarketOptions.push({ id: market, value: market, label: market })
        })
      this.setState({ MarketOptions: MarketOptions })
    })

    if (this.props.currentView?.view?.queryAdditionalColumnsTotal?.length === 0) {
      this.getAdditionalColumns().then((res) => {
        this.props.setQueryColumns(res[0])
        const additionalColumnsOptions = []
        let defaultColumns = []
        res[0] &&
          res[0]['additionalColumns'].forEach((each) => {
            additionalColumnsOptions.push(each)
          })

        res[0] &&
          res[0]['defaultColumns'].forEach((each) => {
            if (!mandatoryColumns.includes(each)) {
              additionalColumnsOptions.push(each)
              defaultColumns.push(each)
            }
          })

        if (
          this.props.currentView?.view?.queryAdditionalColumns &&
          this.props.currentView?.view?.queryAdditionalColumns.length > 0
        ) {
          const allSelectedColumns = this.props.currentView?.view?.queryAdditionalColumns
          _.remove(allSelectedColumns, (n) => mandatoryColumns.includes(n))
          defaultColumns = allSelectedColumns
        }
        this.setState({ additionalColumnsOptions: additionalColumnsOptions })
        this.handleAdditionalColumnsChange(defaultColumns)
      })
    } else {
      const mandatoryColumns = getMandatoryColumns(this.props.vendor)
      this.getAdditionalColumns().then((res) => {
        this.props.setQueryColumns(res[0])
        const additionalColumnsOptions = []
        const defaultColumns = []
        res[0] &&
          res[0]['additionalColumns'].forEach((each) => {
            additionalColumnsOptions.push(each)
          })
        res[0] &&
          res[0]['defaultColumns'].forEach((each) => {
            if (!mandatoryColumns.includes(each)) {
              additionalColumnsOptions.push(each)
              defaultColumns.push(each)
            }
          })
        // const allColumns = [...additionalColumnsOptions, ...defaultColumns]
        const allSelectedColumns = this.props.currentView?.view?.queryAdditionalColumns
        _.remove(allSelectedColumns, (n) => mandatoryColumns.includes(n))
        if (additionalColumnsOptions?.length > 0 && allSelectedColumns?.length > 0) {
          this.setState({
            additionalColumns: allSelectedColumns,
            totalCount: additionalColumnsOptions?.length - allSelectedColumns?.length,
            selectedCount: allSelectedColumns?.length,
            additionalColumnsOptions: additionalColumnsOptions
          })
        } else {
          this.setState({ additionalColumnsOptions: additionalColumnsOptions })
          this.handleAdditionalColumnsChange(defaultColumns)
        }

        // this.handleAdditionalColumnsChange(allSelectedColumns)
      })
    }
    //to check if user redirected from other pages to QureyScreen with pre-selected filters
    if (localStorage.getItem('QuerySectorDetails')) {
      this.props.setPreFilterFlag(true)
      const a = JSON.parse(localStorage.getItem('QuerySectorDetails'))
      const view = this.props.currentView.view
      window.history.replaceState({}, '')
      this.setState({ IMSI_from_Killer_UE: a['IMSI'] })
      if (a['carrier_key'] === undefined && a) {
        this.props.updateView('conditions', a)
        this.setQueryFilterConditions(a)
      } else {
        if (a['carrier_key']) {
          showArc: view?.showArc ?? false, this.setState({ carrier_key: a['carrier_key'] })
          this.props.updateView('conditions', a)
          this.setQueryFilterConditions(a)
        } else if (a['Market_4G'] !== null) {
          const carrier_Key = a['Market_4G'] + '.' + a['eNB'] + '.' + a['Sector_4G'] + '.' + a['Carrier_4G']
          const obj = { mktEnbSectorCarrier: carrier_Key }
          this.props.updateView('conditions', obj)
          this.setState({ carrier_key: a['carrier_key'] })
          this.setQueryFilterConditions(obj)
        } else if (a['Market_5G'] !== null) {
          const carrier_Key =
            a['Market_5G'] + '.' + a['gNB'] + '.' + a['DU'] + '.' + a['Sector_5G'] + '.' + a['Carrier_5G']
          const obj = { mktEnbSectorCarrier: carrier_Key }
          this.props.updateView('conditions', obj)
          this.setQueryFilterConditions(obj)
        }
      }
      if (a['IMSI']) {
        let market
        if (a['Market_4G'] !== null) {
          market = a['Market_4G']
        } else {
          market = a['Market_5G']
        }
        market = Number(market)
        if (market !== null && !isNaN(market)) {
          const m = []
          m.push(market)
          this.handleMapChangeSector(true)
          this.onChangeMarketDropdown(m)
        }
      }
    }

    if (!json?.borders?.[0]?.children?.find((obj) => obj.id === 'geofences')) {
      const geofenceObj = {
        type: 'tab',
        id: 'geofences',
        name: 'Geo-Fences',
        component: 'geofences',
        enableClose: false,
        enableDrop: false,
        enableDrag: false
      }
      json?.borders?.[0]?.children?.push(geofenceObj)
    }

    const model = Model.fromJson(this.props.currentView?.view?.layout || json)
    // Use setLayoutModel which will apply DMC filter automatically
    this.setLayoutModel(model)

    // Initialize regionChanged for ladder diagram
    const region = window.sessionStorage.getItem('region') || ''
    const isDmcRegion =
      region_config[region]?.isDmcRegion || (region && !region.includes('_MNI') && this.props.vendor === 'MNI')
    if (this.props.vendor === 'ECDS' || isDmcRegion) regionChanged = false
    else regionChanged = false
  }

  showTooltip = (text, button, position) => {
    const tooltipWidth = 200
    const tooltipHeight = 50
    const screenWidth = window.innerWidth
    const screenHeight = window.innerHeight
    const adjustedPosition = { ...position }
    if (position.left + tooltipWidth > screenWidth) {
      adjustedPosition.left = screenWidth - tooltipWidth
    }
    if (position.top + tooltipHeight > screenHeight) {
      adjustedPosition.top = screenHeight - tooltipHeight
    }
    this.setState({
      isTooltipVisible: true,
      tooltipText: text,
      tooltipPosition: adjustedPosition,
      buttonVisible: button
    })
    document.addEventListener('click', this.handleOutsideClick)
  }

  latLongData = (latlong) => {
    if (latlong.length > 0) {
      this.setState({ latLong: latlong })
    }
  }

  hexIdCounts = (hexcount) => {
    if (Object.keys(hexcount).length > 0) {
      this.setState({ hexCounts: hexcount })
    }
  }

  hideTooltip = () => {
    this.setState({
      isTooltipVisible: false,
      tooltipText: '',
      tooltipPosition: { top: 0, left: 0 }
    })
    document.removeEventListener('click', this.handleOutsideClick)
  }
  handleOutsideClick = (event) => {
    const toolTipElement = document.querySelector('.customToolTip')
    if (toolTipElement && !toolTipElement.contains(event.target)) {
      this.hideTooltip()
    }
  }

  onToggleChanged = async (value) => {
    //clear spiderLines
    this.setState({ spiderLinePoints: null })

    if (value) {
      this.props.setToggleSwitch(true)
      this.setState({ network: '5G', toggleSwitch: true })
      this.props.updateView('network', '5G')
      this.props.updateView('toggleSwitch', true)
      this.handleSelectedDistance(
        this.props.vendor !== 'ECDS' ? 'FirstPUSCHDistanceMi_VZW' : 'Last_Distance_Miles_DU_VZW'
      )
    } else {
      this.props.setToggleSwitch(false)
      this.setState({ network: '4G', toggleSwitch: false })
      this.props.updateView('network', '4G')
      this.props.updateView('toggleSwitch', false)
      this.handleSelectedDistance(this.props.vendor !== 'ECDS' ? 'FirstPUSCHDistanceMi_VZW' : 'FirstDistanceMi')
    }
  }

  getMarkets = async () => {
    if (this.state.network === '4G' || !this.props.toggleSwitch) {
      const response = await fetchMarketData({}, API_Config['4G'].marketsUrl, '_' + this.state.network)
      return response[0] ? response[0].resultData[0] : ''
    } else {
      const response = await fetchMarketData({}, API_Config['5G'].marketsUrl, '_' + this.state.network)
      return response[0] ? response[0].resultData[0] : ''
    }
  }

  /***model for report */
  handleModalShow = (title) => {
    this.setState({
      modalTitle: title
    })
  }

  /***model for report */
 setLayoutModel = (layoutModel) => {
   const model = migrateChartMapModel(layoutModel)
    model.setOnAllowDrop(this.allowDrop)
    const isDmcRegion = this.isDmcRegion()
    if (!isDmcRegion) {
      this.setState({ originalModel: model, prevIsDmcRegion: isDmcRegion })
    } else {
      this.setState({ prevIsDmcRegion: isDmcRegion })
    }
    const filteredModel = this.applyDmcLayoutFilter(model)
    const finalModel = this.removeLeftMapTabByVendor(filteredModel)
    this.setState({ model: finalModel, needsSelectConfigure: isDmcRegion }, () => {
      if (this.state.needsSelectConfigure) {
        this.state.model.doAction(Actions.selectTab('configure'))
        this.setState({ needsSelectConfigure: false })
      }
    })
  }
  
  removeLeftMapTabByVendor = (model) => {
    const shouldRemoveMapTab =
      ['MNI', 'ECDS', 'DMC'].includes(this.props.vendor) || GEOLOCATION_REGION.includes(this.props.region)

    if (!shouldRemoveMapTab) return model

    const config = model.toJson()
    if (Array.isArray(config?.borders)) {
      config.borders = config.borders.map((border) => {
        if (border?.location !== 'left' || !Array.isArray(border.children)) {
          return border
        }

        return {
          ...border,
          children: border.children.filter(
            (tab) => tab?.id !== 'configureMap' && tab?.component !== 'configureMap' && tab?.name?.trim() !== 'Map'
          )
        }
      })
    }

    return Model.fromJson(config)
  }

  /**
   * Filter layout tabs for DMC regions
   * For DMC regions, only show: Columns, Filters, View tabs + Raw Records, Events, Subfields grids
   */
  applyDmcLayoutFilter = (model) => {
  //   const region = window.sessionStorage.getItem('region') || ''
  //   const isDmcRegion = region_config[region]?.isDmcRegion === true

    if (!this.isDmcRegion()) return model

    // Allowed tab IDs for DMC regions
    const allowedBorderTabs = ['AdditionalColumns', 'configure', 'userviews', 'kpiExplorer']
    const allowedLayoutTabs = [
      // Raw Records tabset and tab
      'Raw Records',
      'Rawreocrds',
      // Events tabset and tab
      '#4',
      '#5',
      // Subfields tabset and tab
      '#19',
      '#18',
      // Container rows
      '#1',
      '#13',
      '#14',
      '#20'
    ]
    // Explicitly hide these tabs
    const hiddenLayoutTabs = [
      // '#16',
      // '#25',
      // '#34',
      // 'chartMap',
      //'configureMap',
      // 'ne_table',
      // 'event_chart',
      // 'throughput_chart',
     // 'event_map',
      // 'eventMap',
      // 'ne_table_records',
      // 'Analytics',
      // 'kpiExplorer'
    ]

    const config = model.toJson()

    // Filter border tabs (left sidebar) - only keep allowed tabs
    if (config.borders && config.borders[0] && config.borders[0].children) {
      config.borders[0].children = config.borders[0].children.filter((tab) => allowedBorderTabs.includes(tab.id))
    }

    // Remove right border (GPT Assistant)
    if (config.borders && config.borders[1]) {
      config.borders[1].children = []
    }

    // Helper function to recursively filter out hidden tabs and tabsets
    const filterDisallowedTabs = (children) => {
      if (!children) return children
      return children
        .filter((item) => !hiddenLayoutTabs.includes(item.id)) // Remove explicitly hidden items
        .map((item) => {
          // Recursively process tabset children
          if (item.type === 'tabset' && item.children) {
            return {
              ...item,
              children: filterDisallowedTabs(item.children)
            }
          }
          // Recursively process row/container children
          if (item.children) {
            return {
              ...item,
              children: filterDisallowedTabs(item.children)
            }
          }
          return item
        })
    }

    if (config.layout && config.layout.children) {
      config.layout.children = filterDisallowedTabs(config.layout.children)
    }

    // For DMC regions, set Filters tab as the default selected tab in left border
    if (config.borders && config.borders[0] && config.borders[0].children) {
      const configureTabIndex = config.borders[0].children.findIndex((tab) => tab.id === 'configure')
      if (configureTabIndex >= 0) {
        config.borders[0].selected = configureTabIndex
      } else {
        console.log('DMC: configure tab not found, setting first tab as selected')
        config.borders[0].selected = 0 // Fallback to first tab if configure not found
      }
    }

    const filteredModel = Model.fromJson(config)

    return filteredModel
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.selectedMarkets !== this.state.selectedMarkets) {
      const e = this.state?.selectedMarkets
      if (e?.length > 0) {
        this.setState({ showSector: true })
        this.handleMapChangeSector(true)
      } else {
        this.setState({ showSector: false })
        this.handleMapChangeSector(false)
      }
    }
    if (prevState.selectedDistance !== this.state.selectedDistance) {
      if (this.state.selectedDistance !== '') {
        this.setState({ showArc: true })
        this.handleMapChangeArc(true)
      } else {
        this.setState({ showArc: false })
        this.handleMapChangeArc(false)
      }
    }
    if (
      prevState.geoLocationKpiListObject !== this.state.geoLocationKpiListObject &&
      GEOLOCATION_REGION.includes(this.props.region)
    ) {
      this.prepareEstimatedLocationData()
    }

    if (prevState.rawData !== this.state.rawData && GEOLOCATION_REGION.includes(this.props.region)) {
      this.prepareFwaViolationData()
    }

    if (prevProps?.location?.pathname === '/Query' && this.props?.location?.pathname !== '/Query') {
      localStorage.removeItem(gotoConstants.QUERYSECTORDETAILS)
    }

    if (prevProps?.location?.pathname !== this.props?.location?.pathname && this.props.location.pathname === '/Query') {
      this.setState({ carrier_key: null })
      dropByCacheKey('/Query')
      window.history.replaceState({}, '')
      //this.props.updateView('conditions', {}, true)
      //this.props.updateView('queryViewFilterConditions', {}, true)
    }

    const prevRegion = prevProps.region || ''
    const currentRegion = this.props.region || ''
    const prevIsDmcRegion = prevProps.vendor === 'MNI' && !!prevRegion && !String(prevRegion).includes('_MNI')
    const currentIsDmcRegion = this.props.vendor === 'MNI' && !!currentRegion && !String(currentRegion).includes('_MNI')
    const isRegionTypeMismatch =
      prevProps.region !== this.props.region &&
      (prevProps.vendor !== this.props.vendor || prevIsDmcRegion !== currentIsDmcRegion)

    if (isRegionTypeMismatch) {
      this.handleMapChangeArc(false)
      this.props.setShowSector(false)
      this.props.updateView('showSector', false)
      this.clearRegionScopedQueryState()
      this.setRecordEventData({})
      this.props.setNewRecordSelected(false)
      this.props.setQuerySubFieldTableData([])
      // Note: DO NOT reset additionalColumnsOptions here - it will be set by async getAdditionalColumns() in the later handler
      this.setState({
        mapData: null,
        kpiData: null,
        arcData: null,
        startPoint: null,
        endPoint: null,
        showCallLocation: false,
        selectedKpi: null,
        selectedMarkets: null,
        mapSelectedMarkets5G: [],
        selectedDistance: '',
        mapKPIDetails: [],
        rawData: [],
        rawColumns: [],
        subfieldsSelectedRow: [],
        eventsSelectedRow: [],
        eventType: null,
        selectedRecordEvents: {},
        ladderDiagramEvent: '',
        ladderDiagramEventsFullRow: [],
        showSector: false,
        estimatedLocationData: [],
        showGeoLocationLayer: false,
        geoLocationData: {},
        subscriberJourneyTowers: [],
        journey4GMarkets: [],
        journey5GMarkets: [],
        throughputIMSI: '',
        throughputObject: {},
        gradientColorMap: {}, // { columnId: { baseColor: '#ff0000', min: 0, max: 100 } }
        fwa_violator: false,
        showFwaViolationLayer: false,
        fwaViolationData: [],
        highlightedGeoLocation: null
      })
    }

    // Detect DMC status changes and reload layout if needed
   // Detect DMC status changes and reload layout if needed
    if (this.props.region !== prevProps.region) {
      const isDmcRegion = this.isDmcRegion()
      if (isDmcRegion !== this.state.prevIsDmcRegion && this.state.originalModel) {
        const reloadedModel = this.applyDmcLayoutFilter(this.state.originalModel)
        this.setState({
          model: reloadedModel,
          prevIsDmcRegion: isDmcRegion
        })
      } else if (isDmcRegion !== this.state.prevIsDmcRegion) {
        this.setState({ prevIsDmcRegion: isDmcRegion })
      }
    }

    if (localStorage.getItem(gotoConstants.QUERYSECTORDETAILS) && this.state.resetGridGoto) {
      this.props.setQuerySubFieldTableData([])
      this.setResetGridGoto(false)
    }
    if (prevState.throughputIMSI != this.state.throughputIMSI && this.state.throughputIMSI?.length > 0) {
      this.state.model.doAction(Actions.selectTab('throughput_chart'))
    }
    if (prevState.getDataButton !== this.state.getDataButton && this.state.getDataButton) {
      const getSummaryExistBorders = JSON.stringify(this.state.model.toJson().borders)?.includes('Summary')
      const getSummaryExistLayout = JSON.stringify(this.state.model.toJson().layout)?.includes('Summary')
      if (getSummaryExistBorders || getSummaryExistLayout) {
        this.state.model.doAction(Actions.selectTab('Rawreocrds'))
      }
    }
    if (prevState.callLocationLatLong !== this.state.callLocationLatLong) {
      this.drawSpiderLines(this.state.callLocationLatLong, this.state.rawData)
    }

    if (prevState.rawData !== this.state.rawData) {
      if (this.waitingForRawDataAfterGetData) {
        this.waitingForRawDataAfterGetData = false
        this.shouldAutoApplyMapFiltersAfterGetData = false
        this.setConfiguration()
      }

      if (this.state.IMSI_from_Killer_UE) {
        this.setConfiguration()
      }
    }

    if (prevProps.region !== this.props.region) {
      const prevIsDmcRegion =
        prevProps.vendor === 'MNI' && prevProps.region && !String(prevProps.region).includes('_MNI')
      const currentIsDmcRegion =
        this.props.vendor === 'MNI' && this.props.region && !String(this.props.region).includes('_MNI')
      const sameRegionType = prevProps.vendor === this.props.vendor && prevIsDmcRegion === currentIsDmcRegion

      if (prevIsDmcRegion || currentIsDmcRegion) {
        this.clearRegionScopedQueryState()
        this.props.setDisplayTime({ time: true, source: 'queryGrid' })
        this.plotPointsAndDrawLine(null, null)
        const prevVendor = region_config[prevProps.region]?.vendor ?? prevProps.vendor
        const nextVendor = region_config[this.props.region]?.vendor ?? this.props.vendor
        const vendorChanged = prevVendor !== nextVendor
         const catalogChanged = vendorChanged || !sameRegionType
        const preservedColumns = catalogChanged
          ? []
          : [
              ...(this.state.additionalColumns?.length > 0
                ? this.state.additionalColumns
                : (this.props.currentView?.view?.queryAdditionalColumns ?? []))
            ]
  
        this.setState({
          showCallLocation: false,
          rawData: [],
          mapData: [],
          rawColumns: [],
          subfieldsSelectedRow: [],
          eventsSelectedRow: [],
          eventType: null,
          selectedRecordEvents: {},
          ladderDiagramEvent: '',
          ladderDiagramEventsFullRow: [],
          thematicColorMap: {},
          selectedThematicColumn: '',
          ecdsCharts: getFreshECDSCharts(),
          mniCharts: getFreshMNICharts(),
          dmcCharts: getFreshDMCCharts(),
          chartType: [],
         // Only clear column-related state when the column catalog actually changes
        ...(catalogChanged && {
          additionalColumns: [],
          additionalColumnsOptions: [],
          totalCount: 0,
          selectedCount: 0,
          kpiExplorerData: []
        })
      })

       // Clear stale event-grid/ladder state without forcing the raw-record grid into a permanent loading state

        // Also clear Redux props for queryAdditionalColumns so modal doesn't show old values
        if (catalogChanged) {
        this.props.updateView('queryAdditionalColumns', [])
        this.props.updateView('queryAdditionalColumnsTotal', 0)
        this.props.updateView('queryDefaultColumnsTotal', 0)
        }

        this.setRecordEventData({})
        this.props.setNewRecordSelected(false)

        const region = window.sessionStorage.getItem('region') || ''
        const isDmcRegion =
          region_config[region]?.isDmcRegion || (region && !region.includes('_MNI') && this.props.vendor === 'MNI')

        if (this.props.vendor === 'ECDS' || sameRegionType) regionChanged = false
        else if (isDmcRegion)
          regionChanged = false // DMC regions should be treated like ECDS
        else regionChanged = true

        // Rebuild from full base layout so DMC -> non-DMC switch restores all tabs immediately.
        this.setLayoutModel(Model.fromJson(json))

        // Fetch and set additional columns (this will update additionalColumnsOptions in state)
        const mandatoryColumns = getMandatoryColumns(this.props.vendor)
        this.getAdditionalColumns().then((res) => {
          this.props.setQueryColumns(res[0])
          const additionalColumnsOptions = []
          const defaultColumns = []
          res[0] &&
            res[0]['additionalColumns'].forEach((each) => {
              additionalColumnsOptions.push(each)
            })
          res[0] &&
            res[0]['defaultColumns'].forEach((each) => {
              if (!mandatoryColumns.includes(each)) {
                additionalColumnsOptions.push(each)
                defaultColumns.push(each)
              }
            })

            const keptColumns = preservedColumns.filter(
              (col) => !mandatoryColumns.includes(col) && additionalColumnsOptions.includes(col)
            )
            this.setState({ additionalColumnsOptions: additionalColumnsOptions })
            if (!catalogChanged && keptColumns.length > 0) {
              // Only push an update if filtering (e.g. DMC-blocked columns) actually changed the list,
              // since handleAdditionalColumnsChange also resets the view's saved grid column state.
              const filteredKept = this.filterDmcAdditionalColumns(keptColumns)
              if (!_.isEqual(filteredKept, preservedColumns)) {
                this.handleAdditionalColumnsChange(filteredKept)
              }
              return
            }
          this.handleAdditionalColumnsChange(defaultColumns)
        })
      }
    }
    // this.lastSessionRegion = currentSessionRegion
    if (prevState.rawData !== this.state.rawData) {
      if (this.state.IMSI_from_Killer_UE) {
        this.setConfiguration()
      }
    }

    if (
      prevProps?.currentView?.viewname !== this.props.currentView.viewname &&
      this.props.currentView.viewname !== ''
    ) {
      this.didAutoApplyMapFiltersFromView = false
      this.shouldAutoApplyMapFiltersAfterGetData = false
      this.waitingForRawDataAfterGetData = false
      const view = this.props.currentView.view
      this.hydrateGeoLocationFromView(view)
      this.setState({
        selectedMarkets: view?.selectedMarkets,
        mapSelectedMarkets5G: view?.mapSelectedMarkets5G || [],
        selectedDistance: view?.selectedDistance,
        csvmaxlimit: view?.csvmaxlimit,
        mapKPIDetails: view.mapKPIDetails,
        kpiListObject: view?.kpiListObject || [],
        geoLocationKpiListObject: view?.geoLocationKpiListObject || [],
        network: view?.network,
        only_FWA: view?.only_FWA,
        showArc: view?.showArc,
        showSector: view?.showSector,
        threshold: view?.threshold,
        toggleSwitch: view?.toggleSwitch,
        chartType: view?.chartType ?? [],
        isSubfieldsGridNew: view?.subfieldToggle ?? true,
        isEventsGridNew: (() => {
          const region = window.sessionStorage.getItem('region') || ''
          const isDmcRegion = region_config[region]?.isDmcRegion === true
          const isLadderEnabled = this.props.vendor === 'ECDS' || (this.props.vendor === 'MNI' && isDmcRegion)
          const result = isLadderEnabled ? (view?.eventsGridToggle ?? true) : false
          return result
        })(),
        showCallLocation: view?.showCallLocation,
        defaultColor: view?.defaultColor,
        initialColor: view?.defaultColorChange ?? '#0000FF',
        showHeatMapLayer: view?.showHeatMapLayer,
        showGeoLocationLayer: view?.showGeoLocationLayer ?? false,
        showFwaViolationLayer: view?.showFwaViolationLayer ?? false,
        subfieldsSelectedRow: [],
        mapData: [],
        neTabledata: [],
        eventsSelectedRow: [],
        eventType: null
      }, () => {
        this.tryAutoApplyMapFiltersFromUrlView(view)
      })

      const savedChartTypes = Array.isArray(view?.chartType) ? view.chartType : []
      this.setState({
        ecdsCharts: getFreshECDSCharts(savedChartTypes),
        mniCharts: getFreshMNICharts(savedChartTypes),
        dmcCharts: getFreshDMCCharts(savedChartTypes)
      })

      this.props.setShowSector(view.showSector ?? false)
      this.setState({ showArc: view.showArc ?? false })

      this.setState({
        disablePlot:
          (view.showArc && view.selectedDistance !== '' && !view.showSector) ||
          (view.showSector && view.selectedMarkets?.length > 0 && !view.showArc) ||
          (view.showArc && view.showSector && view.selectedDistance !== '' && view.selectedMarkets?.length > 0)
            ? false
            : true
      })

      if (view?.layout !== prevProps.currentView?.view?.layout && view?.layout?.global) {
        let queryScreenLayout = view?.layout
        queryScreenLayout = dedupeLayoutNodeIds(queryScreenLayout)

        const selected = queryScreenLayout?.layout?.children[0]?.children[1]?.selected
        if (selected === 1) {
          this.setState({ currentChartTab: 'throughput' })
        }

        if (queryScreenLayout.borders[0]?.children[0]?.enableDrag === undefined) {
          queryScreenLayout = JSON.parse(JSON.stringify(json))
        }
        queryScreenLayout.borders[0].selected = view?.layout.borders[0]?.children.findIndex(
          (each) => each.id === 'configure'
        )

        // Use setLayoutModel to ensure DMC filter is applied
        this.setLayoutModel(Model.fromJson(queryScreenLayout))
      }
    }

    
    // Don't add configureMap tab for DMC regions
    const region = window.sessionStorage.getItem('region') || ''
    const isDmcRegion = region && !region.includes('_MNI') && this.props.vendor === 'MNI'

    // if (
    //   isDmcRegion &&
    //   this.state.model &&
    //   this.state.model._idMap &&
    //   this.state.model._idMap.configureMap === undefined
    // ) {
    //   this.state.model.doAction(
    //     Actions.addNode(
    //       {
    //         type: 'tab',
    //         id: 'configureMap',
    //         name: 'Map',
    //         component: 'configureMap',
    //         enableClose: false,
    //         show: false
    //       },
    //       this.state.model
    //         .getBorderSet()
    //         .getBorders()
    //         .find((b) => {
    //           return b.getLocation() === DockLocation.LEFT
    //         })
    //         .getId(),
    //       DockLocation.LEFT,
    //       3
    //     )
    //   )
    // }


    // uncomment below code if map tab is enabled
    if (prevState.network !== this.state.network || prevProps.region !== this.props.region) {
      this.getMarkets().then((res) => {
        const MarketOptions = []
        res &&
          res.Market.forEach((market) => {
            MarketOptions.push({ id: market, value: market, label: market })
          })
        this.setState({ MarketOptions: MarketOptions })
        const validMarkets =
          this.props.currentView?.view?.selectedMarkets?.filter((market) => res.Market.includes(market)) ?? []
        this.props.setSelectedMarkets(validMarkets)
        this.setState({ selectedMarkets: validMarkets })
        this.props.updateView('selectedMarkets', validMarkets)
      })
    }
    if (prevProps.region !== this.props.region) {
      this.setState({ goto: L.latLng() })
    }
    if (
      prevProps.queryScreenLayout !== this.props.queryScreenLayout &&
      Object.keys(this.props.queryScreenLayout).length > 0
    ) {
      let queryScreenLayout = dedupeLayoutNodeIds(this.props.queryScreenLayout)
      //check if docking is not added while loading views aka if its old view then reset the layout with the json from code
      if (queryScreenLayout.borders[0]?.children[0]?.enableDrag === undefined) {
        queryScreenLayout = JSON.parse(JSON.stringify(json))
      }
      //commented below code as real estate change is being overridden by default json structure
      //queryScreenLayout['borders'] = json['borders']
      //By default making filter tab as active
      queryScreenLayout.borders[0].selected = queryScreenLayout.borders[0]?.children.findIndex(
        (each) => each.id === 'configure'
      )

      this.setLayoutModel(Model.fromJson(queryScreenLayout))
    }
    if (
      prevProps.queryViewFilterConditions !== this.props.queryViewFilterConditions &&
      localStorage.getItem('QuerySectorDetails') === null &&
      this.props.queryViewFilterConditions
    ) {
      if (Object.keys(this.props.queryViewFilterConditions).length > 0) {
        this.setState({ disableGetData: false, mapData: undefined })
      } else {
        this.setState({ disableGetData: true, mapData: undefined })
      }
    }
    if (prevProps.vendor !== this.props.vendor) {
      this.setState({ mapData: undefined })
      this.props.vendor === 'MNI' && this.setLayoutModel(Model.fromJson(json))
      this.setState({
        ecdsCharts: getFreshECDSCharts(),
        mniCharts: getFreshMNICharts(),
        dmcCharts: getFreshDMCCharts(),
        chartType: []
      })
    }
    if (prevProps.displayMapPopup !== this.props.displayMapPopup && this.props.displayMapPopup) {
      const region = window.sessionStorage.getItem('region') || ''
      const isDmcRegion = region && !region.includes('_MNI') && region_config[region]?.vendor === 'MNI'
      this.state.model.doAction(Actions.deleteTab('event_map'))
      this.layoutRef.current.addTabToTabSet(this.state.model.getNodeById(MAP_TABSET_ID) ? MAP_TABSET_ID : 'chartMap', {
        type: 'tab',
        component: 'event_map',
        name: 'Map',
        id: 'event_map',
        enableDrop: false,
        enableDrag: false
        // enableFloat: true
      })
      this.props.setOpenMapPopup(false)
      const filterApplied = this.state.gridParams.api.isAnyFilterPresent() || false
      const rowData = []
      // if (filterApplied) {
      //   this.state.gridParams.api.forEachNodeAfterFilter((obj) => {
      //     rowData.push(obj.data)
      //   })
      // } else {
      this.state.gridParams.api.forEachNode((obj) => {
        rowData.push(obj.data)
      })
      //rowData.push(...this.state.gridParams.api.gridOptionsWrapper.getRowData())
      // }
      const filteredRowData = []
      rowData.forEach((e) => {
        const distanceValue = e?.[this.state.selectedDistance]
        if (
          distanceValue !== 'NA' &&
          distanceValue !== undefined &&
          distanceValue !== null &&
          `${distanceValue}`.trim() !== '' &&
          (this.state.selectedMarkets?.length
            ? this.state.selectedMarkets.includes(
                parseInt(e.Market_5G && e.Market_5G !== '' ? e.Market_5G : e.Market_4G)
              )
            : true)
        ) {
          if (this.props.vendor === 'ECDS') {
            if (
              this.state.mapKPIDetails?.length && e?.Event_Category
                ? this.state.mapKPIDetails.includes(e.Event_Category)
                : false
            ) {
              const eventObj = JSON.parse(JSON.stringify(e))
              eventObj.Event_Category = e.Event_Category
              filteredRowData.push(eventObj)
            }
            if (
              this.state.mapKPIDetails?.length && e?.VoLTE_VoNR_Category
                ? this.state.mapKPIDetails.some((kpi) => kpi.startsWith(e.VoLTE_VoNR_Category))
                : false
            ) {
              const volteVoNRObj = JSON.parse(JSON.stringify(e))
              volteVoNRObj.Event_Category = e['VoLTE_VoNR_Category']
              filteredRowData.push(volteVoNRObj)
            }
            if (
              this.state.mapKPIDetails?.length && e?.VoLTE_Category
                ? this.state.mapKPIDetails.includes(e.VoLTE_Category)
                : false
            ) {
              const volteObj = JSON.parse(JSON.stringify(e))
              volteObj.Event_Category = e['VoLTE_Category']
              filteredRowData.push(volteObj)
            }
          } else {
            const event_category = JSON.parse(JSON.stringify(e))
            const event_category1 = JSON.parse(JSON.stringify(e))
            const event_category2 = JSON.parse(JSON.stringify(e))
            const event_category3 = JSON.parse(JSON.stringify(e))
            const event_category4 = JSON.parse(JSON.stringify(e))
            const event_category5 = JSON.parse(JSON.stringify(e))
            const Volte_catogory = JSON.parse(JSON.stringify(e))
            const event_category6 = JSON.parse(JSON.stringify(e))
            const event_category7 = JSON.parse(JSON.stringify(e))
            const event_category8 = JSON.parse(JSON.stringify(e))
            const dmcSelectedKpis = this.state.mapKPIDetails || []
            const hasDmcCategoryValue = (value) => value !== undefined && value !== null && `${value}`.trim() !== ''
            const isDmcKpiSelected = (value) =>
              hasDmcCategoryValue(value) && value !== 'None' && dmcSelectedKpis.includes(value)
            // Main category (backend may return it as Event_Category or EVENT_CATEGORY)
            const dmcRecordCategory = resolveCategoryValue(e?.Event_Category, e?.EVENT_CATEGORY)
            const dmc5GCategory = e?.['5G_Event_Category_1']
            const dmcVolteVonrCategory = e?.['VoLTE_VoNR_Category']
            if (!region.includes('_MNI')) {
              if (!dmcSelectedKpis.length || isDmcKpiSelected(dmcRecordCategory)) {
                event_category6.Event_Category = dmcRecordCategory
                filteredRowData.push(event_category6)
              }
              if (
                hasDmcCategoryValue(dmc5GCategory) &&
                (!dmcSelectedKpis.length || isDmcKpiSelected(dmc5GCategory))
              ) {
                event_category7.Event_Category = dmc5GCategory
                filteredRowData.push(event_category7)
              }
              if (
                hasDmcCategoryValue(dmcVolteVonrCategory) &&
                (!dmcSelectedKpis.length || isDmcKpiSelected(dmcVolteVonrCategory))
              ) {
                event_category8.Event_Category = dmcVolteVonrCategory
                filteredRowData.push(event_category8)
              }
            }
            else {
            if (
              (event_category4?.['4G_CSL_Event'] !== 'None' &&
                (this.state.mapKPIDetails?.length && event_category4?.['4G_CSL_Event']
                  ? this.state.mapKPIDetails.includes(event_category4['4G_CSL_Event'])
                  : true)) ||
              !this.state.mapKPIDetails?.length
            ) {
              event_category4.Event_Category = event_category4['4G_CSL_Event']
              filteredRowData.push(event_category4)
            }
            if (
              (event_category5?.['5G_CSL_Event_1'] !== 'None' &&
                (this.state.mapKPIDetails?.length && event_category5?.['5G_CSL_Event_1']
                  ? this.state.mapKPIDetails.includes(event_category5['5G_CSL_Event_1'])
                  : true)) ||
              !this.state.mapKPIDetails?.length
            ) {
              event_category5.Event_Category = event_category5['5G_CSL_Event_1']
              filteredRowData.push(event_category5)
            }
            if (
              (this.state.mapKPIDetails?.length && event_category?.RRCCategory
                ? this.state.mapKPIDetails.includes(event_category.RRCCategory)
                : true) ||
              !this.state.mapKPIDetails?.length
            ) {
              event_category.Event_Category = event_category.RRCCategory
              filteredRowData.push(event_category)
            }
            if (
              event_category1?.ProcCategory1 !== 'None' &&
              ((this.state.mapKPIDetails?.length && event_category1?.ProcCategory1
                ? this.state.mapKPIDetails.includes(event_category1.ProcCategory1)
                : true) ||
                !this.state.mapKPIDetails?.length)
            ) {
              event_category1.Event_Category = event_category1.ProcCategory1
              filteredRowData.push(event_category1)
            }
            if (
              event_category2?.ProcCategory2 !== 'None' &&
              ((this.state.mapKPIDetails?.length && event_category2?.ProcCategory2
                ? this.state.mapKPIDetails.includes(event_category2.ProcCategory2)
                : true) ||
                !this.state.mapKPIDetails?.length)
            ) {
              event_category2.Event_Category = event_category2.ProcCategory2
              filteredRowData.push(event_category2)
            }
            if (
              event_category3?.ProcCategory3 !== 'None' &&
              ((this.state.mapKPIDetails?.length && event_category3?.ProcCategory3
                ? this.state.mapKPIDetails.includes(event_category3.ProcCategory3)
                : true) ||
                !this.state.mapKPIDetails?.length)
            ) {
              event_category3.Event_Category = event_category3.ProcCategory3
              filteredRowData.push(event_category3)
            }
            if (
              (Volte_catogory?.['VoLTE_Category'] !== 'None' &&
                (this.state.mapKPIDetails?.length && Volte_catogory?.['VoLTE_Category']
                  ? this.state.mapKPIDetails.includes(Volte_catogory['VoLTE_Category'])
                  : true)) ||
              !this.state.mapKPIDetails?.length
            ) {
              Volte_catogory.Event_Category = Volte_catogory['VoLTE_Category']
              filteredRowData.push(Volte_catogory)
            }
          }
          }
          getVoiceKpis(e)
            .filter((kpi) => this.state.mapKPIDetails?.includes(kpi))
            .forEach((kpi) => filteredRowData.push({ ...e, Event_Category: kpi }))
        }
      })
      const carrierKeys = []
      const mappedData = []
      if (filteredRowData && filteredRowData?.length > 0) {
        // const distanceData = filteredRowData.map((e) => e[this.state.selectedDistance])
        // const minRow = Math.min(...distanceData)
        // const maxRow = Math.max(...distanceData)
        // const binSize = []
        // for (let i = minRow; i < maxRow; i + 0.05) {
        //   const inc = parseFloat(parseFloat(i) + 0.05).toFixed(2)
        //   binSize.push([i, inc])
        //   i = inc
        // }
        // binSize.push([binSize[binSize.length - 1], maxRow])

        const groupByCarrierKey = this.groupBy(
          filteredRowData,
          // binSize,
          // minRow,
          'Market_4G',
          'Carrier_4G',
          'eNB',
          'Sector_4G',
          'Market_5G',
          'Carrier_5G',
          'gNB',
          'Sector_5G',
          'DU',
          'Event_Category',
          this.state.selectedDistance
        )
        const headers = `carrier_key,${this.state.selectedDistance},recordCount`
        const totalKPICount = {}
        const mappedValues = groupByCarrierKey.map((obj) => {
          const record = obj[0]
          const carrier_key =
            record.Market_5G &&
            record.Market_5G !== undefined &&
            record.Market_5G !== '' &&
            record.gNB &&
            record.gNB !== undefined &&
            record.gNB !== '' &&
            record.Sector_5G &&
            record.Sector_5G !== undefined &&
            record.Sector_5G !== '' &&
            record.Carrier_5G &&
            record.Carrier_5G !== undefined &&
            record.Carrier_5G !== '' &&
            record.DU &&
            record.DU !== undefined &&
            record.DU !== ''
              ? `${record.Market_5G}_${record.gNB}_${record.DU}_${record.Sector_5G}_${record.Carrier_5G}`
              : `${record.Market_4G}_${record.eNB}_${record.Sector_4G}_${record.Carrier_4G}`
          if (!carrierKeys.includes(carrier_key)) {
            carrierKeys.push(carrier_key)
          }
          const cateList = {}
          const getSelectedKPI = this.state.mapKPIDetails
          obj.forEach((e) => {
            // Case-insensitive KPI lookup only for DMC regions; other vendors keep the original exact lookup
            const kpi = isDmcRegion
              ? getDistanceBinKpiCode(e?.Event_Category)
              : distanceBinColors[e?.Event_Category]
            cateList[kpi] ? (cateList[kpi] += 1) : (cateList[kpi] = 1)
            totalKPICount[kpi]
              ? (totalKPICount[kpi] = totalKPICount[kpi] > cateList[kpi] ? totalKPICount[kpi] : cateList[kpi])
              : (totalKPICount[kpi] = cateList[kpi])
          })
          const cateListKey = JSON.stringify(cateList).replaceAll(',', '-')

          return (
            carrier_key +
            ',' +
            record[this.state.selectedDistance] +
            ',' +
            obj.length +
            ',' +
            JSON.stringify(cateList).replaceAll(',', '-')
          )
        })
        this.setState({ totalKPICount: totalKPICount })
        mappedData.push(...mappedValues)
      } else if (this.state.showArc) {
        // window.alertert('No distance measurements available for selected KPIs')
        this.props.setPlotFlag(false)
      }

      const { startTime, endTime } = getStartAndEndTime('last60mins', this.props.queryTimeInterval)
      const timezone = region_config[this.props.region]?.timeZone
      const username = getCookie('usernameHeader')

      const requestBody = {
        startDate: startTime,
        endDate: endTime,
        responseFormat: 'GeoJson',
        marketIds: this.state.selectedMarkets,
        gnbEnbIds: [],
        sectorIds: [],
        carrierIds: [],
        loadProperties: false,
        region: this.props.region + (this.state.toggleSwitch ? '_5G' : '_4G'),
        timezone,
        username,
        carrierKeys: carrierKeys,
        geometrySize: 'small'
      }
      const objKey = {
        startDate: startTime,
        endDate: endTime,
        region: this.props.region + (this.state.toggleSwitch ? '_5G' : '_4G'),
        timezone: region_config[this.props.region]?.timeZone,
        username: username,
        radiusField: this.state.selectedDistance,
        kpiFields: this.state.mapKPIDetails || [],
        queryData: mappedData,
        splitByCarrier: this.state.splitByCarrier === 'Yes' ? true : false
      }
      const vendor = region_config[this.props.region]?.vendor ?? 'MNI'
      const isDmcRegionPlot = isDmcRegionForRouting(this.props.region)
      const vendorConfig = API_Config[vendor]
      const url = isDmcRegionPlot ? (vendorConfig.mapUrlDMC ?? vendorConfig.queryMapUrl + '_V2') : vendorConfig.queryMapUrl + '_V2'
      const hostname = vendor === 'ECDS' ? ecdsmapHostName : mapHostName
      try {
        const reqbody = {
          ...objKey,
          region: window.sessionStorage.getItem('region'),
          timezone: region_config[window.sessionStorage.getItem('region')].timeZone,
          username: getCookie('usernameHeader')
        }
        const binHostName = this.props.vendor === 'ECDS' ? distanceBinHostName : pcmddistanceBinHostName
        const binUrl = this.props.vendor === 'ECDS' ? '/ecdsquerywebservices' : this.props.vendor === 'MNI' && !this.props.region.includes('_MNI') ? '/dmcquerywebservices' : '/querywebservices'
        Promise.all([
          this.state.showArc &&
            axios.post(ssl + binHostName + binUrl + API_Config[this.props.vendor].distanceBinUrl, reqbody, {
              timeout: 40000
            }),
          this.state.showSector && axios.post(ssl + hostname + url, requestBody, { timeout: 80000 })
        ]).then((res) => {
          this.props.setPlotFlag(false)
          this.setState({
            mapData: res[1]?.data?.data || [],
            arcData: {
              features: [...((this.state.showArc && res[0].data?.data?.features) || [])],
              type: 'FeatureCollection'
            }
          })
        })
      } catch (errors) {
        // window.alertert('Unable to fetch data')
        this.props.setPlotFlag(false)
        // eslint-disable-next-line no-console
        console.error(errors)
        return []
      }
    }

    if (prevProps.showSector !== this.props.showSector) {
      this.setState({ showSector: this.props.showSector })
      this.props.updateView('showSector', this.props.showSector)
    }

    if (prevProps.displaySummary !== this.props.displaySummary && this.props.displaySummary) {
      //this.state.model.doAction(Actions.deleteTab('summary'))
      const getSummaryExistBorders = JSON.stringify(this.state.model.toJson().borders)?.includes('Summary')
      const getSummaryExistLayout = JSON.stringify(this.state.model.toJson().layout)?.includes('Summary')
      if (!getSummaryExistBorders && !getSummaryExistLayout) {
        this.layoutRef.current.addTabToActiveTabSet({
          type: 'tab',
          component: 'summary',
          name: 'Summary',
          id: 'summary',
          enableDrop: true,
          enableDrag: true
        })
      } else {
        this.state.model.doAction(Actions.selectTab('summary'))
      }
      this.props.setOpenSummary(false)
    }

    if (this.state.additionalColumnsOptions?.length !== prevState.additionalColumnsOptions?.length) {
      if (this.state.additionalColumnsOptions?.length > 0) {
      }
    }

    if (prevProps.resetToStandardView !== this.props.resetToStandardView) {
      this.setState({
        chartType: [],
        ecdsCharts: getFreshECDSCharts(),
        mniCharts: getFreshMNICharts(),
        dmcCharts: getFreshDMCCharts()
      })
      this.props.updateView('chartType', [])
      this.getAdditionalColumns().then((res) => {
        this.props.setQueryColumns(res[0])
      })
      //this.props.SetresetToStandardView(false)
    }
    if (prevProps.isFilterApplied !== this.props.isFilterApplied && this.props.isFilterApplied) {
      //this.state.model.doAction(Actions.deleteTab('summary'))
      const config = this.state.model.toJson()
      config.borders[0].selected = -1
      this.setLayoutModel(Model.fromJson(config))
      // if (!this.state.disablePlot && this.props.vendor !== 'ECDS') {
      //   this.props.setOpenMapPopup(true)
      //   this.props.setPlotFlag(true)
      // }
    }

    if (prevProps.newViewLoaded !== this.props.newViewLoaded && this.props.newViewLoaded) {
      this.setState({
        mapKPIDetails: this.props.mapKPIDetails,
        selectedMarkets: this.props.selectedMarkets,
        selectedDistance: this.props.selectedDistance,
        toggleSwitch: this.props.toggleSwitch
      })
      if (this.props.selectedMarkets.length > 0 || this.props.selectedDistance.length > 0) {
        this.setState({ disablePlot: false })
      }
    }
    const layoutrefvalue = this.layoutRef.current.currentDocument
    if (layoutrefvalue.getElementsByClassName('flexlayout__border_button').length > 0) {
      const elements = this.layoutRef.current.currentDocument.getElementsByClassName('flexlayout__border_button')
      for (let index = 0; index < elements.length; index++) {
        const element = elements[index]
        if (element.innerText === 'View') {
          element.title =
            'The View tab is used to save user defined settings across all panes,grids, and tabs in the screen. This can be used to share views with other users'
        } else if (element.innerText === 'Chart') {
          element.title = 'Used to configure Charts pane'
        } else if (element.innerText === 'Columns') {
          element.title = 'Select Columns to be displayed in the Raw Records grid view'
        } else if (element.innerText === 'Query Builder') {
          element.title =
            'Use the Query Builder in this tab to query data from the database and display in the Raw Records grid view. Any field in the database can be used in this query. This can be used for custom ad-hoc queries using multiple conditions and fields'
        } else if (element.innerText === 'Filters') {
          element.title =
            'Use the Filters in this tab to query data from the database and display in the Raw Records grid view. This contains the primary fields most users need to query by'
        }
      }
    }

    //add logic to get Raw Records
    if (this.layoutRef?.current?.currentDocument?.getElementsByClassName('flexlayout__tab_button_content').length > 0) {
      const elements = this.layoutRef.current.currentDocument.getElementsByClassName('flexlayout__tab_button_content')
      for (let index = 0; index < elements.length; index++) {
        const element = elements[index]
        if (element.innerText === 'Raw Records') {
          element.title =
            'Used to display raw records from the database. Double click on any record to load the Events grid view. Right click on any record to see additional tools for data analysis, navigations, and exporting'
        } else if (element.innerText === 'Chart') {
          element.title = 'Used to configure Charts pane'
        }
      }
    }

    //add logic to get event and subfields
    if (this.layoutRef?.current?.currentDocument?.getElementsByClassName('flexlayout__tabset_header').length > 0) {
      const elements = this.layoutRef.current.currentDocument.getElementsByClassName('flexlayout__tabset_header')
      for (let index = 0; index < elements.length; index++) {
        const element = elements[index]
        if (element.innerText === 'Subfields') {
          element.title =
            'After double clicking on a row in the Events grid view this will display the subfields for that event or report'
        } else if (element.innerText === 'Events') {
          element.title =
            'After double clicking on a record in the Raw Records grid, this view displays the events and reports that occured during that record. A site information row will also be included to see Atoll derived data for the record. Double click on any row to load the subfields for that report in the Subfields grid view'
        }
      }
    }

    if (this.props.showPopup && this.isMaximized) {
      const data = this.layoutRef.current.currentDocument.getElementsByClassName('flexlayout__tab')
      for (let index = 0; index < data.length; index++) {
        const element = data[index]
        if (element.className === 'flexlayout__tab' && element.style.zIndex) {
          this.maximisedIndex = index
          this.layoutRef.current.currentDocument.getElementsByClassName('flexlayout__tab')[index].style.zIndex = 'unset'
        }
      }
    } else if (this.maximisedIndex > 0) {
      this.layoutRef.current.currentDocument.getElementsByClassName('flexlayout__tab')[
        this.maximisedIndex
      ].style.zIndex = 100
      this.maximisedIndex = 0
    }

    if (!json?.borders?.[0]?.children?.find((obj) => obj.id === 'geofences')) {
      const geofenceObj = {
        type: 'tab',
        id: 'geofences',
        name: 'Geo-Fences',
        component: 'geofences',
        enableClose: false,
        enableDrop: false,
        enableDrag: false
      }
      json?.borders?.[0]?.children?.push(geofenceObj)
      this.setState({ model: Model.fromJson(json) })
    }
    if (localStorage.getItem('showCPNIDialog') && this.state.showCPNI) {
      this.setState({ showQueryData: false })
      localStorage.removeItem('showCPNIDialog')
    }
    if (prevProps.showFWAQueryTest !== this.props.showFWAQueryTest && this.props.showFWAQueryTest) {
      const config = this.state.model.toJson()
      //const fwaTabExistsInLayout = JSON.stringify(config?.layout?.children)?.includes('fwaTest')
      let fwaTabExistsInLayout = false
      const matchingObject = this.findTabsById(config.layout.children, 'fwaTest')

      if (matchingObject) {
        fwaTabExistsInLayout = true
      } else {
        fwaTabExistsInLayout = false
      }
      const fwaTestTab = fwaTabExistsInLayout
        ? matchingObject
        : config?.borders?.[1]?.children?.find((obj) => obj.id === 'fwaTest')
      if (!fwaTestTab) {
        const fwaTestObj = {
          type: 'tab',
          id: 'fwaTest',
          name: 'FWA Test',
          component: 'fwaTest',
          enableClose: false,
          enableDrop: true,
          enableDrag: true,
          className: 'tab-blink-green'
        }
        config?.borders?.[1]?.children?.push(fwaTestObj)
        const fwaTestTab = fwaTestObj
      } else {
        fwaTestTab.className = 'tab-blink-green'
        this.setLayoutModel(Model.fromJson(config))
      }
      this.setState({ showAnalyticsLoading: true })
      this.setLayoutModel(Model.fromJson(config))
      this.getFWAQueryData().then((res) => {
        this.setState({ showAnalyticsLoading: false })
        sessionStorage.removeItem('fwaQueryMdn')
        const data = res?.data
        const resultData = data?.resultData
        const resultHeader = data?.resultHeader

        if (!data || data.length === 0) {
          this.removeBlinkingClass()
          this.showToast('No records found for the specified criteria.', 'warning')
          return
        }
        this.setState({ fwaQueryResultData: data }, () => {
          this.applyBlinkingClass()
          if (resultData?.length > 0) {
            this.showToast('FWA Query test report is Successfully loaded', 'success')
          } else if (resultHeader?.length > 0) {
            const resultContent = `${resultHeader[0]?.code}-${resultHeader[0]?.explanation}`
            this.showToast(resultContent, 'warning')
          } else {
            this.showToast('No records found for the specified criteria.', 'warning')
          }
          if (!fwaTabExistsInLayout) {
            const config = this.state.model.toJson()
            if (resultData?.length > 0 || resultHeader?.length > 0) {
              if (config.borders[1]) {
                config.borders[1].selected = config.borders[1].children.findIndex((each) => each.id === 'fwaTest')
              }
              this.setState({ model: Model.fromJson(config) })
            }
          }
        })
      })
    }
  }

  prepareFwaViolationData = () => {
    if (this.state.rawData && this.state.rawData.length > 0) {
      const fwaData = this.state.rawData
        .filter(
          (record) =>
            record.FWA_Violation_Flag === 'Y' &&
            record.Est_Latitude &&
            record.Est_Longitude &&
            record.Est_Latitude !== 'NA' &&
            record.Est_Longitude !== 'NA'
        )
        .map((record, index) => ({
          id: index,
          lat: parseFloat(record.Est_Latitude),
          lng: parseFloat(record.Est_Longitude),
          color: '#FF0000',
          data: record
        }))
      this.setState({ fwaViolationData: fwaData })
    }
  }

  prepareEstimatedLocationData = () => {
    if (this.state.rawData && this.state.rawData.length > 0) {
      const selectedColumn = this.state.selectedThematicColumn
      const hasThematic = selectedColumn && this.state.thematicColorMap[selectedColumn]

      const getThematicColor = (record) => {
        if (!hasThematic) return null
        const raw = record[selectedColumn]
        if (raw === null || raw === undefined || raw === '' || raw === 'NA') return null
        const normalized = typeof raw === 'string' ? raw.trim() : String(raw)
        const { bg } = getHashColor(normalized)
        return bg
      }
      const estimatedLocations = this.state.rawData
        .filter(
          (record) =>
            record.Est_Latitude && record.Est_Longitude && record.Est_Latitude !== 'NA' && record.Est_Longitude !== 'NA'
        )
        .map((record, index) => {
          const matchingKpi = this.state.geoLocationKpiListObject.find((kpi) => kpi.value === record.Event_Category)

          let locationColor
          if (matchingKpi && matchingKpi.checked) {
            locationColor = matchingKpi.color
          } else {
            const thematicColor = getThematicColor(record)
            locationColor = thematicColor || '#0096FF'
          }

          return {
            id: index,
            lat: parseFloat(record.Est_Latitude),
            lng: parseFloat(record.Est_Longitude),
            hexId: record.H3_HexId_Res9,
            color: locationColor,
            data: { ...record, Event_Category: record.Event_Category } // Store full record for popup/details
          }
        })

      this.setState({ estimatedLocationData: estimatedLocations })
    }
  }

  prepareEstimatedLocationSpiderLines = (rawData) => {
    if (!rawData || rawData.length === 0) return []

    const spiderLines = []

    rawData.forEach((record, index) => {
      // Check if record has estimated location
      if (
        !record.Est_Latitude ||
        !record.Est_Longitude ||
        record.Est_Latitude === 'NA' ||
        record.Est_Longitude === 'NA'
      ) {
        return
      }

      const recordLocation = {
        lat: parseFloat(record.Est_Latitude),
        lng: parseFloat(record.Est_Longitude)
      }

      // Check for 4G serving cell
      const has4G =
        record['Lat 4g Source'] &&
        record['Long 4g Source'] &&
        record['Lat 4g Source'] !== '' &&
        record['Long 4g Source'] !== ''

      // Check for 5G secondary connection
      const has5G =
        record['Lat 5G Target'] &&
        record['Long 5G Target'] &&
        record['Lat 5G Target'] !== '' &&
        record['Long 5G Target'] !== '' &&
        record.Market_5G &&
        record.Market_5G !== '' &&
        record.gNB &&
        record.gNB !== ''

      // Add 4G spider line if available
      if (has4G) {
        spiderLines.push({
          id: `spider-4g-${index}`,
          recordLocation: recordLocation,
          cellLocation: {
            lat: parseFloat(record['Lat 4g Source']),
            lng: parseFloat(record['Long 4g Source'])
          },
          cellType: '4G',
          cellLabel: `${record.Market_4G || ''}_${record.eNB || ''}_${record.Sector_4G || ''}_${record.Carrier_4G || ''}`,
          color: '#FF0000' // Red for 4G
        })
      }

      // Add 5G spider line if available (secondary connection)
      if (has5G) {
        spiderLines.push({
          id: `spider-5g-${index}`,
          recordLocation: recordLocation,
          cellLocation: {
            lat: parseFloat(record['Lat 5G Target']),
            lng: parseFloat(record['Long 5G Target'])
          },
          cellType: '5G',
          cellLabel: `${record.Market_5G || ''}_${record.gNB || ''}_${record.DU || ''}_${record.Sector_5G || ''}_${record.Carrier_5G || ''}`,
          color: '#8B00FF' // Green for 5G
        })
      }
    })

    return spiderLines
  }

  drawSpiderLinesForRecord = (record) => {
    if (!record) return
    const spiderLines = this.prepareEstimatedLocationSpiderLines([record])
    this.setState({
      estimatedLocationSpiderLines: spiderLines,
      showSpiderLines: spiderLines.length > 0,
      activeSpiderLineRecord: record
    })
    // Also fly to the record location on the map // Below line causes the zoom-in:
    if (record.Est_Latitude && record.Est_Longitude) {
      this.setState({ goto: L.latLng(Number(record.Est_Latitude), Number(record.Est_Longitude)) })
    }
  }

  clearRecordSpiderLines = () => {
    this.setState({ estimatedLocationSpiderLines: [], showSpiderLines: false, activeSpiderLineRecord: null })
  }

  handleClearJourney = () => {
    clearInterval(this._journeyPlayInterval)
    this._journeyPlayInterval = null
    this.setState({
      estimatedLocationData: [],
      estimatedLocationSpiderLines: [],
      showGeoLocationLayer: false,
      journeyPlayIndex: -1,
      journeyPlaying: false,
      activeSpiderLineRecord: null,
      journeySubscriberKpiFields: [],
      subscriberJourneyTowers: [],
      journey4GMarkets: [],
      journey5GMarkets: [],
      showJourney4GSectorLayer: false,
      showJourney5GSectorLayer: false,
      getSubscriberJourneyFromFilter: false,
      journeyResetToken: (this.state.journeyResetToken || 0) + 1
    })
  }
  prepareFwaViolationData = () => {
    if (this.state.rawData && this.state.rawData.length > 0) {
      const fwaData = this.state.rawData
        .filter(
          (record) =>
            record.FWA_Violation_Flag === 'Y' &&
            record.Est_Latitude &&
            record.Est_Longitude &&
            record.Est_Latitude !== 'NA' &&
            record.Est_Longitude !== 'NA'
        )
        .map((record, index) => ({
          id: index,
          lat: parseFloat(record.Est_Latitude),
          lng: parseFloat(record.Est_Longitude),
          color: '#FF0000',
          data: record
        }))
      this.setState({ fwaViolationData: fwaData })
    }
  }

  handleGridRowGeoHighlight = (record) => {
    if (record?.Est_Latitude && record?.Est_Longitude) {
      this.setState({
        highlightedGeoLocation: {
          lat: parseFloat(record.Est_Latitude),
          lng: parseFloat(record.Est_Longitude)
        }
      })
    } else {
      this.setState({ highlightedGeoLocation: null })
    }
  }

  handleGradientColorUpdate = (gradientColorMap) => {
    this.setState({ gradientColorMap })
    // this.setState({ gradientColorMap }, () => {
    // Re-prepare estimated location data when gradient colors change
    // if (this.props.region === 'Florida') {
    //   this.prepareEstimatedLocationData()
    // }
    // })
  }

  handleThematicColorUpdate = (thematicColumns) => {
    const thematicColumnIds = Object.keys(thematicColumns || {})
    const currentSelected = this.state.selectedThematicColumn

    // Auto-select first column if none selected, or clear if removed
    let selectedThematicColumn = currentSelected
    if (thematicColumnIds.length === 0) {
      selectedThematicColumn = ''
    } else if (!currentSelected || !thematicColumnIds.includes(currentSelected)) {
      selectedThematicColumn = thematicColumnIds[0]
    }

    this.setState({ thematicColorMap: thematicColumns, selectedThematicColumn }, () => {
      if (GEOLOCATION_REGION.includes(this.props.region)) {
        this.prepareEstimatedLocationData()
      }
    })
  }
  handleSubscriberJourneyToggle = (value) => {
    this.setState({ getSubscriberJourneyFromFilter: value })
  }

  handleFilterSubscriberJourney = async () => {
    const msisdn = this.props.currentView?.view?.conditions?.Subscriber_MSISDN
    if (!msisdn) return

    const queryTimeFrame = this.props.currentView?.view?.timeFrame
    const queryTimeInterval = this.props.queryTimeInterval
    let { startTime: startDate, endTime: endDate } = getStartAndEndTime(queryTimeFrame, queryTimeInterval)

    if (queryTimeFrame === 'SpecificInterval' && queryTimeInterval?.length === 2) {
      startDate = moment(queryTimeInterval[0]).format('YYYY-MM-DD HH:mm:ss.SSS')
      endDate = moment(queryTimeInterval[1]).format('YYYY-MM-DD HH:mm:ss.SSS')
    }

    const region = window.sessionStorage.getItem('region') || this.props.region
    const timezone = region_config[region]?.timeZone || 'US/Eastern'
    const username = getCookie('usernameHeader') ?? ''

    const payload = {
      startDate,
      endDate,
      thresholdValue: 50000,
      filterCondition: {
        Subscriber_MSISDN: [msisdn]
      },
      region,
      timezone,
      username
    }

    this.setState({ subscriberJourneyLoading: true, loading: true })

    try {
      // Determine if this is a DMC region (ends with _dmc)
      const isDmcRegion = region && !region.includes('_MNI') && region_config[region]?.vendor === 'MNI'
      const serviceName = isDmcRegion ? 'dmcquerywebservices' : 'ecdsquerywebservices'
      const endpoint = isDmcRegion
        ? '/query_screen_home_ecds_ordered_timezone/subscriberjourney'
        : '/query_screen_home_ecds_ordered_timezone/v2/subscriberjourney'

      const response = await axios.post(ssl + distanceBinHostName + '/' + serviceName + endpoint, payload, {
        timeout: 60000
      })

      const responseData = response?.data?.data?.[0]
      if (!responseData) {
        window.alert('No subscriber journey data returned')
        this.setState({ subscriberJourneyLoading: false, loading: false })
        return
      }

      const records = responseData.result || []
      const columnOrder = responseData.columnOrder || []

      const estimatedLocations = records
        .map((record, index) => {
          let lat = null
          let lng = null

          const isValidCoord = (v) => v !== null && v !== undefined && v !== '' && v !== 'NA' && isFinite(parseFloat(v))

          if (isValidCoord(record.Est_Latitude) && isValidCoord(record.Est_Longitude)) {
            lat = parseFloat(record.Est_Latitude)
            lng = parseFloat(record.Est_Longitude)
          } else if (isValidCoord(record['Lat 4g Source']) && isValidCoord(record['Long 4g Source'])) {
            lat = parseFloat(record['Lat 4g Source'])
            lng = parseFloat(record['Long 4g Source'])
          } else if (isValidCoord(record['Lat 5G Target']) && isValidCoord(record['Long 5G Target'])) {
            lat = parseFloat(record['Lat 5G Target'])
            lng = parseFloat(record['Long 5G Target'])
          }

          if (lat === null || lng === null || isNaN(lat) || isNaN(lng)) return null

          const rsrp = parseFloat(record.UE_MOBILITY_EVAL_SERVING_RSRP)
          const rsrq = parseFloat(record.UE_MOBILITY_EVAL_SERVING_RSRQ)
          const signalBad = record.SIGNAL_BAD === true || (!isNaN(rsrp) && rsrp < -112) || (!isNaN(rsrq) && rsrq < -11)
          const sev = (record.CONNECTION_SEVERITY || '').toLowerCase()
          let locationColor = signalBad ? '#dd6b20' : '#38a169'
          if (sev === 'red') locationColor = '#e53e3e'
          else if (sev === 'amber' && locationColor === '#38a169') locationColor = '#dd6b20'

          return { id: index, lat, lng, color: locationColor, data: { ...record } }
        })
        .filter(Boolean)

      const sortedEstimatedLocations = estimatedLocations.slice().sort((a, b) => {
        const aTime = a?.data?.EndTime
        const bTime = b?.data?.EndTime
        const aNum = aTime !== undefined ? Number(aTime) : NaN
        const bNum = bTime !== undefined ? Number(bTime) : NaN
        if (!isNaN(aNum) && !isNaN(bNum)) return aNum - bNum
        const aDate = aTime ? new Date(aTime).getTime() : NaN
        const bDate = bTime ? new Date(bTime).getTime() : NaN
        if (!isNaN(aDate) && !isNaN(bDate)) return aDate - bDate
        return 0
      })

      const towers4G = (responseData.matched_towers_4G || []).map((t) => ({ ...t, towerType: '4G' }))
      const towers5G = (responseData.matched_towers_5G || []).map((t) => ({ ...t, towerType: '5G' }))

      const journey4GMarkets = [
        ...new Set(
          records
            .map((r) => r.Market_4G)
            .filter((v) => v !== null && v !== undefined && v !== '')
            .map((v) => String(v))
        )
      ]
      const journey5GMarkets = [
        ...new Set(
          records
            .map((r) => r.Market_5G)
            .filter((v) => v !== null && v !== undefined && v !== '')
            .map((v) => String(v))
        )
      ]

      this.setState({
        rawData: records,
        rawColumns: this.filterRawRecordColumns(columnOrder),
        estimatedLocationData: sortedEstimatedLocations,
        showGeoLocationLayer: true,
        subscriberJourneyTowers: [...towers4G, ...towers5G],
        journey4GMarkets,
        journey5GMarkets,
        subscriberJourneyLoading: false,
        loading: false,
        isGetDataClicked: true
      })
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Subscriber journey API error (filter):', error)
      window.alert('Failed to fetch subscriber journey data')
      this.setState({ subscriberJourneyLoading: false, loading: false })
    }
  }

  setJourneyPlaySpeed = (speed) => {
    this.setState({ journeyPlaySpeed: speed }, () => {
      if (this.state.journeyPlaying) {
        clearInterval(this._journeyPlayInterval)
        this._journeyPlayInterval = null
        this.startJourneyPlay()
      }
    })
  }

  startJourneyPlay = () => {
    const total = this.state.estimatedLocationData.length
    if (total === 0) return
    const startIdx =
      this.state.journeyPlayIndex < 0 || this.state.journeyPlayIndex >= total - 1 ? 0 : this.state.journeyPlayIndex
    this.setState({ journeyPlaying: true, journeyPlayIndex: startIdx })
    const playSpeed = this.state.journeyPlaySpeed || 1500
    this._journeyPlayInterval = setInterval(() => {
      this.setState((prev) => {
        const next = prev.journeyPlayIndex + 1
        if (next >= prev.estimatedLocationData.length) {
          clearInterval(this._journeyPlayInterval)
          this._journeyPlayInterval = null
          return { journeyPlaying: false, journeyPlayIndex: prev.estimatedLocationData.length - 1 }
        }
        return { journeyPlayIndex: next }
      })
    }, playSpeed)
  }

  pauseJourneyPlay = () => {
    clearInterval(this._journeyPlayInterval)
    this._journeyPlayInterval = null
    this.setState({ journeyPlaying: false })
  }

  stopJourneyPlay = () => {
    clearInterval(this._journeyPlayInterval)
    this._journeyPlayInterval = null
    this.setState({ journeyPlaying: false, journeyPlayIndex: -1 })
  }

  clearJourneyData = () => {
    clearInterval(this._journeyPlayInterval)
    this._journeyPlayInterval = null
    this.setState({
      journeyPlaying: false,
      journeyPlayIndex: -1,
      estimatedLocationData: [],
      subscriberJourneyTowers: [],
      journey4GMarkets: [],
      journey5GMarkets: [],
      showGeoLocationLayer: false,
      showJourney4GSectorLayer: false,
      showJourney5GSectorLayer: false
    })
  }

  applyBlinkingClass = () => {
    const config = this.state.model.toJson()
    const fwaTestTabInLayout = this.findTabsById(config.layout.children, 'fwaTest')
    const fwaTestTab =
      fwaTestTabInLayout === null
        ? config?.borders?.[1]?.children?.find((obj) => obj.id === 'fwaTest')
        : fwaTestTabInLayout
    if (fwaTestTab) {
      fwaTestTab.className = 'tab-red'
      this.setLayoutModel(Model.fromJson(config))
    }
    setTimeout(() => {
      this.removeBlinkingClass()
    }, 5000)
  }

  removeBlinkingClass = () => {
    const config = this.state.model.toJson()
    const fwaTestTabInLayout = this.findTabsById(config.layout.children, 'fwaTest')
    const fwaTest =
      fwaTestTabInLayout === null
        ? config?.borders?.[1]?.children?.find((obj) => obj.id === 'fwaTest')
        : fwaTestTabInLayout
    if (fwaTest) {
      fwaTest.className = ''
      this.setLayoutModel(Model.fromJson(config))
    }
  }

  checkCPNIDialog = (showPopupCPNI, overrideFilterCondition = null) => {
    if (overrideFilterCondition && typeof overrideFilterCondition === 'object') {
      this.setState({ pendingQueryFilterCondition: { ...overrideFilterCondition } })
    }

    if (showPopupCPNI) {
      this.setState({ showPopupCPNI: true, showQueryData: false })
    } else if (
      this.props.currentView?.view?.conditions?.IMEI ||
      this.props.currentView?.view?.conditions?.IMSI ||
      this.props.currentView?.view?.conditions?.Subscriber_MSISDN
    ) {
      this.setState({ showPopupCPNI: true, showQueryData: false })
    } else {
      this.setState({ showQueryData: true, showPopupCPNI: false })
    }
  }
  showCPNIDialog = () => {
    this.setState({ showPopupCPNI: true })
    // localStorage.removeItem('showCPNIDialog')
  }
  setGetDataButton = (getDataButton) => {
    this.setState({ getDataButton })
  }
  sqlStringToObject = (sqlString) => {
    const result = {}
    const regex = /(\w+)\s*=\s*'([^']+)'/g
    let match

    while ((match = regex.exec(sqlString)) !== null) {
      const key = match[1]
      const value = match[2]

      if (result[key]) {
        result[key] += ',' + value
      } else {
        result[key] = value
      }
    }

    return result
  }

  clickedYesShowCPNI = (flag) => {
    const cpniKeys = ['IMSI', 'IMEI', 'Subscriber_MSISDN']
    let filterCondition =
      this.state.pendingQueryFilterCondition ||
      this.state.queryViewFilterConditions ||
      this.props.currentView.view.conditions ||
      {}
    if (Boolean(this.props.currentView?.view?.showQueryBuilder)) {
      filterCondition = this.sqlStringToObject(this.props.currentView?.view?.adhocQueryConditions?.sqlCondition) || {}
    }

    if (!filterCondition && this.props.currentView?.view?.adhocQueryConditions?.sqlCondition) {
      filterCondition = this.sqlStringToObject(this.props.currentView?.view?.adhocQueryConditions?.sqlCondition)
    }

    if (filterCondition) {
      const protectedFields = this.pickFields(filterCondition, cpniKeys)
      this.setState({ loading: true, protectedFields: protectedFields, subfieldsSelectedRow: [] })
      if (Boolean(this.props.currentView?.view?.showQueryBuilder)) {
        filterCondition = this.props.currentView?.view?.adhocQueryConditions
      } else {
        const adhocConds = this.props.currentView?.view?.adhocQueryConditions || {}
        const showQueryBuilder =
          this.props.currentView?.view?.showQueryBuilder ||
          filterCondition?.jsonCondition !== undefined ||
          filterCondition?.sqlCondition !== undefined ||
          Array.isArray(adhocConds?.queryBuilderQuery?.rules) ||
          adhocConds?.jsonCondition !== undefined ||
          adhocConds?.sqlCondition !== undefined
        if (showQueryBuilder) {
          filterCondition = { ...filterCondition }
          if (adhocConds.jsonCondition !== undefined) filterCondition.jsonCondition = adhocConds.jsonCondition
          if (adhocConds.sqlCondition !== undefined) filterCondition.sqlCondition = adhocConds.sqlCondition
        } else {
          delete filterCondition?.jsonCondition
          delete filterCondition?.sqlCondition
        }
      }
      this.setRecordEventData({})
      this.props.setNewRecordSelected(false)
      this.props.setQuerySubFieldTableData([])
      if (this.isDualListUpdateRef && this.state.additionalColumns && this.state.additionalColumns.length > 0) {
        this.isDualListUpdateRef.current = true
      }

      if (!this.state.isCVSdownload) {
        if (this.state.getSubscriberJourneyFromFilter) {
          if (this.shouldAutoApplyMapFiltersAfterGetData) {
            this.waitingForRawDataAfterGetData = true
          }
          this.handleFilterSubscriberJourney()
        } else {
          if (this.shouldAutoApplyMapFiltersAfterGetData) {
            this.waitingForRawDataAfterGetData = true
          }
          this.getData(filterCondition, Boolean(this.props.currentView?.view?.showQueryBuilder)).then((res) => {
            if (res?.length === 0) {
              this.setState({
                showCPNI: flag,
                pendingQueryFilterCondition: null,
                rawData: [],
                subfieldsSelectedRow: [],
                rawColumns: [],
                loading: false,
                eventsSelectedRow: [],
                eventType: null,
                isGetDataClicked: true
              })
            } else {
              this.setState({
                showCPNI: flag,
                pendingQueryFilterCondition: null,
                rawData: res[0].result,
                subfieldsSelectedRow: [],
                rawColumns: this.filterRawRecordColumns(res[0].columnOrder),
                loading: false,
                eventsSelectedRow: [],
                eventType: null,
                isEventsGridNew: this.props.currentView?.view?.eventsGridToggle ?? true,
                isGetDataClicked: true
              })

              // Reset the DualList update flag after processing
              setTimeout(() => {
                if (this.isDualListUpdateRef) {
                  this.isDualListUpdateRef.current = false
                }
              }, 100)
            }
            localStorage.removeItem('kpiQueryDrillDown')
            localStorage.removeItem('kpiQueryDrillDownMkt')
            localStorage.removeItem('chartGotoTimestamp')
            localStorage.removeItem(gotoConstants.QUERYSECTORDETAILS)
            if (this.state.chartType.length > 0) {
              if (this.isDmcRegion()) {
                this.handleChange(this.state.dmcCharts)
              } else if (this.props.vendor === 'ECDS') {
                this.handleChange(this.state.ecdsCharts)
              } else {
                this.handleChange(this.state.mniCharts)
              }
            }
          })
        }
      }
      this.setState({ showCPNI: flag })
    }
  }
  disableGetData = () => {
    this.setState({ showQueryData: false })
  }
  setshowPopupCPNI = (flag, isAdhoc, isCVSdownload) => {
    this.setState({ showPopupCPNI: flag, isCVSdownload: isCVSdownload, csvFlag: false })
  }
  setQueryGridParams = (params) => {
    this.setState({ gridParams: params })
  }

  getSelectedNodeFromNeTable = (value) => {
    this.setState({ nodeData: value })
  }

  groupBy = (objectArray, ...properties) => {
    return [
      ...Object.values(
        objectArray.reduce((accumulator, object) => {
          const key = JSON.stringify(
            properties.map((x, index) => {
              const value = object[x]
              // if (value !== 'NA' && index === 4) {
              //   const distances = binSize.filter(
              //     (y) => (y[0] < parseFloat(value) || minRow === y[0]) && parseFloat(value) <= y[1]
              //   )[0]
              //   object['distance'] = distances[1]
              //   return distances
              // } else if (index === 4) {
              //   object['distance'] = null
              // }
              return value || null
            })
          )

          if (!accumulator[key]) {
            accumulator[key] = []
          }
          accumulator[key].push(object)
          return accumulator
        }, {})
      )
    ]
  }

  isDmcRegion = () => {
    const region = window.sessionStorage.getItem('region') || ''
    return region && !region.includes('_MNI') && this.props.vendor === 'MNI'
  }

  filterDmcAdditionalColumns = (columns = []) => {
    if (!this.isDmcRegion() || !Array.isArray(columns)) {
      return columns
    }

    return columns.filter((column) => !dmcBlockedAdditionalColumnSet.has(normalizeDmcAdditionalColumn(column)))
  }

  filterRawRecordColumns = (columns = []) => {
    if (!Array.isArray(columns)) {
      return columns
    }

    return columns.filter((column) => {
      const columnKey = normalizeDmcAdditionalColumn(column?.field || column?.colId || column)
      return columnKey !== 'EVENTLIST'
    })
  }

  getAdditionalColumns = async () => {
    let responseData = []
    let response = []
    if (this.props.vendor === 'ECDS') {
      response = await fetchEcdsQueryTableData(
        {},
        API_Config[this.props.vendor].queryColumnsUrl,
        this.props.callLocationFeatureFlag ?? false
      )
    } else {
      response = await fetchQueryTableData({}, API_Config[this.props.vendor].queryColumnsUrl)
    }
    responseData = response || []
    return responseData
  }
  handleShowQueryData = () => {
    this.setState({ showQueryData: true })
  }
  componentWillUnmount() {
    document.removeEventListener('pointerdown', this.handleGlobalDropdownClickAway, true)
    localStorage.removeItem(gotoConstants.QUERYSECTORDETAILS)
    this.props.setQueryColumns({ additionalColumns: [], defaultColumns: [] })
    this.props.setAdditionalColumns([])
  }

  handleSizeChange = (value) => {
    this.props.updateView('attributeSize', value)
    window.newrelic?.addPageAction('Attribute Size', {
      action: 'Attribute size changed to: ' + value.label,
      screen: this.props.screenName ?? 'query',
      region: this.props.region ?? '',
      username: getCookie('usernameHeader') ?? ''
    })
  }
  handleSelectedDistance = (value) => {
    this.props.setSelectedDistance(value)
    this.props.updateView('selectedDistance', value)
    this.setState({
      selectedDistance: value,
      disablePlot:
        value !== '' && (!this.state.showSector || (this.state.showSector && this.state.selectedMarkets?.length > 0))
          ? false
          : true
    })
  }
  handleMapKPI = (value) => {
    this.props.setMapKPIDetails(value)
  }

  isLadderDiagramEnabled = () => {
    const region = window.sessionStorage.getItem('region') || ''
    // Check isDmcRegion from region config or by region name pattern
    const isDmcRegion =
      region_config[region]?.isDmcRegion || (region && !region.includes('_MNI') && this.props.vendor === 'MNI')
    // For ECDS: always enable ladder diagram
    // For MNI: enable only if isDmcRegion (from region config or region name)
    return this.props.vendor === 'ECDS' || (this.props.vendor === 'MNI' && isDmcRegion)
  }

  handleMapChangeArc = (showArc) => {
    this.props.updateView('showArc', showArc)
    this.setState({ showArc })

    this.setState({
      disablePlot:
        (this.state.showHeatMapLayer && !this.state.showSector && !this.state.showCallLocation && !showArc) ||
        (this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (this.state.showCallLocation &&
          !this.state.showHeatMapLayer &&
          !this.state.showSector &&
          !this.state.showArc) ||
        (!this.state.showCallLocation &&
          !this.state.showHeatMapLayer &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (this.state.showHeatMapLayer && this.state.showCallLocation && !this.state.showSector && !this.state.showArc) ||
        (this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showHeatMapLayer &&
          !this.state.showArc) ||
        (!this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (!this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showArc) ||
        (this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          !this.state.showCallLocation) ||
        (!this.state.showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          this.state.showCallLocation) ||
        (this.state.showSector &&
          this.state.showHeatMapLayer &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showCallLocation &&
          this.state.showArc &&
          this.state.selectedDistance !== '')
          ? false
          : true
    })
  }

  handleMapLocation = (showCallLocation) => {
    this.setState({ showCallLocation })
    this.props.updateView('showCallLocation', showCallLocation)
    this.setState({
      disablePlot:
        (this.state.showHeatMapLayer && !this.state.showSector && !showCallLocation && !this.state.showArc) ||
        (this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showHeatMapLayer &&
          !showCallLocation &&
          !this.state.showArc) ||
        (showCallLocation && !this.state.showHeatMapLayer && !this.state.showSector && !this.state.showArc) ||
        (!showCallLocation &&
          !this.state.showHeatMapLayer &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (this.state.showHeatMapLayer && showCallLocation && !this.state.showSector && !this.state.showArc) ||
        (this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showCallLocation &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showHeatMapLayer &&
          !this.state.showArc) ||
        (!this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (!this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showArc) ||
        (this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          !this.state.showCallLocation) ||
        (!this.state.showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          this.state.showCallLocation) ||
        (this.state.showSector &&
          this.state.showHeatMapLayer &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showCallLocation &&
          this.state.showArc &&
          this.state.selectedDistance !== '')
          ? false
          : true
    })
  }

  handleH3HeatmapLayer = (showHeatMapLayer) => {
    this.setState({ showHeatMapLayer })
    this.props.updateView('showHeatMapLayer', showHeatMapLayer)
    this.setState({
      disablePlot:
        (showHeatMapLayer && !this.state.showSector && !this.state.showCallLocation && !this.state.showArc) ||
        (this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !showHeatMapLayer &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (this.state.showCallLocation && !showHeatMapLayer && !this.state.showSector && !this.state.showArc) ||
        (!this.state.showCallLocation &&
          !showHeatMapLayer &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (showHeatMapLayer && this.state.showCallLocation && !this.state.showSector && !this.state.showArc) ||
        (showHeatMapLayer &&
          !this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showCallLocation &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !showHeatMapLayer &&
          !this.state.showArc) ||
        (!this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (!this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (showHeatMapLayer &&
          this.state.showCallLocation &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showArc) ||
        (showHeatMapLayer &&
          this.state.showCallLocation &&
          !this.state.showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          !this.state.showCallLocation) ||
        (!this.state.showHeatMapLayer &&
          this.state.showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          this.state.showCallLocation) ||
        (this.state.showSector &&
          this.state.showHeatMapLayer &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showCallLocation &&
          this.state.showArc &&
          this.state.selectedDistance !== '')
          ? false
          : true
    })
  }

  handleColorChange = (defaultColor) => {
    this.setState({ defaultColor })
    this.setState({ plotClicked: false })
    this.props.updateView('defaultColor', defaultColor)
  }

  handleMapChangeSector = (showSector) => {
    this.props.setShowSector(showSector)
    this.props.updateView('showSector', showSector)
    this.setState({ showSector })

    // this.setState({
    //   disablePlot:
    //     (this.state.showArc && this.state.selectedDistance !== '' && !showSector) ||
    //     (showSector && this.state.selectedMarkets?.length > 0 && !this.state.showArc) ||
    //     (this.state.showArc &&
    //       showSector &&
    //       this.state.selectedDistance !== '' &&
    //       this.state.selectedMarkets?.length > 0)
    //       ? false
    //       : true
    // })
    this.setState({
      disablePlot:
        (this.state.showHeatMapLayer && !showSector && !this.state.showCallLocation && !this.state.showArc) ||
        (showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (this.state.showCallLocation && !this.state.showHeatMapLayer && !showSector && !this.state.showArc) ||
        (!this.state.showCallLocation &&
          !this.state.showHeatMapLayer &&
          !showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showCallLocation &&
          !this.state.showArc) ||
        (this.state.showHeatMapLayer && this.state.showCallLocation && !showSector && !this.state.showArc) ||
        (this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          !showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showCallLocation &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showHeatMapLayer &&
          !this.state.showArc) ||
        (!this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (!this.state.showHeatMapLayer &&
          !this.state.showCallLocation &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          !this.state.showArc) ||
        (this.state.showHeatMapLayer &&
          this.state.showCallLocation &&
          !showSector &&
          this.state.showArc &&
          this.state.selectedDistance !== '') ||
        (this.state.showHeatMapLayer &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          !this.state.showCallLocation) ||
        (!this.state.showHeatMapLayer &&
          showSector &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showArc &&
          this.state.selectedDistance !== '' &&
          this.state.showCallLocation) ||
        (this.state.showSector &&
          this.state.showHeatMapLayer &&
          this.state.selectedMarkets?.length > 0 &&
          this.state.showCallLocation &&
          this.state.showArc &&
          this.state.selectedDistance !== '')
          ? false
          : true
    })
  }

  handleChange = (chartOptions) => {
    let charts = []
    if (this.props.vendor === 'MNI' || this.isDmcRegion()) {
      chartOptions.forEach((options) =>
        options.options.filter((o) => o.value === true).map((o) => charts.push(o.field || o.label))
      )
    } else {
      charts = chartOptions.filter((each) => each.value === true).map((e) => e.field || e.label)
    }
    this.props.updateView('chartType', charts)
    this.setState({ chartType: charts })
  }

  getSelectedChartCount = () => {
    if (this.props.vendor === 'MNI' || this.isDmcRegion()) {
      const activeCharts = this.isDmcRegion() ? this.state.dmcCharts : this.state.mniCharts
      return activeCharts.reduce(
        (count, group) => count + group.options.filter((option) => option.value === true).length,
        0
      )
    }
    return this.state.ecdsCharts.filter((option) => option.value === true).length
  }

  renderChartGroupActions = (onSelectAll, onDeselectAll) => (
    <div className='flex justify-between border-b border-gray-300 pb-1 mb-2'>
      <button type='button' className='flex items-center text-sm' onClick={onSelectAll}>
        <CheckIcon className='mr-1 h-3 w-3' /> Select All
      </button>
      <button type='button' className='flex items-center text-sm' onClick={onDeselectAll}>
        <XIcon className='mr-1 h-3 w-3' /> Deselect All
      </button>
    </div>
  )

  renderChartOptions = () => {
    const chartSearch = this.state.chartSearch.trim().toLowerCase()
    const matchesSearch = (option) => !chartSearch || option.label.toLowerCase().includes(chartSearch)
    if (this.props.vendor === 'MNI') {
      const activeCharts = this.isDmcRegion() ? this.state.dmcCharts : this.state.mniCharts
      return (
        <Grid.Row md={1} style={{ marginBottom: '0px', padding: '0px', marginLeft: '10px' }}>
          <Grid.Column>
            <SearchInput
              placeholder='Search'
              className='mb-3'
              value={this.state.chartSearch}
              onChange={(event) => this.setState({ chartSearch: event.target.value })}
              onClear={() => this.setState({ chartSearch: '' })}
            />
            {activeCharts.map((eachType, index) => {
              const visibleOptions = eachType.options
                .map((option, optionIndex) => ({ option, optionIndex }))
                .filter(({ option }) => matchesSearch(option))
              return (
                <div className='chartCheckBoxQuery' key={eachType.key}>
                  {eachType.key && <h4 className='label'>{eachType.key}</h4>}
                  {this.renderChartGroupActions(
                    () => {
                      const charts = [...activeCharts]
                      charts[index] = {
                        ...charts[index],
                        options: charts[index].options.map((option) => ({ ...option, value: true }))
                      }
                      if (this.isDmcRegion()) this.setState({ dmcCharts: charts })
                      else this.setState({ mniCharts: charts })
                      this.handleChange(charts)
                    },
                    () => {
                      const charts = [...activeCharts]
                      charts[index] = {
                        ...charts[index],
                        options: charts[index].options.map((option) => ({ ...option, value: false }))
                      }
                      if (this.isDmcRegion()) this.setState({ dmcCharts: charts })
                      else this.setState({ mniCharts: charts })
                      this.handleChange(charts)
                    }
                  )}
                  <div className='flex flex-col gap-2'>
                    {visibleOptions.map(({ option, optionIndex }) => {
                      return (
                        <div className='flex items-center' key={option.label}>
                          <Checkbox
                            name={option.label}
                            checked={option.value}
                            onCheckedChange={(value) => {
                              const sourceCharts = this.isDmcRegion() ? this.state.dmcCharts : this.state.mniCharts
                              const charts = sourceCharts.map((group, gIdx) =>
                                gIdx !== index
                                  ? group
                                  : {
                                      ...group,
                                      options: group.options.map((opt, oIdx) =>
                                        oIdx === optionIndex ? { ...opt, value } : opt
                                      )
                                    }
                              )
                              if (this.isDmcRegion()) {
                                this.setState({ dmcCharts: charts })
                              } else {
                                this.setState({ mniCharts: charts })
                              }
                              this.handleChange(charts)
                            }}
                            required
                          />
                          <CheckboxLabel>{option.label}</CheckboxLabel>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </Grid.Column>
        </Grid.Row>
      )
    }
    return (
      <Grid.Row md={1} style={{ marginBottom: '0px', padding: '0px', marginLeft: '10px' }}>
        <Grid.Column>
          <div className='chartCheckBox'>
            <SearchInput
              placeholder='Search'
              className='mb-3'
              value={this.state.chartSearch}
              onChange={(event) => this.setState({ chartSearch: event.target.value })}
              onClear={() => this.setState({ chartSearch: '' })}
            />
            {this.renderChartGroupActions(
              () => {
                const charts = this.state.ecdsCharts.map((option) => ({ ...option, value: true }))
                this.setState({ ecdsCharts: charts })
                this.handleChange(charts)
              },
              () => {
                const charts = this.state.ecdsCharts.map((option) => ({ ...option, value: false }))
                this.setState({ ecdsCharts: charts })
                this.handleChange(charts)
              }
            )}
            <div className='flex flex-col gap-2'>
              {this.state.ecdsCharts?.map((option, index) => {
                if (!matchesSearch(option)) return null
                return (
                  <div className='flex items-center' key={option.id}>
                    <Checkbox
                      name={option.label}
                      id={option.label}
                      checked={option.value}
                      onCheckedChange={(value) => {
                        const charts = this.state.ecdsCharts.map((opt, idx) =>
                          idx === index ? { ...opt, value } : opt
                        )
                        this.setState({ ecdsCharts: charts })
                        this.handleChange(charts)
                      }}
                      required
                    />
                    <CheckboxLabel>{option.label}</CheckboxLabel>
                  </div>
                )
              })}
            </div>
          </div>
        </Grid.Column>
      </Grid.Row>
    )
  }

  renderChooseChartDropdown = () => {
    return (
      <div
        className='flex min-w-0 items-center justify-end'
        style={{ flex: '0 0 auto', width: 'min(100%, 170px)', minWidth: 0, padding: '4px 8px', boxSizing: 'border-box' }}
      >
        <Popover.Root>
          <Popover.Trigger>
            <DropdownButton className='w-full min-w-0 max-w-full' data-testid='choose-chart-dropdown'>
              {this.getSelectedChartCount() > 0 ? `${this.getSelectedChartCount()} Selected` : 'Choose Chart'}
            </DropdownButton>
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content align='end' sideOffset={4}>
              <div
                style={{ maxHeight: '60vh', overflowY: 'auto', padding: '10px', minWidth: '260px' }}
                onWheel={(e) => e.stopPropagation()}
              >
                {this.renderChartOptions()}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </div>
    )
  }

  handleAdditionalColumnsChange = (newColumns) => {
    // Filter out any columns that might be from pinned row data
    const filteredColumns = this.filterDmcAdditionalColumns(newColumns).filter(
      (col) => col !== 'Type' && col !== 'type' && col !== 'class'
    )
    const numOfColumns = filteredColumns.length

    // Set flag to indicate this is a DualList update
    if (this.isDualListUpdateRef) {
      this.isDualListUpdateRef.current = true
    }

    this.setState({
      additionalColumns: filteredColumns,
      totalCount: this.state.additionalColumnsOptions.length - numOfColumns,
      selectedCount: numOfColumns
    })
    if (this.props.currentView?.screen === 'query') {
      this.props.updateView('queryGrid', null, true)
    }
    this.props.updateView('queryAdditionalColumns', filteredColumns)
    this.props.updateView('queryAdditionalColumnsTotal', this.state.additionalColumnsOptions.length - numOfColumns)
    this.props.updateView('queryDefaultColumnsTotal', numOfColumns)
    this.props.setAdditionalColumns(filteredColumns)
    setTimeout(() => {
      if (this.isDualListUpdateRef) {
        this.isDualListUpdateRef.current = false
      }
    }, 100)
  }

  handleClick = () => {
    this.setState({ showModal: false, warningMessage: false })
    const config = this.state.model.toJson()
    config.borders[0].selected = -1
    this.setLayoutModel(Model.fromJson(config))
  }
  // 4g angle calculations
  // Function to convert degrees to radians
  toRadians = (degrees) => degrees * (Math.PI / 180)

  // Function to calculate latitude and longitude based on start angle, end angle, and radius
  calculateLatLngFromAngle = (lat, lng, startAngle, endAngle, radius) => {
    // Convert angles to radians
    const midAngleRad = this.toRadians((startAngle + endAngle) / 2)

    // Earth's radius in meters
    const earthRadius = 6378137

    // Convert latitude and longitude to radians
    const latRad = this.toRadians(lat)
    const lngRad = this.toRadians(lng)

    // Calculate latitude and longitude offsets based on the midpoint angle
    const deltaLat = (radius / earthRadius) * Math.cos(midAngleRad)
    const deltaLng = ((radius / earthRadius) * Math.sin(midAngleRad)) / Math.cos(latRad)

    // Convert the latitude and longitude offsets back to degrees
    const deltaLatDeg = deltaLat * (180 / Math.PI)
    const deltaLngDeg = deltaLng * (180 / Math.PI)

    // Calculate the new latitude and longitude based on the midpoint of the arc
    const newLat = lat + deltaLatDeg
    const newLng = lng + deltaLngDeg

    // Return the new point as an array
    return [newLat, newLng]
  }

  // 4g spider lines
  handleFilterLatLngChange = (newLatLng) => {
    this.setState({ filterLatLng: newLatLng })
    const networkType = this.state.network
    const is4G = networkType === '4G'
    const baseKey = is4G
      ? `${newLatLng.Market_4G}_${newLatLng.eNB}_${newLatLng.Sector_4G}`
      : `${newLatLng.Market_5G}_${newLatLng.gNB}_${newLatLng.DU}_${newLatLng.Sector_5G}`
    const carrier = is4G ? newLatLng.Carrier_4G : newLatLng.Carrier_5G

    if (baseKey in this.state.mapData) {
      const { latitude: sectorLat, longitude: sectorLng } = this.state.mapData[baseKey].properties
      const callLocation = [Number(newLatLng.EstimatedLat), Number(newLatLng.EstimatedLong)]
      const startLatLng = { lat: +sectorLat, lng: +sectorLng }
      const carrierKey = `${baseKey}_${carrier}`
      const sectorCarriers = this.state.mapData[baseKey].sectorCarriers.find(
        (sectorCarrier) => sectorCarrier.properties.carrier_key === carrierKey
      )

      if (sectorCarriers) {
        const { startAngle, endAngle, radius } = sectorCarriers
        const sectorLocation = this.calculateLatLngFromAngle(
          startLatLng.lat,
          startLatLng.lng,
          startAngle,
          endAngle,
          radius
        )
        this.setState({ spiderLinePoints: { callLocation, sectorLocation } })
      }
    }
  }
  // getCarrierKeyData = async () => {
  //   const nerequestbody = {
  //     coordinates: [],
  //     markets: this.state.selectedMarkets,
  //     region: this.props.region,
  //     derived_technology: this.state.network
  //   }
  //   const netableres = await axios.post(ssl + carrierkeyHostname + API_Config_Common.netableUrl + '/0', nerequestbody)
  //   const netabledata = await netableres?.data?.content
  //   this.setState({ neTabledata: netabledata ? netabledata : [] })
  // }

  setConfiguration = () => {
    this.setState({ flag: true })
    setTimeout(() => this.setState({ flag: false }), 1000)
    const kpisList = this.props?.currentView?.view?.kpiListObject
      ? this.props?.currentView?.view?.kpiListObject.filter((item) => item.checked).map((item) => item.value)
      : this.state.kpiListObject.filter((item) => item.checked).map((item) => item.value)
    this.setState({ mapKPIDetails: kpisList })
    this.props.updateView('mapKPIDetails', kpisList)
    this.setState({ mapData: undefined })
    // const config = json
    // config.borders[0].selected = -1
    // this.setLayoutModel(Model.fromJson(config))
    this.props.setOpenMapPopup(true)
    this.props.setPlotFlag(true)
    this.setState({ plotClicked: true })

    //get NEtable data
    if (this.state.selectedMarkets && this.state.selectedMarkets.length > 0) {
      this.setState({ fetchNeTableData: true })
    }

    const check = this.state.kpiListObject.some((obj) => obj.checked)
    if (this.state.showCallLocation && Object.keys(this.state.rawData).length === 0) {
      window.alert('Please get Raw Records with additional columns EstimatedLat and EstimatedLong first')
    }
    if (this.state.showHeatMapLayer && Object.keys(this.state.rawData).length === 0) {
      window.alert('No Heatmap layer data available. Please get Raw Records with additional column H3_HexId_Res7')
    }
    if (
      this.state.showHeatMapLayer &&
      Object.keys(this.state.rawData).length > 0 &&
      !this.state.additionalColumns.includes('H3_HexId_Res7')
    ) {
      window.alert('Please add additional column H3_HexId_Res7')
    }
    if (
      this.state.showCallLocation &&
      Object.keys(this.state.rawData).length > 0 &&
      !this.state.defaultColor &&
      !check
    ) {
      window.alert('Please choose call location layer default color option or pick one color from KPI Coloring')
    }
    if (
      this.state.showCallLocation &&
      Object.keys(this.state.rawData).length > 0 &&
      (check || this.state.defaultColor) &&
      this.state.latLong.length === 0
    ) {
      window.alert(
        'Please add additional columns EstimatedLat,EstimatedLong to raw records grid and check EstimatedLat,EstimatedLong are not empty in grid'
      )
    }
    this.prepareEstimatedLocationData()
  }
  onChangeMarketDropdown = (e) => {
    this.props.setSelectedMarkets(e)
    this.props.updateView('selectedMarkets', e)
    this.setState({
      selectedMarkets: e,
      disablePlot:
        e.length > 0 && (!this.state.showArc || (this.state.showArc && this.state.selectedDistance !== ''))
          ? false
          : true
    })
  }
  onChangeMarketDropdown5G = (e) => {
    const uniqueValues = Array.from(new Set((e || []).map((value) => String(value))))
    this.props.updateView('mapSelectedMarkets5G', uniqueValues)
    this.setState({
      mapSelectedMarkets5G: uniqueValues,
      disablePlot:
        uniqueValues.length > 0 && (!this.state.showArc || (this.state.showArc && this.state.selectedDistance !== ''))
          ? false
          : true
    })
  }

  handleGoto = (rowData) => {
    const {
      Market_4G,
      eNB,
      Sector_4G,
      Carrier_4G,
      Market_5G,
      gNB,
      DU,
      Sector_5G,
      Carrier_5G,
      latitude,
      longitude,
      EstimatedLat,
      EstimatedLong
    } = rowData
    const carrierkey =
      Market_5G &&
      Market_5G !== undefined &&
      Market_5G !== '' &&
      gNB &&
      gNB !== undefined &&
      gNB !== '' &&
      Sector_5G &&
      Sector_5G !== undefined &&
      Sector_5G !== '' &&
      Carrier_5G &&
      Carrier_5G !== undefined &&
      Sector_5G !== '' &&
      DU &&
      DU !== undefined &&
      DU !== ''
        ? `${Market_5G}_${gNB}_${DU}_${Sector_5G}_${Carrier_5G}`
        : `${Market_4G}_${eNB}_${Sector_4G}_${Carrier_4G}`

    if (this.state.mapData?.features?.length) {
      for (const values of this.state.mapData.features) {
        const properties = values?.properties || {}
        if (properties.latitude && properties.longitude && properties.carrier_key === carrierkey) {
          this.setState({ goto: L.latLng(Number(properties.latitude), Number(properties.longitude)) })
          break
        }
      }
    } else if (rowData?.EstimatedLat && rowData?.EstimatedLong) {
      this.setState({ goto: L.latLng(Number(rowData?.EstimatedLat), Number(rowData?.EstimatedLong)) })
    } else {
      if (rowData?.latitude && rowData?.longitude) {
        this.setState({ goto: L.latLng(Number(rowData?.latitude), Number(rowData?.longitude)) })
      }
    }
  }

  getSelectedMapData = (data) => {
    if (data?.carrier_key) {
      this.setState({
        carrierKeyFromLeaflet: { properties: { carrier_key: data?.carrier_key, technology: this.state.network } }
      })
    }
  }
  getSelectedMapDataValues = (data) => {
    this.setState({
      carrierKeyFromLeaflet: { properties: { carrier_key: data?.properties, technology: this.state.network ?? '4G' } }
    })
  }
  onChangeSiteLabel = (e) => {
    this.setState({ selectedLabel: e.target.value })
  }

  onLabelChange = (e) => {
    this.setState({ selectedLabelType: e.target.value })
  }

  ladderDiagramEvents = (data) => {
    this.setState({ ladderDiagramEvent: data })
  }

  ladderDiagramEventsFullRow = (data) => {
    this.setState({ ladderDiagramEventsFullRow: data })
  }

  /**
   * Separates carrier keys into 4G and 5G comma-delimited strings
   * @param {string} carrierKeysStr - Comma delimited string of carrier keys
   * @returns {{fourG: string, fiveG: string, invalid: string}}
   */
  separateCarrierKeys = (carrierKeysStr) => {
    // Match 4/5 groups with wildcard-anywhere segment support (e.g., *423, 1*54, 154*).
    const segmentPattern = '[0-9*]+'
    const dotPattern = '\\s*\\.\\s*'
    const validateCarrierKeys4G = new RegExp(
      `^${segmentPattern}${dotPattern}${segmentPattern}${dotPattern}${segmentPattern}${dotPattern}${segmentPattern}$`
    )
    const validateCarrierKeys5G = new RegExp(
      `^${segmentPattern}${dotPattern}${segmentPattern}${dotPattern}${segmentPattern}${dotPattern}${segmentPattern}${dotPattern}${segmentPattern}$`
    )

    if (!carrierKeysStr || typeof carrierKeysStr !== 'string') {
      return { fourG: '', fiveG: '', invalid: '' }
    }

    const keys = carrierKeysStr
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean)

    const fourG = []
    const fiveG = []
    const invalid = []

    keys.forEach((key) => {
      if (validateCarrierKeys4G.test(key)) {
        if (!fourG.includes(key)) fourG.push(key) // dedupe
      } else if (validateCarrierKeys5G.test(key)) {
        if (!fiveG.includes(key)) fiveG.push(key) // dedupe
      } else {
        if (!invalid.includes(key)) invalid.push(key) // dedupe
      }
    })

    return {
      fourG: fourG.join(','),
      fiveG: fiveG.join(','),
      invalid: invalid.join(',')
    }
  }

  removeEmpty = (obj) => {
    const forbiddenFields = new Set([
      'Carrier_4G',
      'Market_4G',
      'Sector_4G',
      'eNB',
      'Carrier_5G',
      'Market_5G',
      'Sector_5G',
      'Du'
    ])

    if (Array.isArray(obj)) {
      return obj
        .map((item) => this.removeEmpty(item)) // recursive
        .filter(
          (item) =>
            !(
              item === '' ||
              item === null ||
              item === '-2' ||
              item === undefined ||
              (Array.isArray(item) && item.length === 0) ||
              (typeof item === 'object' && item !== null && Object.keys(item).length === 0)
            )
        )
    } else if (typeof obj === 'object' && obj !== null) {
      const cleaned = {}
      for (const [key, value] of Object.entries(obj)) {
        // skip forbidden fields immediately
        if (forbiddenFields.has(key)) {
          continue
        }

        // keep "data" no matter what
        if (key === 'data') {
          cleaned[key] = value
          continue
        }

        const val = this.removeEmpty(value)
        if (
          !(
            val === '' ||
            val === null ||
            val === undefined ||
            (Array.isArray(val) && val.length === 0) ||
            (typeof val === 'object' && Object.keys(val).length === 0)
          )
        ) {
          cleaned[key] = val
        }
      }
      return cleaned
    }
    return obj
  }

  //To fetch data through api call
  getData = async (filterCondition, isAdhoc, thresholdCSV) => {
    const hasQueryBuilderPayload = (condition) => {
      const sql = condition?.sqlCondition
      const logic = condition?.jsonCondition?.logic
      const data = condition?.jsonCondition?.data
      return (
        (typeof sql === 'string' && sql.trim() !== '') ||
        (logic && typeof logic === 'object' && Object.keys(logic).length > 0) ||
        (data && typeof data === 'object' && Object.keys(data).length > 0)
      )
    }

    const showQueryBuilder = Boolean(this.props?.currentView?.view?.showQueryBuilder)
    const effectiveIsAdhoc = showQueryBuilder

    const adhocQueryFilters = this.props?.currentView?.view?.adhocQueryConditions || {}
    let adhocFilterCondition = {}
    let isQueryBuilderPayload = hasQueryBuilderPayload(filterCondition)
    if (effectiveIsAdhoc || Object.keys(adhocQueryFilters).length > 0) {
      adhocFilterCondition =
        (adhocQueryFilters?.filterCondition && Object.keys(adhocQueryFilters.filterCondition).length > 0
          ? adhocQueryFilters.filterCondition
          : adhocQueryFilters) || {}
    }

    const incomingIsQueryBuilderPayload = hasQueryBuilderPayload(filterCondition)
    const payloadFilterCondition = effectiveIsAdhoc
      ? { ...(incomingIsQueryBuilderPayload ? filterCondition : adhocFilterCondition) }
      : JSON.parse(JSON.stringify(filterCondition || {}))

    if (payloadFilterCondition?.queryBuilderQuery) {
      delete payloadFilterCondition.queryBuilderQuery
    }

    if (!effectiveIsAdhoc) {
      const adhocConds = this.props?.currentView?.view?.adhocQueryConditions || {}

      if (showQueryBuilder) {
        isQueryBuilderPayload = true
        const qbJsonCondition =
          payloadFilterCondition?.jsonCondition !== undefined
            ? payloadFilterCondition.jsonCondition
            : adhocConds?.jsonCondition !== undefined
              ? adhocConds.jsonCondition
              : { logic: {}, data: {} }

        const qbSqlCondition =
          payloadFilterCondition?.sqlCondition !== undefined
            ? payloadFilterCondition.sqlCondition
            : adhocConds?.sqlCondition !== undefined
              ? adhocConds.sqlCondition
              : ''

        // In Query Builder mode, send only json/sql conditions in filterCondition
        // and always include both keys.
        Object.keys(payloadFilterCondition).forEach((key) => delete payloadFilterCondition[key])
        payloadFilterCondition.jsonCondition = qbJsonCondition
        payloadFilterCondition.sqlCondition = qbSqlCondition
      } else {
        // Query Builder is not enabled in UI: never send QB artifacts in filterCondition.
        delete payloadFilterCondition.jsonCondition
        delete payloadFilterCondition.sqlCondition
      }
    }

    if (!effectiveIsAdhoc) {
      delete payloadFilterCondition.adhocQueryConditions
      if (!isQueryBuilderPayload) {
        this.props.updateView('conditions', payloadFilterCondition, false)
      }
    }

    this.setThroughputIMSI(null)
    const queryTimeFrame = this.props?.currentView?.view?.timeFrame
    const queryTimeInterval = isAdhoc
      ? this.props?.currentView?.view?.timeInterval?.length === 2
        ? this.props.currentView.view.timeInterval
        : this.props.queryTimeInterval
      : this.props.queryTimeInterval
    let { startTime, endTime } = getStartAndEndTime(queryTimeFrame, queryTimeInterval)
    if (effectiveIsAdhoc && adhocQueryFilters?.timeFrame === 'SpecificInterval') {
      startTime = moment(adhocQueryFilters?.timeInterval[0]).format('YYYY-MM-DD HH:mm:ss.SSS')
      endTime = moment(adhocQueryFilters?.timeInterval[1]).format('YYYY-MM-DD HH:mm:ss.SSS')
    }
    if (queryTimeFrame === 'SpecificInterval' && queryTimeInterval?.length === 2) {
      startTime = moment(queryTimeInterval[0]).format('YYYY-MM-DD HH:mm:ss.SSS')
      endTime = moment(queryTimeInterval[1]).format('YYYY-MM-DD HH:mm:ss.SSS')
    }
    const carrierInput = [payloadFilterCondition?.mktEnbSectorCarrier, payloadFilterCondition?.mktGnbDuSectorCarrier]
      .filter((value) => value !== undefined && value !== null && value !== '')
      .join(',')
    const carrierKeys = this.separateCarrierKeys(carrierInput)
    const mktEnbSectorCarrier = carrierKeys?.fourG ? carrierKeys.fourG : ''
    const mktGnbDuSectorCarrier = carrierKeys?.fiveG ? carrierKeys.fiveG : ''

    // Only set and keep the carrier field that has a value; delete the empty one
    if (mktEnbSectorCarrier && mktEnbSectorCarrier !== '') {
      payloadFilterCondition.mktEnbSectorCarrier = mktEnbSectorCarrier
    } else {
      delete payloadFilterCondition.mktEnbSectorCarrier
    }

    if (mktGnbDuSectorCarrier && mktGnbDuSectorCarrier !== '') {
      payloadFilterCondition.mktGnbDuSectorCarrier = mktGnbDuSectorCarrier
    } else {
      delete payloadFilterCondition.mktGnbDuSectorCarrier
    }
    // when we load view sometimes in the filterCondition selectedMarkets is passed which makes the query fail
    delete payloadFilterCondition.selectedMarkets4G
    delete payloadFilterCondition.selectedMarkets5G

    const mandatoryColumns = getMandatoryColumns(this.props.vendor)
    //check to remove additional IMEI digits if it exceeds 14 characters
    if (payloadFilterCondition?.IMEI) {
      if (payloadFilterCondition?.IMEI?.length >= 15) {
        const getIMEI = payloadFilterCondition.IMEI
        payloadFilterCondition['IMEI'] = getIMEI.slice(0, 14)
      }
    }
    let selectedColumns

    if (this.props.currentView?.view?.queryAdditionalColumns) {
      selectedColumns = this.props.currentView.view.queryAdditionalColumns
    } else if (this.state?.additionalColumns?.length > 0) {
      const allColumns = [...this.state.additionalColumns, ...mandatoryColumns]
      selectedColumns = this.state.additionalColumns?.filter((n) => allColumns?.includes(n))
    } else {
      const columns = await this.getAdditionalColumns().then((res) => {
        const mandatoryColumns = getMandatoryColumns(this.props.vendor)
        const defaultColumns = []
        res[0] &&
          res[0]['defaultColumns'].forEach((each, index) => {
            if (!mandatoryColumns.includes(each)) {
              defaultColumns.push(each)
            }
          })
        return defaultColumns
      })
      selectedColumns = columns
    }

    const threshold = thresholdCSV
      ? thresholdCSV
      : effectiveIsAdhoc
        ? adhocQueryFilters?.threshold || this.props.currentView?.view?.threshold || 5000
        : (this.props.currentView?.view?.threshold ?? 5000)

    this.props.setQueryConfigurations({
      timeFrame: queryTimeFrame,
      timeInterval: queryTimeInterval,
      // additionalColumns: [
      //   ...new Set([
      //     ...selectedColumns,
      //     ...mandatoryColumns,
      //     ...chartColumns[this.props.vendor],
      //     ...(GEOLOCATION_REGION.includes(this.props.region)
      //       ? ['Est_Latitude', 'Est_Longitude', 'FWA_Violation_Flag', 'H3_HexId_Res7', 'H3_HexId_Res8', 'H3_HexId_Res9']
      //       : [])
      //   ])
      // ],
      additionalColumns: selectedColumns,
      threshold: threshold,
      isAdhocFilter: effectiveIsAdhoc
    })
    if (GEOLOCATION_REGION.includes(this.props.region)) {
      const payloadGeoLocationBox = payloadFilterCondition?.geoLocationBox === true
      const viewGeoLocationBox = this.props.currentView?.view?.conditions?.geoLocationBox === true
      const useGeoLocation = payloadGeoLocationBox || viewGeoLocationBox

      if (useGeoLocation) {
        const geoCoordinates =
          Array.isArray(this.state?.geoLocationData?.coordinates) && this.state.geoLocationData.coordinates.length > 0
            ? this.state.geoLocationData.coordinates
            : []
        const fallbackGeoLocation =
          typeof payloadFilterCondition?.geoLocation === 'string'
            ? payloadFilterCondition.geoLocation.replace(/\s+/g, '')
            : ''
        const geoLocationValue = geoCoordinates.length > 0 ? geoCoordinates.join(',') : fallbackGeoLocation

        if (geoLocationValue) {
          payloadFilterCondition['geoLocation'] = geoLocationValue
        } else {
          delete payloadFilterCondition['geoLocation']
        }
        delete payloadFilterCondition['mktGnbDuSectorCarrier']
        delete payloadFilterCondition['mktEnbSectorCarrier']
      } else {
        delete payloadFilterCondition['geoLocation']
      }
      delete payloadFilterCondition['geoLocationBox']
    } else {
      delete payloadFilterCondition['geoLocation']
      delete payloadFilterCondition['geoLocationBox']
    }

    if (GEOLOCATION_REGION.includes(this.props.region)) {
      if (this.props.currentView?.view?.conditions.fwa_violator === true) {
        payloadFilterCondition['fwa_violator'] = true
      } else {
        delete payloadFilterCondition['fwa_violator']
      }
    } else {
      delete payloadFilterCondition['fwa_violator']
    }

    const activeChartColumns = this.isDmcRegion()
      ? chartColumns['DMC'] || []
      : chartColumns[this.props.vendor] || []

    let response
    const requestBody = {
      startDate: startTime,
      endDate: endTime,
      additionalColumn: [
        ...new Set([
          ...selectedColumns,
          ...mandatoryColumns,
          ...activeChartColumns,
          ...(GEOLOCATION_REGION.includes(this.props.region)
            ? ['Est_Latitude', 'Est_Longitude', 'FWA_Violation_Flag', 'H3_HexId_Res7', 'H3_HexId_Res8', 'H3_HexId_Res9']
            : [])
        ])
      ].filter((col) => col !== null && col !== undefined && col !== ''),
      thresholdValue: threshold,
      filterCondition: this.removeEmpty(payloadFilterCondition),
      adhoc: effectiveIsAdhoc,
      failureRecs: this.props?.currentView?.view?.failureRecordReducer || false,
      rootData: this.props?.currentView?.view?.rootOnlyDevices || false,
      onlySipData: this.props?.currentView?.view?.only_sip || false,
      noSipData: this.props?.currentView?.view?.no_sip || false,
      fwaData: this.props?.currentView?.view?.only_FWA || false,
      e911Call: this.props?.currentView?.view?.only_911_calls || false,
      gsamData: true,
      only5GSAData: this.props?.currentView?.view?.only_5G_SA || false,
      ...(mktEnbSectorCarrier &&
        mktEnbSectorCarrier !== '' && {
          mktEnbSectorCarrier: mktEnbSectorCarrier
        }),
      ...(mktGnbDuSectorCarrier &&
        mktGnbDuSectorCarrier !== '' && {
          mktGnbDuSectorCarrier: mktGnbDuSectorCarrier
        })
    }
    const chartKpiDrillDown =
      localStorage.getItem('kpiQueryDrillDown') || localStorage.getItem('kpiQueryDrillDownMkt')
    if (chartKpiDrillDown) {
      requestBody.kpidrilldownFlag = true
      requestBody.homeGotoKPI = chartKpiDrillDown
      if (String(requestBody.homeGotoKPI).toUpperCase().includes('FWA')) {
        requestBody.fwaData = true
      }
    }
    //deleting checkboxes values under filtercondition
    delete requestBody?.filterCondition?.no_sip
    delete requestBody?.filterCondition?.only_FWA
    delete requestBody?.filterCondition?.only_Failures
    delete requestBody?.filterCondition?.only_sip
    delete requestBody?.filterCondition?.only_911_calls
    if (!(this.props.vendor === 'ECDS')) {
      delete requestBody?.only5GSAData
    }
    sessionStorage.setItem('CMReportDetails', JSON.stringify(requestBody))
    sessionStorage.setItem('kpiExpRequest', JSON.stringify(requestBody))
    this.setThroughputObject({ startTime, endTime, threshold })
    const t0 = performance.now()
    if (this.props.vendor === 'ECDS') {
      response = await fetchEcdsQueryTableData(requestBody, API_Config[this.props.vendor].queryUrl, this.cancelSource)
    } else {
      response = await fetchQueryTableData(requestBody, API_Config[this.props.vendor].queryUrl, this.cancelSource)
    }
    this.setState({ kpiExplorerData: response[0]?.kpiCounts })
    const t1 = performance.now()
    const timeinms = t1 - t0
    const time = `${(timeinms / 1000.0).toFixed(2)}s`
    this.props.setDisplayTime({ time, source: 'queryGrid' })
    //let Response = axios.post('http://localhost:8181/dummyAPI/query_screen_home_ecds_ordered_timezone/v2')
    return response
  }

  checkKeys(obj, keys, protectedFields) {
    if (Object.keys(protectedFields).length === 0) {
      if (obj) {
        return keys.some(
          (key) => obj.hasOwnProperty(key) && obj[key] !== '' && obj[key] !== null && obj[key] !== undefined
        )
      } else {
        return false
      }
    } else {
      let isProtected = false
      const newValues = this.pickFields(obj, keys)
      for (const key in newValues) {
        const oldValue = newValues[key]
        // skip empty values
        if (oldValue === '' || oldValue === null || oldValue === undefined) {
          continue
        }
        if (protectedFields.hasOwnProperty(key)) {
          const value = protectedFields[key]
          if (value !== oldValue) {
            isProtected = true
          }
        } else {
          isProtected = true
        }
      }
      return isProtected
    }
  }

  pickFields(obj, fields) {
    return fields.reduce((result, field) => {
      if (obj?.hasOwnProperty(field)) {
        result[field] = obj[field]
      }
      return result
    }, {})
  }

  checkCPNIcvs = (isAdhoc, overrideFilterCondition = null) => {
    let filterCondition =
      overrideFilterCondition || this.state.queryViewFilterConditions || this.props.currentView.view.conditions || {}

    if (isAdhoc) {
      filterCondition = this.sqlStringToObject(this.props.currentView?.view?.adhocQueryConditions?.sqlCondition) || {}
    }

    const cpniKeys = ['IMSI', 'IMEI', 'Subscriber_MSISDN']
    const isProtectedFields = this.checkKeys(filterCondition, cpniKeys, this.state.protectedFields)
    const protectedFields = this.pickFields(filterCondition, cpniKeys)
    if (isProtectedFields) {
      this.setshowPopupCPNI(true, isAdhoc, true)
      return true
    } else {
      return false
    }
  }
  checkCPNI = (isAdhoc, overrideFilterCondition = null) => {
    this.setState({ isCVSdownload: false })
    let filterCondition = {
      ...(overrideFilterCondition ||
        this.state.queryViewFilterConditions ||
        this.props.currentView.view.conditions ||
        {})
    }
    const cpniFilterCondition = { ...filterCondition }
    if (isAdhoc) {
      filterCondition = this.sqlStringToObject(this.props.currentView?.view?.adhocQueryConditions?.sqlCondition) || {}
    } else {
      delete cpniFilterCondition?.jsonCondition
      delete cpniFilterCondition?.sqlCondition
    }
    const cpniKeys = ['IMSI', 'IMEI', 'Subscriber_MSISDN']
    const conditionForCpniCheck = isAdhoc ? filterCondition : cpniFilterCondition
    const isProtectedFields = this.checkKeys(conditionForCpniCheck, cpniKeys, this.state.protectedFields)
    const protectedFields = this.pickFields(conditionForCpniCheck, cpniKeys)
    if (isProtectedFields) {
      this.setState({ pendingQueryFilterCondition: isAdhoc ? null : { ...filterCondition } })
      this.setshowPopupCPNI(true, isAdhoc, false)
    } else {
      this.setState({ loading: true, subfieldsSelectedRow: [] })
      if (isAdhoc) {
        filterCondition = this.props.currentView?.view?.adhocQueryConditions
      } else {
        const adhocConds = this.props.currentView?.view?.adhocQueryConditions || {}
        const showQueryBuilder = Boolean(this.props.currentView?.view?.showQueryBuilder)
        if (showQueryBuilder) {
          filterCondition = { ...filterCondition }
          filterCondition.jsonCondition =
            filterCondition?.jsonCondition !== undefined
              ? filterCondition.jsonCondition
              : adhocConds?.jsonCondition !== undefined
                ? adhocConds.jsonCondition
                : { logic: {}, data: {} }
          filterCondition.sqlCondition =
            filterCondition?.sqlCondition !== undefined
              ? filterCondition.sqlCondition
              : adhocConds?.sqlCondition !== undefined
                ? adhocConds.sqlCondition
                : ''
        } else {
          // Query Builder is not enabled in UI: enforce non-QB payload.
          delete filterCondition?.jsonCondition
          delete filterCondition?.sqlCondition
        }
      }
      this.setRecordEventData({})
      this.props.setNewRecordSelected(false)
      this.props.setQuerySubFieldTableData([])
      if (this.isDualListUpdateRef && this.state.additionalColumns && this.state.additionalColumns.length > 0) {
        this.isDualListUpdateRef.current = true
      }

      if (!isAdhoc && this.state.getSubscriberJourneyFromFilter) {
        if (this.shouldAutoApplyMapFiltersAfterGetData) {
          this.waitingForRawDataAfterGetData = true
        }
        this.handleFilterSubscriberJourney()
        return
      }

      if (this.shouldAutoApplyMapFiltersAfterGetData) {
        this.waitingForRawDataAfterGetData = true
      }
      this.getData(filterCondition, isAdhoc).then((res) => {
        if (res?.length === 0) {
          this.setState({
            rawData: [],
            rawColumns: [],
            subfieldsSelectedRow: [],
            loading: false,
            eventsSelectedRow: [],
            eventType: null,
            isGetDataClicked: true
          })
        } else {
          this.setState(
            {
              rawData: res[0].result,
              rawColumns: this.filterRawRecordColumns(res[0].columnOrder),
              subfieldsSelectedRow: [],
              loading: false,
              eventsSelectedRow: [],
              eventType: null,
              isEventsGridNew: this.props.currentView?.view?.eventsGridToggle ?? true,
              isGetDataClicked: true
            },
            () => {
              this.prepareEstimatedLocationData()
            }
          )
          setTimeout(() => {
            if (this.isDualListUpdateRef) {
              this.isDualListUpdateRef.current = false
            }
          }, 100)
          const staticColumn = {
            flex: 1,
            hide: false,
            sort: false,
            colId: 'Type',
            field: 'Type',
            pivot: false,
            filter: false,
            width: 75,
            pinned: 'left',
            aggFunc: null,
            rowGroup: false,
            sortIndex: null,
            pivotIndex: null,
            rowGroupIndex: null,
            suppressMovable: true,
            lockPosition: 'left',
            lockPinned: true,
            suppressColumnToolPanel: true
          }
          this.setState({
            rawColumns: [staticColumn, ...this.state.rawColumns]
          })
          this.applyTypeColumnSettings()
        }
        localStorage.removeItem('kpiQueryDrillDown')
        localStorage.removeItem('kpiQueryDrillDownMkt')
        localStorage.removeItem('chartGotoTimestamp')
        localStorage.removeItem(gotoConstants.QUERYSECTORDETAILS)
        if (this.state.chartType.length > 0) {
          if (this.isDmcRegion()) {
            this.handleChange(this.state.dmcCharts)
          } else if (this.props.vendor === 'ECDS') {
            this.handleChange(this.state.ecdsCharts)
          } else {
            this.handleChange(this.state.mniCharts)
          }
        }
      })
    }
  }
  applyTypeColumnSettings = () => {
    this.api.applyColumnState({
      state: [
        {
          colId: 'Type',
          field: 'Type',
          pinned: 'left',
          lockPinned: true,
          suppressMovable: true,
          suppressColumnToolPanel: true,
          lockPosition: 'left'
        }
      ],
      applyOrder: true
    })
  }

  // plotDisbled=()=>{
  //     if(this.state.disableArc===false && this.state.disableSector===true){
  //        return false;
  //     }
  //     else if(this.state.disableSector===false && this.state.disableArc===false){
  //         return false;
  //     }
  //     else if(this.state.disableArc===false){
  //         return false;
  //     }
  //     else return true

  plotDeviceOnMap = (kpi, deviceKey, deviceValue, data) => {
    this.setState({ kpiData: data, selectedKpi: kpi })
  }

  clearKpiData = () => {
    this.setState({ kpiData: [], selectedKpi: '' })
  }

  plotPointsAndDrawLine = (startPoint, endPoint) => {
    this.setState({ startPoint, endPoint })
  }

  setAI_RawRecordData = (data) => {
    this.setState({ AI_RawRecordData: data })
  }
  showToast = (message, type) => {
    toast(message, {
      position: 'top-center',
      theme: 'light',
      type,
      autoClose: 5000
    })
  }

  findTabsById = (children, targetId) => {
    for (const child of children) {
      if (child.id === targetId) {
        return child
      }
      if (child.children && Array.isArray(child.children)) {
        const result = this.findTabsById(child.children, targetId)
        if (result) {
          return result
        }
      }
    }
    return null
  }
  
  getDistanceOptions = () =>
    this.props.vendor !== 'ECDS'
      ? (!this.props?.region?.includes('_MNI') && this.props?.vendor === 'MNI')
        ? (this.dmcDistanceList || [])
        : (this.distanceList || [])
      : this.state.toggleSwitch
        ? this.ecdsDistanceList5G
        : this.ecdsDistanceList || []

  getColoringSelectionLabel = (list) => {
    const selectedValues = Array.isArray(list)
      ? list
          .filter((item) => item?.checked)
          .map((item) => `${item?.value ?? ''}`.trim())
          .filter(Boolean)
      : []

    if (selectedValues.length === 0) return 'Select'
    if (selectedValues.length < 3) return selectedValues.join(', ')
    return `${selectedValues.length} selected`
  }

  hasActiveMapFilters = () =>
    this.state.selectedLabel !== 'No' ||
    this.state.showFemtoLabels !== 'No' ||
    this.state.splitByCarrier !== 'No' ||
    Boolean(this.state.showGeoLocationLayer) ||
    Boolean(this.state.showFwaViolationLayer) ||
    (Array.isArray(this.state.kpiListObject) && this.state.kpiListObject.some((kpi) => kpi?.checked))

  renderSectorLayerSettings = () => (
    <div className='chartCheckBoxQuery dist-bin'>
      <div className='query-map-filter-row sizeSelect' style={{ marginBottom: '10px' }}>
        <h4 className='label query-map-filter-row-label'>Data plot sizes</h4>
        <div className='query-map-filter-row-field'>
          <Select
            options={[
              { value: { femto: 0.5, cellSite: 0.5, text: 0.8 }, label: 'Small' },
              { value: { femto: 1, cellSite: 1, text: 1 }, label: 'Medium' },
              { value: { femto: 1.5, cellSite: 2, text: 1.5 }, label: 'Large' }
            ]}
            defaultValue={{ value: { femto: 1, cellSite: 1, text: 1 }, label: 'Medium' }}
            onChange={(option) => this.handleSizeChange(option)}
            value={
              this.props.currentView?.view?.attributeSize && {
                value: this.props.currentView?.view?.attributeSize?.value,
                label: this.props.currentView?.view?.attributeSize?.label
              }
            }
          />
        </div>
      </div>
      <div className='query-map-filter-row' style={{ marginBottom: '10px' }}>
        <h4 className='label query-map-filter-row-label'>Sector Layer Technology</h4>
        <div style={{ marginBottom: '10px' }}>
        <div className='flex items-center gap-2'>
          <span>4G</span>
          <Switch checked={this.state.toggleSwitch} onCheckedChange={this.onToggleChanged} />
          <span>5G</span>
        </div>
      </div>
      </div>
      <div className='query-map-filter-row' style={{ marginBottom: '10px' }}>
        <div className='query-map-filter-row-label-wrap'>
          <h4 className='label query-map-filter-row-label'>
            Markets
            <span className='aestrix'>*</span>
          </h4>
        </div>
        <div className='query-map-filter-row-field' ref={this.marketsDropdownRef}>
        <CheckboxMultiSelect
          name='map sector markets'
          id='map sector markets'
          labelKey='label'
          valueKey='value'
          options={this.state.MarketOptions}
          open={this.state.showMarketsDropdown}
          onOpenChange={(isOpen) => {
            this.setState({ showMarketsDropdown: isOpen })
          }}
          contentProps={{
            className: 'query-map-markets-dropdown-content',
            onPointerDownOutside: () => {
              this.setState({ showMarketsDropdown: false })
            },
            onEscapeKeyDown: () => {
              this.setState({ showMarketsDropdown: false })
            }
          }}
          value={Array.from(
            new Map(
              [...(
                (this.state.toggleSwitch ? this.state.mapSelectedMarkets5G : this.state.selectedMarkets)?.map(
                  (value) => ({
                    value: String(value)
                  })
                ) ?? []
              )].map((item) => [item.value, item])
            ).values()
          )}
          onChange={(value) => {
            const uniqueValues = Array.from(new Set((value || []).map((e) => String(e.value))))
            if (this.state.toggleSwitch) {
              this.onChangeMarketDropdown5G(uniqueValues)
            } else {
              this.onChangeMarketDropdown(uniqueValues)
            }
          }}
          className=' w-96'
        />
        </div>
      </div>

      <Grid.Row md={1} style={{ marginBottom: '0px', padding: '0px' }}>
        <div className='query-map-filter-row'>
          <strong className='query-map-filter-row-label'>Site Labels</strong>
          <div className='query-map-filter-row-field'>
            <Select
              options={[
                { value: 'No', label: 'NO' },
                { value: 'Yes', label: 'YES' }
              ]}
              value={
                this.state.selectedLabel === 'Yes'
                  ? { value: 'Yes', label: 'YES' }
                  : { value: 'No', label: 'NO' }
              }
              onChange={(option) => {
                this.setState({ selectedLabel: option?.value || 'No' })
              }}
              className=' w-96'
            />
          </div>
        </div>
      </Grid.Row>

      <Grid.Row md={1} style={{ marginBottom: '0px', padding: '0px' }}>
        {this.state.selectedLabel === 'Yes' && (
          <div className='query-map-filter-row'>
            <label htmlFor='labels' className='query-map-filter-row-label'>
              Choose a Label:
            </label>
            <select
              onChange={this.onLabelChange}
              value={this.state.selectedLabelType}
              name='labels'
              id='labels'
              className='query-map-filter-row-field'
            >
              <option value='cell_name'>Site Name</option>
              <option value='carrier_key'>Site Number</option>
            </select>
          </div>
        )}
      </Grid.Row>

      <Grid.Row md={1} style={{ marginBottom: '0px', padding: '0px' }}>
        <div className='query-map-filter-row'>
          <strong className='query-map-filter-row-label'>Show Femto Labels</strong>
          <div className='query-map-filter-row-field'>
            <Select
              options={[
                { value: 'No', label: 'NO' },
                { value: 'Yes', label: 'YES' }
              ]}
              value={
                this.state.showFemtoLabels === 'Yes'
                  ? { value: 'Yes', label: 'YES' }
                  : { value: 'No', label: 'NO' }
              }
              onChange={(option) => {
                this.setState({ showFemtoLabels: option?.value || 'No' })
              }}
              className=' w-96'
            />
          </div>
          {!this.state.showArc && <br />}
        </div>
      </Grid.Row>
      {GEOLOCATION_REGION.includes(this.props.region) ? (
        <>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <TransparencySlider
                header={'Sector Layer Opacity'}
                defaultValue={100}
                updateView={this.props.updateView}
                viewComponentName={'SectorOpacity'}
                currentView={this.props.currentView?.view}
                currentScreen={this.props.screenName}
                max={100}
                min={0}
                step={2}
              />
            </div>
            <div style={{ flex: 1 }}>
              <TransparencySlider
                header={'GeoLocation Opacity'}
                defaultValue={100}
                updateView={this.props.updateView}
                viewComponentName={'GeoLocationOpacity'}
                currentView={this.props.currentView?.view}
                currentScreen={this.props.screenName}
                max={100}
                min={0}
                step={2}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span>
                <b>GeoLocation Layer</b>
              </span>
              <span style={{ top: '-5px', left: '3px' }}>
                <Switch
                  id='defaultSwitchGeoLocation'
                  checked={this.state.showGeoLocationLayer ? this.state.showGeoLocationLayer : false}
                  onCheckedChange={(value) => {
                    this.props.updateView('showGeoLocationLayer', value)
                    this.setState({ showGeoLocationLayer: value })
                    if (!value) {
                      this.setState({
                        showSpiderLines: false,
                        estimatedLocationSpiderLines: [],
                        activeSpiderLineRecord: null
                      })
                    }
                  }}
                />
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span>
                <b>FWA Violation Layer</b>
              </span>
              <span>
                <Switch
                  id='defaultSwitchFwaViolation'
                  checked={this.state.showFwaViolationLayer}
                  onCheckedChange={(value) => {
                    this.props.updateView('showFwaViolationLayer', value)
                    this.setState({ showFwaViolationLayer: value })
                  }}
                />
              </span>
            </div>
          </div>

          <div className='query-map-filter-row'>
            <h4 className='label query-map-filter-row-label'>GeoLocation Coloring</h4>
            <div className='query-map-filter-row-field query-map-filters-inline-dropdown-shell' ref={this.geoColorDropdownRef}>
              <Popover.Root
                open={this.state.showGeoLocationColoringDropdown}
                onOpenChange={(isOpen) => {
                  this.setState({ showGeoLocationColoringDropdown: isOpen })
                }}
              >
                <Popover.Trigger>
                  <button type='button' className='query-map-filters-inline-dropdown-trigger'>
                    <span>{this.getColoringSelectionLabel(this.state.geoLocationKpiListObject)}</span>
                    <span className='query-map-filters-inline-dropdown-chevron'>
                      <ChevronDownIcon className='h-4 w-4' />
                    </span>
                  </button>
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Content
                    matchTriggerWidth
                    sideOffset={6}
                    className='query-map-filters-inline-dropdown-content-portal'
                    onPointerDownOutside={() => {
                      this.setState({ showGeoLocationColoringDropdown: false })
                    }}
                    onEscapeKeyDown={() => {
                      this.setState({ showGeoLocationColoringDropdown: false })
                    }}
                  >
                    <div className='query-map-filters-inline-dropdown-content-body'>
                      <GeoLocationKPIColorPickerValues
                        vendor={this.props.vendor}
                        isFromQueryScreenLayout
                        onChangeKpi={(geoLocationKpiListObject) => {
                          this.setState({ geoLocationKpiListObject: geoLocationKpiListObject })
                          this.props.updateView('geoLocationKpiListObject', geoLocationKpiListObject)
                        }}
                        currentView={this.props.currentView?.view}
                      />
                    </div>
                  </Popover.Content>
                </Popover.Portal>
              </Popover.Root>
            </div>
          </div>
        </>
      ) : (
        <TransparencySlider
          header={'Sector Layer Opacity'}
          defaultValue={100}
          updateView={this.props.updateView}
          viewComponentName={'SectorOpacity'}
          currentView={this.props.currentView?.view}
          currentScreen={this.props.screenName}
          max={100}
          min={0}
          step={2}
        />
      )}
    </div>
  )

  renderArcLayerSettings = () => {
    const distanceOptions = this.getDistanceOptions()
    if(this.state.selectedDistance === null || this.state.selectedDistance === undefined || this.state.selectedDistance === '') 
      this.setState({ selectedDistance: distanceOptions[0]?.value })
    return (
      <div className='chartCheckBoxQuery dist-bin'>
        <TransparencySlider
          header={'Arc Layer Opacity'}
          defaultValue={100}
          updateView={this.props.updateView}
          viewComponentName={'arcOpacity'}
          currentView={this.props.currentView?.view}
          currentScreen={this.props.screenName}
          max={100}
          min={0}
          step={2}
        />
        <Grid.Row md={1} style={{ marginBottom: '0px', padding: '0px' }}>
          <div className='query-map-filter-row'>
            <strong className='query-map-filter-row-label'>Split By Carrier</strong>
            <div className='query-map-filter-row-field'>
              <Select
                options={[
                  { value: 'No', label: 'NO' },
                  { value: 'Yes', label: 'YES' }
                ]}
                value={
                  this.state.splitByCarrier === 'Yes'
                    ? { value: 'Yes', label: 'YES' }
                    : { value: 'No', label: 'NO' }
                }
                onChange={(option) => {
                  this.setState({ splitByCarrier: option?.value || 'No' })
                }}
                disabled={this.state.showGeoLocationLayer}
                className=' w-96'
              />
            </div>
          </div>
        </Grid.Row>
        <div className='query-map-filter-row'>
          <div className='query-map-filter-row-label-wrap'>
            <h4 className='label query-map-filter-row-label'>Distance Details</h4>
          </div>
          <div className='query-map-filter-row-field'>
            <Select
              options={distanceOptions}
              value={distanceOptions.find((option) => option.value === this.state.selectedDistance)}
              onChange={(option) => this.handleSelectedDistance(option.value)}
              placeholder='Select Distance'
              className=' w-96'
            />
          </div>
        </div>
      </div>
    )
  }

  renderKpiDetailsSettings = () => {
    if (
      this.props.callLocationFeatureFlag &&
      (this.props.region === 'Carolina_Tennessee' || this.props.region === 'Upstate_New_York_MNI')
    ) {
      return null
    }
    return (
      <div className='chartCheckBoxQuery dist-bin'>
        <div className='query-map-filter-row'>
          <h4 className='label query-map-filter-row-label'>KPI Details Coloring</h4>
          <div className='query-map-filter-row-field query-map-filters-inline-dropdown-shell' ref={this.kpiColorDropdownRef}>
            <Popover.Root
              open={this.state.showKpiDetailsColoringDropdown}
              onOpenChange={(isOpen) => {
                this.setState({ showKpiDetailsColoringDropdown: isOpen })
              }}
            >
              <Popover.Trigger>
                <button type='button' className='query-map-filters-inline-dropdown-trigger'>
                  <span>{this.getColoringSelectionLabel(this.state.kpiListObject)}</span>
                  <span className='query-map-filters-inline-dropdown-chevron'>
                    <ChevronDownIcon className='h-4 w-4' />
                  </span>
                </button>
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  matchTriggerWidth
                  sideOffset={6}
                  className='query-map-filters-inline-dropdown-content-portal'
                  onPointerDownOutside={() => {
                    this.setState({ showKpiDetailsColoringDropdown: false })
                  }}
                  onEscapeKeyDown={() => {
                    this.setState({ showKpiDetailsColoringDropdown: false })
                  }}
                >
                  <div className='query-map-filters-inline-dropdown-content-body'>
                    <KPIColorPickerValues
                      vendor={this.props.vendor}
                      region={this.props.region}
                      isFromQueryScreenLayout
                      onChangeKpi={(kpiListObject) => {
                        this.setState({ kpiListObject: kpiListObject })
                        this.props.updateView('kpiListObject', kpiListObject)
                        this.state.showCallLocation && this.setState({ plotClicked: false })
                      }}
                      currentView={this.props.currentView?.view}
                      network={this.state.network}
                    />
                  </div>
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
          </div>
        </div>
      </div>
    )
  }

  factory(node) {
    //if(node !== 'view'){
    const component = node.getComponent()
    this.isMaximized = node._model._maximizedTabSet ? true : false
    // }else{
    //     var component = "saveCurrentView"
    // }
    if (component === 'raw_records') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <QueryGrid
            loading={this.state.loading}
            rowData={this.state.rawData}
            columns={this.state.rawColumns}
            plotPointsAndDrawLine={this.plotPointsAndDrawLine}
            summaryToggle={this.state.toggleStates.summaryToggle}
            currentChartTab={this.state.currentChartTab}
            goToGridToMap={this.handleGoto}
            setTechnology={this.props.setTechnology}
            queryAdditionalColumns={this.props.currentView?.view?.queryAdditionalColumns}
            queryAdditionalColumnsTotal={this.props.currentView?.view?.queryAdditionalColumnsTotal}
            queryDefaultColumnsTotal={this.props.currentView?.view?.queryDefaultColumnsTotal}
            queryViewFilterConditions={
              this.props.currentView?.view?.queryViewFilterConditions || this.props.currentView?.view?.conditions || {}
            }
            queryFilterConditions={this.props.currentView?.view?.adhocQueryConditions || {}}
            setQueryGridParams={this.setQueryGridParams}
            setSelectedRecord={this.setSelectedRecord}
            setApiData={this.setApiData}
            setRawSelectedRow={this.setRawSelectedRow}
            setAPI={(api) => (this.api = api)}
            handleModalShow={this.handleModalShow}
            csvFlag={this.state.csvFlag}
            setCSVFlag={this.setCSVFlag}
            setsummaryReportWarningFlag={this.setsummaryReportWarningFlag}
            userView={this.props.currentView?.view?.queryGrid}
            updateView={this.props.updateView}
            viewComponentName={'queryGrid'}
            currentView={this.props.currentView}
            region={this.props.region}
            vendor={this.props.vendor}
            chartZoomFlag={this.props.currentView?.view?.Zoom}
            showTooltip={this.showTooltip}
            nodeDatafromNeTable={this.state.nodeData}
            latLongData={this.latLongData}
            // rawRecords={this.state.rawRecords}
            callLocationLatLong={this.state.callLocationLatLong}
            hexIdCounts={this.hexIdCounts}
            onFilterLatLngChange={this.handleFilterLatLngChange}
            selectedChartSelection={this.state.chartType}
            setAnalyticsGridToggle={this.setAnalyticsGridToggle}
            isGetDataClicked={this.state.isGetDataClicked}
            onGetDataClick={this.handleGetDataClick}
            getDataButton={this.state.getDataButton}
            setGetDataButton={this.setGetDataButton}
            setLayoutModel={this.setLayoutModel}
            model={this.state.model}
            setRecordEventData={this.setRecordEventData}
            setThroughputIMSI={this.setThroughputIMSI}
            plotDeviceOnMap={this.plotDeviceOnMap}
            setAI_RawRecordData={this.setAI_RawRecordData}
            isDualListUpdate={this.isDualListUpdateRef}
            getDataForRefresh={this.state.getDataForRefresh}
            drawSpiderLinesForRecord={this.drawSpiderLinesForRecord}
            clearRecordSpiderLines={this.clearRecordSpiderLines}
            hasActiveSpiderLines={this.state.estimatedLocationSpiderLines.length > 0}
            showGeoLocationLayer={this.state.showGeoLocationLayer}
            activeSpiderLineRecord={this.state.activeSpiderLineRecord}
            selectedMarkets={this.state.selectedMarkets}
            checkCPNI={this.checkCPNI}
            onGradientColorUpdate={this.handleGradientColorUpdate}
            onThematicColorUpdate={this.handleThematicColorUpdate}
            onRowGeoHighlight={this.handleGridRowGeoHighlight}
          />
        </ErrorBoundary>
      )
    } else if (component === 'event_grid') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
            <div className='flex items-center gap-2' style={{ fontSize: '10px', padding: '0.1rem', flexShrink: 0 }}>
              <span>Events Grid</span>
              <Switch
                id='defaultSwitchEventGrid'
                checked={!this.isLadderDiagramEnabled() ? false : this.state.isEventsGridNew}
                disabled={!this.isLadderDiagramEnabled()}
                onCheckedChange={(value) => {
                  this.setState({ isEventsGridNew: value })
                  this.props.setNewRecordSelected(false)
                  if (value) {
                    // When switching TO ladder diagram: trigger API call if record is selected
                    if (this.state.selectedRecordEvents != undefined && !_.isEmpty(this.state.selectedRecordEvents)) {
                      setTimeout(() => this.props.setNewRecordSelected(true), 50)
                    }
                  } else {
                    // When switching FROM ladder diagram: trigger events grid update
                    if (this.state.selectedRecordEvents != undefined && !_.isEmpty(this.state.selectedRecordEvents)) {
                      setTimeout(() => this.props.setNewRecordSelected(true), 50)
                    }
                  }
                  this.props.updateView('eventsGridToggle', value)
                  window.newrelic?.addPageAction('Ladder Diagram', {
                    action: 'Ladder Diagram toggle change to: ' + value,
                    screen: this.props.screenName ?? 'query',
                    region: this.props.region ?? '',
                    username: getCookie('usernameHeader') ?? ''
                  })
                }}
              />
              <span>Ladder Diagram</span>
              {this.isLadderDiagramEnabled() && this.state.isEventsGridNew && (
                <button
                  title='Download ladder diagram as PNG'
                  onClick={() => this.ladderRef.current?.exportAsImage()}
                  style={{
                    marginLeft: 'auto',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '2px 4px',
                    display: 'flex',
                    alignItems: 'center',
                    color: '#374151'
                  }}
                >
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='14'
                    height='14'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
                    <polyline points='7 10 12 15 17 10' />
                    <line x1='12' y1='15' x2='12' y2='3' />
                  </svg>
                </button>
              )}
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              {this.isLadderDiagramEnabled() && this.state.isEventsGridNew ? (
                <LadderDiagram
                  ref={this.ladderRef}
                  key={
                    this.state.loading + this.props.region + this.props.technology + this.props.currentView?.viewname ||
                    '' + this.props.isViewLoaded
                  }
                  vendor={this.props.vendor}
                  region={this.props.region}
                  regionChanged={regionChanged}
                  failureRecs={this.props.currentView?.view?.failureRecordReducer || false}
                  timezone={region_config[window.sessionStorage.getItem('region')].timeZone}
                  ladderDiagramEvents={this.ladderDiagramEvents}
                  ladderDiagramEventsFullRow={this.ladderDiagramEventsFullRow}
                  selectedRecordEvents={this.state.selectedRecordEvents}
                  isVisible={this.state.isEventsGridNew}
                />
              ) : (
                <EventsGrid
                  key={
                    this.state.loading + this.props.region + this.props.technology + this.props.currentView?.viewname ||
                    '' + this.props.isViewLoaded
                  }
                  userView={this.props.currentView?.view?.eventGrid}
                  updateView={this.props.updateView}
                  setEventsSelectedRow={this.setEventsSelectedRow}
                  viewComponentName={'eventGrid'}
                  currentView={this.props.currentView}
                  region={this.props.region}
                  vendor={this.props.vendor}
                  failureRecs={this.props.currentView?.view?.failureRecordReducer || false}
                  timezone={region_config[window.sessionStorage.getItem('region')].timeZone}
                  selectedRecordEvents={this.state.selectedRecordEvents}
                  handleModalShow={this.handleModalShow}
                  setAI_RawRecordData={this.setAI_RawRecordData}
                  model={this.state.model}
                />
              )}
            </div>
          </div>
        </ErrorBoundary>
      )
    } else if (component === 'RTTAssistant') {
      return (
        <RTTAssistant
          RawRecords={this.state.rawSelectedRow}
          rawEnums={this.state.rawSelectedEnums}
          events={this.state.eventsSelectedRow ? this.state.eventsSelectedRow : this.state.ladderDiagramEventsFullRow}
          eventType={this.state.eventType ? this.state.eventType : this.state.ladderDiagramEvent}
          subfields={this.state.subfieldsSelectedRow}
          subfieldsSelectedEnums={this.state.subfieldsSelectedEnums}
          AI_RawRecordData={this.state.AI_RawRecordData}
        />
      )
    } else if (component === 'fwaTest') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div style={{ height: '100%', overflowY: 'auto' }}>
            <FWAModal fwaQueryResultData={this.state.fwaQueryResultData} />
          </div>
        </ErrorBoundary>
      )
    } else if (component === 'subfields_grid') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div className='flex items-center gap-2' style={{ fontSize: '10px', padding: '0.1rem' }}>
            <span>Horizontal View</span>
            <Switch
              id='defaultSwitch'
              checked={this.state.isSubfieldsGridNew}
              onCheckedChange={(value) => {
                this.setState({ isSubfieldsGridNew: value })
                this.props.updateView('subfieldToggle', value)
                window.newrelic?.addPageAction('Subfield Grid', {
                  action: 'Subfield Grid toggle: ' + value,
                  screen: this.props.screenName ?? 'query',
                  region: this.props.region ?? '',
                  username: getCookie('usernameHeader') ?? ''
                })
              }}
            />
            <span>Vertical View</span>
          </div>

          <SubFieldsGrid2
            key={
              this.state.subfieldsSelectedRow +
                this.state.loading +
                this.props.region +
                this.props.technology +
                this.props.currentView?.viewname || '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.subfieldsGrid}
            updateView={this.props.updateView}
            viewComponentName={'subfieldsGrid'}
            setSubfieldSelectedRow={this.setSubfieldSelectedRow}
            subfieldsSelectedRow={this.state.subfieldsSelectedRow}
            currentView={this.props.currentView}
            region={this.props.region}
            vendor={this.props.vendor}
            showTooltip={this.showTooltip}
            isVerticalView={this.state.isSubfieldsGridNew}
            selectedRecordEvents={this.state.selectedRecordEvents}
          />
        </ErrorBoundary>
      )
    } else if (component === 'configureChart') {
      // Kept as a fallback; the chart options now live inside the Category Chart tab
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div style={{ height: '100%', overflowY: 'auto' }}>{this.renderChartOptions()}</div>
        </ErrorBoundary>
      )
    } else if (component === 'event_chart') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {this.renderChooseChartDropdown()}
            <div id='eventChart' style={{ flex: '1 1 auto', overflow: 'hidden', height: '92%' }} />
          </div>
        </ErrorBoundary>
      )
    } else if (component === 'throughput_chart') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          {/* <div id='throughputChart' style={{ flex: '1 1 auto', overflow: 'hidden', height: '92%' }} /> */}
          <ThroughputChart
            imsiValue={this.state.throughputIMSI}
            vendor={this.props.vendor}
            region={this.props.region}
            throughputObject={this.state.throughputObject}
          />
        </ErrorBoundary>
      )
    } else if (component === 'configureMap') {
      return (
        <ErrorBoundary key={this.props.region} FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div className='chartCheckBox' style={{ height: '100%', overflowY: 'auto' }}>
            <div className='dist-bin'>
              {this.props.region === 'Carolina_Tennessee' && this.props.callLocationFeatureFlag && (
                <div style={{ marginBottom: 15 }}>
                  <div>
                    <Checkbox
                      name='H3 Heatmap Layer'
                      id='H3 Heatmap Layer'
                      checked={this.state.showHeatMapLayer}
                      onCheckedChange={(value) => this.handleH3HeatmapLayer(value)}
                      required
                    />
                    <CheckboxLabel htmlFor='H3 Heatmap Layer'>Geobin Heatmap Layer</CheckboxLabel>
                  </div>
                </div>
              )}
              {this.state.showHeatMapLayer && this.props.callLocationFeatureFlag && (
                <TransparencySlider
                  header={'Geobin Heatmap Layer Opacity'}
                  defaultValue={100}
                  onChange={this.setGeobinHeatmapLayerOpacity}
                  currentScreen={this.props.screenName}
                  max={100}
                  min={0}
                  step={2}
                />
              )}
              {this.state.showHeatMapLayer && this.props.callLocationFeatureFlag && (
                <div>
                  <h4>Plot Based On: </h4>
                  <div style={{ width: 160 }}>
                    <Select
                      options={[{ value: { femto: 0.5, cellSite: 0.5, text: 0.8 }, label: 'Call Record Count' }]}
                      defaultValue={{ label: 'Call Record Count' }}
                      //onChange={(option) => this.handleSizeChange(option)}
                      // value={
                      //   this.props.currentView?.view?.attributeSize && {
                      //     value: this.props.currentView?.view?.attributeSize?.value,
                      //     label: this.props.currentView?.view?.attributeSize?.label
                      //   }
                      // }
                    />
                  </div>
                </div>
              )}
              {this.state.showHeatMapLayer && <br />}
              {(this.props.region === 'Carolina_Tennessee' || this.props.region === 'Upstate_New_York_MNI') &&
                this.props.callLocationFeatureFlag && (
                  <div style={{ marginBottom: 15 }}>
                    <div>
                      <Checkbox
                        name='Call Location Layer'
                        id='Call Location Layer'
                        checked={this.state.showCallLocation}
                        onCheckedChange={(value) => this.handleMapLocation(value)}
                        required
                      />
                      <CheckboxLabel htmlFor='Call Location Layer'>Call Location Layer</CheckboxLabel>
                    </div>
                  </div>
                )}
              {this.state.showCallLocation && this.props.callLocationFeatureFlag && (
                <TransparencySlider
                  header={'Call Location Layer Opacity'}
                  defaultValue={100}
                  onChange={this.setcallLocationOpacity}
                  currentScreen={this.props.screenName}
                  max={100}
                  min={0}
                  step={2}
                />
              )}
              {(this.props.region === 'Carolina_Tennessee' || this.props.region === 'Upstate_New_York_MNI') &&
                this.props.callLocationFeatureFlag && (
                  <>
                    <h4 className='label'>KPI Coloring</h4>
                    {this.state.showCallLocation && <h4 className='aestrix'>*</h4>}
                    <br />
                    <div style={{ marginBottom: 10 }}>
                      <div>
                        <Checkbox
                          name='Default Color'
                          id='Default Color'
                          checked={this.state.defaultColor}
                          onCheckedChange={(value) => this.handleColorChange(value)}
                          required
                        />
                        <CheckboxLabel htmlFor='Default Color'>Call location layer default color</CheckboxLabel>
                        <span
                          style={{
                            position: 'relative',
                            paddingLeft: '6px',
                            paddingTop: '10px',
                            top: '3px'
                          }}
                        >
                          <input
                            type='color'
                            value={this.state.initialColor}
                            onChange={(e) => {
                              this.setState({ initialColor: e.target.value?.toUpperCase() })
                              this.props.updateView('defaultColorChange', e.target.value?.toUpperCase())
                              this.state.showCallLocation && this.setState({ plotClicked: false })
                            }}
                          />
                        </span>
                      </div>
                    </div>
                    <KPIColorPickerValues
                      region={this.props.region}
                      network={this.state.network}
                      vendor={this.props.vendor}
                      isFromQueryScreenLayout
                      onChangeKpi={(kpiListObject) => {
                        this.setState({ kpiListObject: kpiListObject })
                        this.props.updateView('kpiListObject', kpiListObject)
                        this.state.showCallLocation && this.setState({ plotClicked: false })
                      }}
                      currentView={this.props.currentView?.view}
                    />
                    <br />
                  </>
                )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Button
                disabled={
                  this.state.disablePlot ||
                  this.props.plotClicked ||
                  this.state.flag ||
                  this.state.subscriberJourneyLoading
                }
                onClick={this.setConfiguration}
              >
                {this.props.plotClicked || this.state.subscriberJourneyLoading
                  ? 'LOADING ...'
                  : this.state.flag
                    ? 'LOADING ...'
                    : 'Plot'}
              </Button>
            </div>

            <br />
          </div>
        </ErrorBoundary>
      )
    } else if (component === 'event_map') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <MapContainer
            key={`${this.props.region}-${this.props.currentView?.viewname ?? ''}`}
            viewName={this.props.currentView?.viewname}
            viewRegion={this.props.currentView?.region}
            goto={this.state.goto}
            region={this.props.region}
            mapData={this.state.mapData}
            kpiData={this.state.kpiData}
            startPoint={this.state.startPoint}
            endPoint={this.state.endPoint}
            selectedKpi={this.state.selectedKpi}
            network={this.state.toggleSwitch ? '5G' : '4G'}
            isMapDataLoading={this.state.disablePlot || this.props.plotClicked}
            onClearKpiData={this.clearKpiData}
            getSelectedMapData={this.getSelectedMapData}
            getSelectedMapDataValues={this.getSelectedMapDataValues}
            showLabels={this.state.selectedLabel}
            showFemtoLabels={this.state.showFemtoLabels}
            labelType={this.state.selectedLabelType}
            refresh={'geoMapFreeze'}
            selectedRowKey={this.props.selectedRowKey}
            totalKPICount={this.state.totalKPICount}
            arcData={this.state.arcData}
            onSetCarrierKeyPolygon={(carrierKey) => {
              this.setState({ carrierKeyPolygon: carrierKey })
            }}
            screen='query'
            selectedMarkets={this.state.selectedMarkets}
            polygonCoordinates={(coordinates, flag) => {
              this.setState({ polygonCoordinates: coordinates })
              this.setState({ fetchNeTableData: flag })
            }}
            inMapSelectedPolygon={this.state.inMapSelectedPolygon}
            NETableData={(netabledata) => {
              this.setState({ neTabledata: netabledata, carrierKeyFromLeaflet: '' })
            }}
            CommitButton={(commitButtonValue) => {
              this.setState({ commitButtonValue: commitButtonValue })
            }}
            kpiListObject={this.state.kpiListObject}
            plotClicked={this.state.plotClicked}
            showArc={this.state.showArc}
            carrierKeyRegion={[this.props.region]}
            currentView={this.props.currentView?.view}
            updateView={this.props.updateView}
            setfwaMDNs={this.setfwaMDNs}
            setPlotClicked={this.setPlotClicked}
            latLongInfo={this.state.latLong}
            callLocation={this.state.showCallLocation}
            rawRecordsData={this.state.rawData}
            callLocationLatLong={(value) => this.setState({ callLocationLatLong: value })}
            defaultColor={this.state.defaultColor}
            callLocationOpacity={this.state.callLocationOpacity}
            initialColor={this.state.initialColor}
            hexCounts={this.state.hexCounts}
            heatMapLayer={this.state.showHeatMapLayer}
            spiderLinePoints={this.state.spiderLinePoints}
            geobinHeatmapLayerOpacity={this.state.geobinHeatmapLayerOpacity}
            callLocationFeatureFlag={this.props.callLocationFeatureFlag}
            setTechnology={this.props.setTechnology}
            onSetGeoLocationData={this.handleGeoLocationUpdate}
            onGeoLocationCommitted={this.handleGeoLocationCommit}
            estimatedLocationData={this.state.estimatedLocationData}
            estimatedLocationSpiderLines={this.state.estimatedLocationSpiderLines}
            showGeoLocationLayer={this.state.showGeoLocationLayer}
            clearHexIds={this.clearHexIds}
            showSpiderLines={this.state.showSpiderLines}
            gridApi={this.state.gridParams?.api}
            onClearSpiderLines={this.clearRecordSpiderLines}
            journeyPlayIndex={this.state.journeyPlayIndex}
            journeyKpiField={this.state.subscriberKpiField}
            journeyPlaying={this.state.journeyPlaying}
            journeyPlaySpeed={this.state.journeyPlaySpeed}
            // onJourneyPlay={this.startJourneyPlay}
            // onJourneyPause={this.pauseJourneyPlay}
            // onJourneyStop={this.stopJourneyPlay}
            // onJourneySpeedChange={this.setJourneyPlaySpeed}
            // onJourneyIndexChange={(idx) => this.setState({ journeyPlayIndex: idx })}
            // onJourneyClear={this.clearJourneyData}
            journeyKpiFields={this.state.journeySubscriberKpiFields} // Passes the KPI array
            onJourneyPlay={() => this.setState({ journeyPlaying: true })}
            onJourneyPause={() => this.setState({ journeyPlaying: false })}
            onJourneyStop={() => this.setState({ journeyPlaying: false, journeyPlayIndex: -1 })}
            onJourneySpeedChange={(speed) => this.setState({ journeyPlaySpeed: speed })}
            onJourneyIndexChange={(index) => this.setState({ journeyPlayIndex: index })}
            // onJourneyClear={() => this.setState({ journeyPlayIndex: -1, journeyPlaying: false, journeySubscriberKpiFields: [] })}
            onJourneyClear={this.handleClearJourney}
            showJourney4GSectorLayer={this.state.showJourney4GSectorLayer}
            showJourney5GSectorLayer={this.state.showJourney5GSectorLayer}
            journey4GMarkets={this.state.journey4GMarkets}
            journey5GMarkets={this.state.journey5GMarkets}
            fwaViolationData={this.state.fwaViolationData}
            showFwaViolationLayer={this.state.showFwaViolationLayer}
            highlightedGeoLocation={this.state.highlightedGeoLocation}
            mapFilterSections={{
              sectorLayer: this.renderSectorLayerSettings(),
              arcLayer: this.renderArcLayerSettings(),
              kpiDetails: this.renderKpiDetailsSettings()
            }}
            hasActiveMapFilters={this.hasActiveMapFilters()}
            onApplyMapFilters={this.setConfiguration}
          />
        </ErrorBoundary>
      )
    } else if (component === 'eventMap') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <EventMap
            key={`${this.props.technology}-${this.props.region}`}
            network={this.props.technology}
            currentView={this.props.currentView?.view}
            updateView={this.props.updateView}
            onSetCarrierKeyPolygon={(carrierKey) => {
              this.setState({ carrierKeyPolygon: carrierKey })
            }}
            mapData={this.state.mapData}
            region={this.props.region}
            setTechnology={this.props.setTechnology}
          />
        </ErrorBoundary>
      )
    } else if (component === 'ne_table_grid') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <NEGrid
            neTabledata={this.state.neTabledata}
            network={this.state.toggleSwitch}
            selectedRowKey={this.state.carrierKeyFromLeaflet}
            goToGridToMap={this.handleGoto}
            neGridLoading={this.state.commitButtonValue}
            kpiListObject={this.state.kpiListObject}
            updateView={this.props.updateView}
            currentView={this.props.currentView?.view}
            viewComponentName={'NEGrid'}
            neGridOptions={this.state.neGridOptions}
            getSelectedNodeFromNeTable={this.getSelectedNodeFromNeTable}
            region={this.props.region}
            fetchNeTableData={this.state.fetchNeTableData}
            handleFechtNeTableData={this.handleFechtNeTableData}
            neRequestBody={{
              markets: this.state.selectedMarkets,
              region: new Array(this.props.region),
              derived_technology: this.props.currentView?.view?.network || this.props.currentView?.technology
            }}
            polygonCoordinates={this.state.polygonCoordinates}
            plotClicked={this.state.plotClicked}
            makeNETableDataEmpty={this.state.makeNETableDataEmpty}
            handlemakeNETableDataEmpty={this.handlemakeNETableDataEmpty}
          />
        </ErrorBoundary>
      )
    } else if (component === 'configuration') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <QueryFilters
            key={this.state.carrier_key}
            region={this.props.region}
            vendor={this.props.vendor}
            technology={this.props.technology}
            setCSVFlag={this.setCSVFlag}
            csvFlag={this.state.csvFlag}
            carrier_key={this.state.carrier_key}
            queryViewFilterConditions={
              this.props.currentView?.view?.queryViewFilterConditions || this.props.currentView?.view?.conditions || {}
            }
            setQueryFilterConditions={this.setQueryFilterConditions}
            updateView={this.props.updateView}
            currentView={this.props.currentView?.view}
            currentViewV={this.props.currentView}
            queryThreshold={this.props.currentView?.view?.threshold ?? 5000}
            queryTimeFrame={this.props.currentView?.view?.timeFrame || 'last60min'}
            csvQueryThreshold={this.props.currentView?.view?.csvmaxlimit ?? 200000}
            setFailureRecord={this.setFailureRecord}
            setRootOnlyDevice={this.setRootOnlyDevice}
            setSipValue={this.setSipValue}
            setNoSipValue={this.setNoSipValue}
            setFwaValue={this.setFwaValue}
            setOnly911Calls={this.setOnly911Calls}
            failureRecordReducer={this.props.currentView?.view?.failureRecordReducer}
            rootOnlyDeviceReducer={this.props.currentView?.view?.rootOnlyDevices}
            sipValueReducer={this.props.currentView?.view?.only_sip}
            noSipValueReducer={this.props.currentView?.view?.no_sip}
            fwaDataReducer={this.props.currentView?.view?.only_FWA}
            only911CallsReducer={this.props.currentView?.view?.only_911_calls}
            carrierKeyPolygon={this.state.carrierKeyPolygon}
            viewName={this.props.currentView?.viewname}
            set5gSAonlyValue={this.set5gSAonlyValue}
            only5gSAReducer={this.props.currentView?.view?.only_5G_SA}
            checkCPNIDialog={this.checkCPNIDialog}
            showQueryData={this.state.showQueryData}
            disableGetData={this.disableGetData}
            additionalColumns={this.state.additionalColumns}
            additionalColumnsOptions={this.state.additionalColumnsOptions}
            onAdditionalColumnsChange={this.handleAdditionalColumnsChange}
            callLocationFeatureFlag={this.props.callLocationFeatureFlag}
            onGetDataStateChange={this.handleQueryFiltersGetDataState}
            checkCPNI={this.checkCPNI}
            checkCPNIcvs={this.checkCPNIcvs}
            getData={this.getData}
            setGetDataButton={this.setGetDataButton}
            setResetGridGoto={this.setResetGridGoto}
            getDataOnRefresh={this.getDataOnRefresh}
            onSetGeoLocationData={this.handleGeoLocationUpdate}
            geoLocationData={this.state.geoLocationData}
            geoLocationValue={this.state.geoLocationValue}
            clearHexIds={this.clearHexIds}
            onSubscriberJourneyToggle={this.handleSubscriberJourneyToggle}
            journeyEstimatedLocationData={this.state.estimatedLocationData}
            journeyRawColumns={this.state.rawColumns}
            journeySubscriberKpiField={this.state.subscriberKpiField}
            journeyPlayIndex={this.state.journeyPlayIndex}
            onJourneyKpiFieldChange={(field) => this.setState({ subscriberKpiField: field })}
            // onJourneyIndexChange={(idx) => this.setState({ journeyPlayIndex: idx })}

            // ADD THESE PROPS TO DRIVE MULTI-CHART RENDERING:
            // journeyEstimatedLocationData={this.state.estimatedLocationData}
            // journeyRawColumns={this.state.rawColumns}
            journeySubscriberKpiFields={this.state.journeySubscriberKpiFields}
            onJourneyKpiFieldsChange={(fields) => this.setState({ journeySubscriberKpiFields: fields.slice(0, 5) })}
            // journeyPlayIndex={this.state.journeyPlayIndex}
            onJourneyIndexChange={(index) => this.setState({ journeyPlayIndex: index })}
            onJourneyClose={this.handleClearJourney}
            journeyResetToken={this.state.journeyResetToken}
            on4GSectorLayerToggle={(checked) => {
              if (checked) {
                this.setState({ showJourney4GSectorLayer: false }, () => {
                  this.setState({ showJourney4GSectorLayer: true })
                })
              } else {
                this.setState({ showJourney4GSectorLayer: false })
              }
            }}
            on5GSectorLayerToggle={(checked) => {
              if (checked) {
                this.setState({ showJourney5GSectorLayer: false }, () => {
                  this.setState({ showJourney5GSectorLayer: true })
                })
              } else {
                this.setState({ showJourney5GSectorLayer: false })
              }
            }}
          />
        </ErrorBoundary>
      )
    } else if (component === 'configurationAdhoc') {
      // Query Builder tab has been removed - functionality moved to filters
      return null
    } else if (component === 'userviews') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div style={{ height: '100%', textAlign: 'center', padding: '5px', overflowY: 'auto' }}>
            <SaveView
              setTechnology={this.props.setTechnology}
              screen={this.props.screenName}
              region={this.props.region}
              technology={this.props.technology}
              showRefresh={this.props.showRefresh}
              refreshOptions={REFRESH_OPTIONS_5MIN}
              getLayout={this.getLayout}
              updateView={this.props.updateView}
              saveView={this.props.saveView}
              updateViews={this.props.updateViews}
              vendor={this.props.vendor}
              currentView={this.props.currentView}
              disableTechnologyToggle={this.state.disableSwitchRegion || this.state.disableSwitchAlarm}
              closeSidePanel={this.closeSidePanel}
              viewsList={this.props.userViews}
              originalLayout={json}
              onGetDataClick={this.handleGetDataClick}
            />
            <LoadView
              parentProps={{
                viewComponentName: 'viewListTable',
                updateView: this.props.updateView,
                userView: this.props.currentView?.view?.viewListTable,
                currentView: this.props.currentView
              }}
              currentView={this.props.currentView}
              screen={this.props.screenName}
              region={this.props.region}
              technology={this.props.technology}
              loadView={this.props.saveView}
              vendor={this.props.vendor}
              userViews={this.props.userViews}
              updateViews={this.props.updateViews}
              screenName='query'
              closeSidePanel={this.closeSidePanel}
            />
          </div>
        </ErrorBoundary>
      )
    } else if (component === 'additional_Columns' && this.state.showModal) {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <QueryAdditionalColumnsModal
            // key={this.state?.additionalColumns?.length + this.props.region}
            key={this.props.region}
            queryDataStatus={this.handleShowQueryData}
            isOpen={this.state.showModal}
            setIsOpen={this.handleClick}
            options={this.state.additionalColumnsOptions}
            vendor={this.props.vendor}
            region={this.props.region}
            selected={
              (this.props.currentView?.view?.queryAdditionalColumns || this.state.additionalColumns)?.filter(
                (col) => col !== 'Type' && col !== 'type' && col !== 'class'
              ) || []
            }
            onChange={(value) => this.handleAdditionalColumnsChange(value)}
            queryGroupByTheme={
              typeof this.props.currentView?.view?.queryGroupByTheme === 'boolean'
                ? this.props.currentView.view.queryGroupByTheme
                : true
            }
            onQueryGroupByThemeChange={(value) => this.props.updateView('queryGroupByTheme', value)}
            totalCount={this.state.totalCount}
            selectedCount={this.state.selectedCount}
            isQueryFiltersEnabled={!this.state.isGetDataEnabled}
          />
        </ErrorBoundary>
      )
    } else if (component === 'summary') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <SummaryReportWrapper
            vendor={this.props.vendor}
            title={this.state.modalTitle}
            getSummaryWarningFlag={this.state.summaryReportWarningFlag}
            rawRecords={this.state.rawData}
            additionalColumns={this.state.additionalColumns}
            selectedRecord={this.state.selectedRecord}
            getDataButton={this.state.getDataButton}
            region={this.props.region}
          />
        </ErrorBoundary>
      )
    } else if (component === 'geofences') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <GeoFence
            polygonCoordinates={this.state.polygonCoordinates}
            screen={this.props.screenName}
            region={this.props.region}
            carrierKeyPolygon={this.state.carrierKeyPolygon}
            updatePolygon={(coordinates) => {
              this.setState({ inMapSelectedPolygon: coordinates })
            }}
            updateCarrierKeys={(carrierKey) => {
              this.setState({ carrierKeyPolygon: carrierKey })
            }}
            neTabledata={this.state.neTabledata}
            loadNeTable={(view) => {
              if (view === 'RefreshNETable') {
                this.setState({ makeNETableDataEmpty: true })
              }
            }}
            vendor={this.props.vendor}
            Network={(toggle) => {
              this.setState({ toggleSwitch: toggle })
            }}
            neGridCurrentView={this.props.currentView?.view?.NEGrid}
            setRegion={this.props.setRegion}
            technology={this.props.technology}
            userView={this.props.currentView?.view?.kpiExplorerGrid}
            updateView={this.props.updateView}
            viewComponentName={'GeoFence'}
            currentView={this.props.currentView}
          />
        </ErrorBoundary>
      )
    } else if (component === 'nestedTabset') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <NestedTabset
            key={
              this.state.loading + this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.eventGrid}
            updateView={this.props.updateView}
            viewComponentName={'analyticsGrid'}
            currentView={this.props.currentView}
            region={this.props.region}
            vendor={this.props.vendor}
            AnalyticsGridToggle={this.state.toggleStates.AnalyticsGridToggle}
            showLoadingDuringFWATest={this.state.showAnalyticsLoading}
          />
        </ErrorBoundary>
      )
    } else if (component === 'kpiExplorer') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <KPIExplorer
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.kpiExplorerGrid}
            updateView={this.props.updateView}
            viewComponentName={'kpiExplorerGrid'}
            currentView={this.props.currentView}
            screen={this.props.screenName}
            region={this.props.region}
            vendor={this.props.vendor}
            rawRecords={this.state.rawData}
            kpiExplorerGridToggle={this.state.toggleStates.kpiExplorerGridToggle}
            showTooltip={this.showTooltip}
            isGetDataClicked={this.state.isGetDataClicked}
            kpiExplorerDataFromRawrecords={this.state.kpiExplorerData}
          />
        </ErrorBoundary>
      )
    }
  }

  updateColorSchema = () => {
    this.setState({ showBinColorSchema: true })
  }
  iconFactory = (node) => {
    if (node.getId() === 'configureChart') {
      return (
        <>
          <span>
            <img
              alt='chartIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAABmJLR0QA/wD/AP+gvaeTAAAA9klEQVRIie2UsQ3CMBBFHyRFdmAPqOhJ2IGCbZDYCjECFNARxAB0SBGhsJGOECfcCaj8JDfx9/37PisQidiZA2egBPJ/GpdA7depuTlUFJIJih7tFBgpanciE5RAGtAtgZvXXXFpZxbDDFgJ0+c6AAsg8boEWIv9tdhTMwH2vlDluz8DR2FwBC64dDUu7dJiJmdZ+WI7YCw0CS7tgddbuOPma0LOssZdcxbQpr7J4Ou1Gn9SqPBnmo9oK+psPjHOA4W0NB+jGW2CTuOBwrh5uO9sp17z5wqhnuVbFz2EEmi/A+2JTQm0tCX+VrKfz9hENI7GkYiZB1ZrYQLiTmTnAAAAAElFTkSuQmCC'
            />
          </span>
        </>
      )
    }
    if (node.getId() === 'userviews') {
      return (
        <>
          <span>
            <img
              alt='viewIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAAA2UlEQVRIie2VTQ6CMBBGH8YzVD2HpyBewmN4PsEVnEI4hK5w0wl1aAu2JGx8ySSdMszMl/7Bnx+5AD0wJFoHlLECXUZysWesgASlMvl/l5FsEftIJ6uwmYIiMd9E+WYKBOmoUL4mqHiuwBLezvgEXGPBuedgwlprYIAaaOw4iFYQ8g/WfxC+MqrUAi/P98F236i52UXWu8P1TSRu8MR4O47RMnauESWNXuReFfLZcUHx4LkomX8TbjbWEFYs8yb1znETCa3t/OzM5eanIqz0npvcxTBu06+d8wEAqHKxw3+GLQAAAABJRU5ErkJggg=='
            />
          </span>
        </>
      )
    }
    if (node.getId() === 'configure') {
      return (
        <>
          <span>
            <img
              alt='configureIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAAA+0lEQVRIie2TPQrCQBSEP38q0VI7j2AhnsJC8B5aeIKYWguvIVp4BDsLCR5BMDeIpQqxyARiMHFXk86BJby3M9/bDSz89UGVVB0Wza0WBLTSjugmW4vMVpmdibkLXBUYGfiH8l6VNdJMoQvQzPE1gLO8M1M4QA3wFFzk+JbyeMpYaQA8gDvQf7PfA27yDGzhsVY64TF1wipw0N7qWzhAC/AFmiT6U/V8eX7SWLAg0QvUG/8KjxXy+srTdaZKf8llDXCAE9AxDdj8ogaw1/6p6AGu4G19nSIHuIn+nugmxgrfrHUGPFRtpTR8A9Qz4HNbeJ5KhVM2PDkgE/4Ej6NcYHjvNJIAAAAASUVORK5CYII='
            />
          </span>
        </>
      )
    }
    if (node.getId() === 'AdditionalColumns') {
      return (
        <>
          <span>
            <img
              alt='columnsIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAAATklEQVRYhWNgGAWjYKQDRjT+fzLM+MnAwMBBon64vUxkWEhVwIJDHD1kYOA/AXli9cPBgIfAqANGHTDqgFEHjDpg1AGjDhhtEY2CUTAKACE/CCpeabtjAAAAAElFTkSuQmCC'
            />
          </span>
        </>
      )
    }
    if (node.getId() === 'configureMap') {
      return (
        <>
          <span>
            <img
              alt='columnsIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAABWUlEQVRIia2VwUrDQBCGP703St9AUEHBqydbRdsHkNIH6cNU0b5JRdGnaOtREQVRsDXXxEMmmi6zs0nqD3PJ/PP/szu7GwijC4yAKfAtMQGugU6Jei92gQcgDcQ9sFNVvA18lhDP4wNoVem8injRZLuMwV0N8eJ2meh6Cp+AHtCQOCcbusY9swxGHvGmwm0Czwr/yjLQuuoZ/L7Cn1gGc6WgYfAjhT8vEtadgjXLXUGQ7xq8KBzrtmo5TeMX2pCn+If8qPDNIXeUgpTstPTJ9jwiG7wmngKnlgHArafwXy4awBbwXkO89FMBcAzEFcRj4KSMcBtY1Og+j4VoeHGzgngeY5/4PpBIFxuF7y3PqmKWH7YI+JLcgWZwKcmhknNNYvTjOJT8hZvYFIEE2FPXB0fC8YlD9rNKhLN0OQcE9k9wKGFhLFqD4scZqw/XjRn8PXZvga7q4BXgB7dPAZv79y2CAAAAAElFTkSuQmCC'
            />
          </span>
        </>
      )
    }
    if (node.getId() === 'geofences') {
      return (
        <>
          <span>
            <img
              alt='geofenceIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAM/SURBVFiFxddbjN9TEAfwz3a7mlW0ZduiPKjd7qIhLokHREhkU/Eg8SJIxQORiFupy/biEtImQkIiiEQifRAPrqk0Ia5tWgQhLmnrErq0lGWpbanLepj52d/++t9td///ZZJJfufM98zMOTPnN3MYG83E3ejFYIW/SNmMMercZ+rG9/gTT+MKnIVzcDmeS1kfzm208blYgdfQNQpuPt5JRy5qlPHj8RuuKs01ixNZmtydc9CKV7ALJzTCgdexFQfnuAsf2jMHPkBnYg7Bd3ipXuMnpvKrczwLX2MbenB/ck/O9aItsdfl2uPqcaAHf4kdwb34HYtFnH9Cf34vxm7ck9jZufaWehxYhc9K40/xFL7BqyLerSJMW/AMNpXwX+Kx0QxM2osD08QOC5ol8uFwvCASbRdW40gRntklfJ+hkIzLgf6Kgl60YzMuwRwckd8bRRJuKeHbKhsYM92Av8WOYbmI6yLsMHQDdpSwSxM7J2WL6nGgI5UuyfEB+Ai/YiXuSl6JAXE9pyZ2Wa49uh4HiF9sPw7L8Uw8b8//wLMpK+hFkZR1Uzt21lDWgYuTOyqyBeJE2hvhABHfQVy4D9iDRCJe3yjjxG1Zix8Mv2a16FFsMFQbGkad4s4/OQrm7MQc22jjBd0qQnFBDdlUfI6bJso4TMbb2G54xsODeA8tE+kAHCP6g1WluTPF0c+faOMF3SZCcT72F0VqyagrGkwteF/0AF/5j46+Sp1YL0rxuH84TSMovg/7jVcpfkkdPSU9A7jZ8H7B5MrCZjwu7vHmOhxoFrkxHVNy7tTUfZqoqP8Cy3QjLsMdOBkHGup6Cm4TpfZQkYhTcr4FD4nmdAHOE9WzVVTFh7FQlO71hcFyCOaJxHpZlNDpWFdx8BQclUp+TPzu0vou8X64XbyU3k3Z6aKibkrnTsInZcWT8Ib41z+QHndXjF+aO75T7U6qTbTib4rErJbrQdFBb88TGHb61yZgGf7AE+KNV+aP8ZZ4H1RlBV+ZelaIpOvHI8kbUvfyxFxTGC+OdDXWjOD5WHmnyKdasjWitxhAe5N4Rp0hCsw0I7/95uLbVL436hPlu1skYZk24mfR3q9tSq/+N/oHLizqikmAETYAAAAASUVORK5CYII='
            />
          </span>
        </>
      )
    }
    return
  }

  getLayout = () => {
    const model = this.state.model
    //model.doAction(Actions.deleteTab('summary'))
    const config = model.toJson()
    config.borders[0].selected = -1
    return config
  }

  trackDeletedTab = (params) => {
    // onAction fires before the model is mutated, so getNodeById still finds the tab
    const deletedTabRef = params?.data?.node || params?.data?.tabNode
    const deletedTabId =
      typeof deletedTabRef === 'string' ? deletedTabRef : deletedTabRef?.getId?.() || deletedTabRef?.id
    if (!deletedTabId) {
      return
    }

    const deletedNode = this.state.model?.getNodeById?.(deletedTabId)
    if (!deletedNode) {
      return
    }

    // _attributes holds the raw tab spec (id, name, component, enableClose, …)
    const tabJson = deletedNode._attributes ? { ...deletedNode._attributes } : null
    if (!tabJson) {
      return
    }

    const parentNode = deletedNode.getParent?.()
    const parentId = parentNode?.getId?.()
    const parentType = parentNode?.getType?.()
    const parentDockLocationName = parentNode?.getLocation?.()?.getName?.()
    const siblings = parentNode?.getChildren?.() || []
    const index = siblings.findIndex((child) => child.getId?.() === deletedTabId)

    this.deletedTabsHistory.push({
      tabJson: {
        type: 'tab',
        ...tabJson
      },
      parentId,
      parentType,
      parentDockLocationName,
      index
    })
    this.props.updateView('deletedTabsHistory', this.deletedTabsHistory)
    this.props.updateView('deletedTabsCount', this.deletedTabsHistory.length)
    this.setState({ deletedTabsCount: this.deletedTabsHistory.length })
  }

  getDockLocationFromName = (locationName) => {
    switch (locationName) {
      case 'left':
        return DockLocation.LEFT
      case 'right':
        return DockLocation.RIGHT
      case 'top':
        return DockLocation.TOP
      case 'bottom':
        return DockLocation.BOTTOM
      default:
        return DockLocation.CENTER
    }
  }

  findBorderIdByLocationName = (locationName) => {
    const borderSet = this.state.model?.getBorderSet?.()
    const borders = borderSet?.getBorders?.() || []
    const wantedLocation = this.getDockLocationFromName(locationName)
    const targetBorder = borders.find((border) => border.getLocation?.() === wantedLocation)
    return targetBorder?.getId?.()
  }

  restoreLastDeletedTab = (fallbackParentId) => {
    const lastDeleted = this.deletedTabsHistory.pop()
    if (!lastDeleted?.tabJson) {
      return
    }

    let targetParentId = lastDeleted.parentId
    if (targetParentId && !this.state.model?.getNodeById?.(targetParentId)) {
      targetParentId = undefined
    }

    if (!targetParentId && lastDeleted.parentType === 'border') {
      targetParentId = this.findBorderIdByLocationName(lastDeleted.parentDockLocationName)
    }

    if (!targetParentId) {
      targetParentId = fallbackParentId
    }

    if (!targetParentId) {
      this.deletedTabsHistory.push(lastDeleted)
      return
    }

    const actionLocation =
      lastDeleted.parentType === 'border'
        ? this.getDockLocationFromName(lastDeleted.parentDockLocationName)
        : DockLocation.CENTER

    this.state.model.doAction(
      Actions.addNode(lastDeleted.tabJson, targetParentId, actionLocation, lastDeleted.index ?? -1)
    )
    this.props.updateView('deletedTabsHistory', this.deletedTabsHistory)
    this.props.updateView('deletedTabsCount', this.deletedTabsHistory.length)
    this.setState({ deletedTabsCount: this.deletedTabsHistory.length })
  }

  onLayoutAction = (params) => {
    if (params.type === 'FlexLayout_DeleteTab') {
      // track order of tabs being removed.
      this.trackDeletedTab(params)
    }
    if (params.type === 'FlexLayout_SelectTab' && params.data.tabNode === 'AdditionalColumns') {
      this.setState({ showModal: true })
    }
    if (params.type === 'FlexLayout_SelectTab' && params.data.tabNode === 'throughput_chart') {
      this.setState({ currentChartTab: 'throughput' })
    }
    if (params.type === 'FlexLayout_SelectTab' && params.data.tabNode === 'event_chart') {
      this.setState({ currentChartTab: 'event' })
      // this.createChart()
    }
    return params
  }
  setCSVFlag = (csvFlagSet) => {
    this.setState({ csvFlag: csvFlagSet })
  }
  setsummaryReportWarningFlag = (srFlag) => {
    this.setState({ summaryReportWarningFlag: srFlag })
  }
  closeSidePanel = () => {
    const config = this.state.model.toJson()
    config.borders[0].selected = -1
    this.setLayoutModel(Model.fromJson(config))
  }
  setfwaMDNs = (fwaMDNs) => {
    this.setState({ fwaMDNs: fwaMDNs })
    const getConditionCopy = { ...this.state.queryViewFilterConditions }
    getConditionCopy['Subscriber_MSISDN'] = fwaMDNs || ''
    this.props.updateView('conditions', getConditionCopy)
    this.setQueryFilterConditions(getConditionCopy)
    const config = this.state.model.toJson()
    config.borders[0].selected = config.borders[0].children.findIndex((each) => each.id === 'configure')
    this.setLayoutModel(Model.fromJson(config))
  }
  setPlotClicked = () => {
    this.setState({ plotClicked: false })
  }

  handleHideModal = () => {
    this.setState({ fwaQueryModal: false })
    this.props.setShowFWAQueryTest(false)
  }

  getFWAQueryData = async () => {
    let responseData = []
    let response = []
    const obj = { mdn: sessionStorage.fwaQueryMdn, username: getCookie('usernameHeader') }
    response = await triggerFWAQueryTest(obj, API_Config[this.props.vendor].fwaQueryTestUrl)
    responseData = response
    return responseData
  }

  onRenderTabSet = (tabSetNode, renderValues) => {
    const component = tabSetNode?.getChildren()[0]?._attributes.component
    const className = tabSetNode?.getChildren()[1]?._attributes.className

    if (renderValues?.buttons && this.deletedTabsHistory.length > 0) {
      renderValues.buttons.push(
        <button
          key='Add'
          title='re-add removed tabs'
          className='flexlayout__tab_toolbar_button'
          onClick={() => {
            this.restoreLastDeletedTab(tabSetNode?.getId())
          }}
        >
          <PlusIconNew />
        </button>
      )
    }

    if (className === 'tab-higlight') {
      renderValues.tabClassName = 'tab-higlight'
    }

    if (renderValues && ['nestedTabset', 'raw_records'].includes(component)) {
      const maxIndex = renderValues.buttons.findIndex((button) => button.key === 'max')
      const insertIndex = maxIndex !== -1 ? maxIndex + 1 : renderValues.buttons.length

      if (component === 'nestedTabset') {
        const transposeToggleId = 'AnalyticsGridToggle'
        renderValues.buttons.splice(insertIndex, 0, this.transposeToggleRenderer(transposeToggleId))
      } else if (component === 'raw_records') {
        const summaryToggleId = 'summaryToggle'
        renderValues.buttons.splice(insertIndex, 0, this.summaryToggleRenderer(summaryToggleId))
      }
    }

    return renderValues
  }

  transposeToggleRenderer = (toggleId) => {
    return (
      <div className='flex items-center gap-2' style={{ fontSize: '10px', padding: '0.1rem' }}>
        <span>Transpose</span>
        <Switch
          id={toggleId}
          checked={this.state.toggleStates[toggleId]}
          onCheckedChange={(value) => {
            this.handleToggle(value, toggleId)
          }}
        />
      </div>
    )
  }

  summaryToggleRenderer = (toggleId) => {
    return (
      <div className='flex items-center gap-2' style={{ fontSize: '10px', padding: '0.1rem', marginLeft: '0.5rem' }}>
        <span>Summary</span>
        <Switch
          id={toggleId}
          checked={this.state.toggleStates[toggleId]}
          onCheckedChange={(value) => {
            this.handleToggle(value, toggleId)
          }}
        />
      </div>
    )
  }

  handleToggle = (value, toggleId) => {
    this.setState((prevState) => ({
      toggleStates: {
        ...prevState?.toggleStates,
        [toggleId]: value
      }
    }))
  }

  render() {
    return (
      <>
        <Layout
          ref={this.layoutRef}
          model={this.state.model}
          factory={this.factory.bind(this)}
          font={{ size: '12px' }}
          iconFactory={(e) => this.iconFactory(e)}
          onAction={this.onLayoutAction}
          onRenderTabSet={this.onRenderTabSet}
        />
        {this.state.isTooltipVisible && (
          <PopupTooltip
            buttonVisible={this.state.buttonVisible}
            top={this.state.tooltipPosition.top}
            left={this.state.tooltipPosition.left}
            tooltipText={this.state.tooltipText}
          />
        )}
        <CPNIDialog
          clickedYesShowCPNI={this.clickedYesShowCPNI}
          showPopupCPNI={this.state.showPopupCPNI}
          setshowPopupCPNI={this.setshowPopupCPNI}
          conditions={this.props.currentView?.view?.conditions}
        />
        <DialogRoot
          open={this.state.fwaQueryModal}
          onOpenChange={this.handleHideModal}
          modal
          style={{ width: '98% !important' }}
        >
          <DialogPortal>
            <Overlay />
            <DialogContent>
              {/* <DialogTitle>FWA Query Test</DialogTitle> */}
              <FWAModal fwaQueryResultData={this.state.fwaQueryResultData} />
              <DialogCloseButton />
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
      </>
    )
  }
}

QueryScreenLayout.propTypes = {
  queryViewFilterConditions: PropTypes.object,
  queryTimeInterval: PropTypes.array,
  newViewLoaded: PropTypes.bool,
  mapKPIDetails: PropTypes.array,
  selectedMarkets: PropTypes.array,
  selectedDistance: PropTypes.string,
  toggleSwitch: PropTypes.bool,
  isViewLoaded: PropTypes.bool,
  selectedRowKey: PropTypes.number,
  setTechnology: PropTypes.func,
  showRefresh: PropTypes.bool,
  updateView: PropTypes.func,
  technology: PropTypes.string,
  saveView: PropTypes.func,
  userViews: PropTypes.array,
  updateViews: PropTypes.func,
  geofenceFeatureFlag: PropTypes.bool,
  screenName: PropTypes.string,
  currentView: PropTypes.object,
  netableFeatureFlag: PropTypes.bool,
  callLocationFeatureFlag: PropTypes.bool,
  vendor: PropTypes.string,
  plotClicked: PropTypes.bool,
  showSector: PropTypes.bool,
  setAdditionalColumns: PropTypes.func,
  setOpenMapPopup: PropTypes.func,
  screenHeading: PropTypes.func,
  queryAdditionalColumnsTotal: PropTypes.array,
  queryAdditionalColumns: PropTypes.array,
  setQueryColumns: PropTypes.func,
  region: PropTypes.string,
  setQueryViewData: PropTypes.func,
  setViewData: PropTypes.func,
  setNewViewLoaded: PropTypes.func,
  queryScreenLayout: PropTypes.object,
  displayMapPopup: PropTypes.bool,
  displaySummary: PropTypes.bool,
  setOpenSummary: PropTypes.func,
  queryDefaultColumnsTotal: PropTypes.array,
  setShowSector: PropTypes.func,
  resetToStandardView: PropTypes.bool,
  isFilterApplied: PropTypes.bool,
  setPlotFlag: PropTypes.func,
  setSelectedDistance: PropTypes.func,
  setMapKPIDetails: PropTypes.func,
  setSelectedMarkets: PropTypes.func,
  queryData: PropTypes.bool,
  setMapLayer: PropTypes.func,
  setPreFilterFlag: PropTypes.func,
  showPopup: PropTypes.bool,
  setToggleSwitch: PropTypes.func,
  setSelectedRowKey: PropTypes.string,
  setRegion: PropTypes.func,
  resetUserView: PropTypes.func,
  setNewRecordSelected: PropTypes.func,
  setShowFWAQueryTest: PropTypes.func,
  showFWAQueryTest: PropTypes.bool
}

const mapStateToProps = (state) => {
  return {
    isAdhocFilter: state.QueryReducer.isAdhocFilter,
    queryAdditionalColumnsTotal: state.QueryReducer.queryAdditionalColumnsTotal,
    queryDefaultColumnsTotal: state.QueryReducer.queryDefaultColumnsTotal,
    resetToStandardView: state.UserReducer.resetToStandardView,
    isFilterApplied: state.QueryReducer.isFilterApplied,
    username: state.LoginReducer.username,
    newViewLoaded: state.UserReducer.newViewLoaded,
    displaySummary: state.QueryReducer.displaySummary,
    queryScreenLayout: state.QueryReducer.queryScreenLayout,
    displayMapPopup: state.QueryReducer.displayMapPopup,
    showSector: state.QueryReducer.showSector,
    selectedDistance: state.QueryReducer.selectedDistance,
    mapKPI: state.QueryReducer.mapKPI,
    plotClicked: state.QueryReducer.plotClicked,
    arcData: state.QueryReducer.arcData,
    queryData: state.QueryReducer.queryData,
    showPopup: state.UserReducer.showPopup,
    queryTimeFrame: state.QueryReducer.queryTimeFrame,
    mapKPIDetails: state.QueryReducer.mapKPIDetails,
    selectedMarkets: state.QueryReducer.selectedMarkets,
    toggleSwitch: state.QueryReducer.toggleSwitch,
    netableFeatureFlag: state.QueryReducer.netableFeatureFlag,
    callLocationFeatureFlag: state.QueryReducer.callLocationFeatureFlag,
    setRecordEventData: PropTypes.func,
    showFWAQueryTest: state.QueryReducer.showFWAQueryTest,
    queryTimeInterval: state.QueryReducer.queryTimeInterval,
    selectedRecordEvents: state.QueryReducer.selectedRecordEvents
    // currentView is intentionally NOT mapped from Redux
  }
}
const mapDispatchToProps = (dispatch) => {
  return {
    setQueryConfigurations: (payload) => dispatch(setQueryConfigurations(payload)),
    setQuerySubFieldTableData: (payload) => dispatch(setQuerySubFieldTableData(payload)),
    setDisplayTime: (payload) => dispatch(setDisplayTime(payload)),
    setQueryColumns: (columns) => dispatch(setQueryColumns(columns)),
    setAdditionalColumns: (additionaColumns) => dispatch(setAdditionalColumns(additionaColumns)),
    setQueryColumnOrder: (payload) => dispatch(setQueryColumnOrder(payload)),
    setViewData: (payload) => dispatch(setViewData(payload)),
    setNewViewLoaded: (payload) => dispatch(setNewViewLoaded(payload)),
    setQueryViewData: (payload) => dispatch(setQueryViewData(payload)),
    setOpenSummary: (payload) => dispatch(setOpenSummary(payload)),
    setOpenMapPopup: (payload) => dispatch(setOpenMapPopup(payload)),
    setShowSector: (payload) => dispatch(setShowSector(payload)),
    setMapLayer: (payload) => dispatch(setMapLayer(payload)),
    setSelectedDistance: (payload) => dispatch(setSelectedDistance(payload)),
    setMapKPIDetails: (payload) => dispatch(setMapKPIDetails(payload)),
    screenHeading: (header) => dispatch({ type: 'SCREENHEADING', payload: header }),
    setPlotFlag: (payload) => dispatch(setPlotFlag(payload)),
    setPreFilterFlag: (flag) => dispatch(setPreFilterFlag(flag)),
    setSelectedMarkets: (payload) => dispatch(setSelectedMarkets(payload)),
    setToggleSwitch: (payload) => dispatch(setToggleSwitch(payload)),
    setNewRecordSelected: (flag) => dispatch(setNewRecordSelected(flag)),
    setShowFWAQueryTest: (flag) => dispatch(setShowFWAQueryTest(flag))
  }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(QueryScreenLayout))
