import React, { useRef, useState, useCallback, useEffect, useMemo } from 'react'
import PropTypes from 'prop-types'
import { AgGridReact } from 'ag-grid-react'
import { withRouter } from 'react-router-dom'
import {
  ExcludedSectors,
  gotoConstants,
  IncludedSectors,
  bulkPasteNotesMaxLimit,
  anpdScreens,
  grid3ColumnOrder,
  agGridColumn,
  MNIDrillDownKPI,
  ECDSDrillDownKPI,
  EnabledTabsConstants,
  ANPDDrillDownKPI,
  excludedKPIForDrillDown,
  GEOLOCATION_REGION
} from '../Constants'
import LoadTime from 'components/LoadTime'
import ReturnedRecords from '../components/ReturnedRecords'
import MaxRecords from '../components/MaxRecords'
import 'ag-grid-enterprise'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-balham.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import '../css/Table.css'
import '../css/Canvas.css'
import '../css/ag-grid-sidebar-custom.css'
import { API_Config, API_Config_Common } from '../config/APIConfig'
import CustomTooltip from '../components/HomeScreen/CustomTooltip'
import { getCookie } from './http_utils'
import { useDispatch, useSelector } from 'react-redux'
import AdminTooltipScreenLayout from 'components/AdminTooltip/AdminTooltipScreenLayout'
import { setShowPopup } from 'store/actions/UserActions'
import { setShowFWAQueryTest, setOpenSummary, setHandOffDisable } from 'store/actions/QueryActions'
import { setMapToHomeFilters } from 'store/actions/HomeActions'
import { convertToMultiFilter, formatIpString } from './CommonUtils'
import ReportIcon from '../assets/Report-icon.webp'
import DatePickerEditableCell from 'components/HomeScreen/DatePickerEditableCell'
import * as _ from 'lodash'
import { useFetchTooltips } from './useFetchTooltips'
import { useGenerateColumnDefs } from './useGenerateColumnDefs'
import { dropByCacheKey } from 'react-router-cache-route'
import CustomStatsToolPanel from './CustomStatsToolPanel'
import CustomDropdownPanel from './CustomDropdownPanel'
import { fetchUserView, getAllKpiDetails } from 'api/actions'
import { getStartAndEndTimeForMasterStatURL, getStartAndEndTime } from './StatUtils'
import { useToast } from 'components/ui/Toast'
import { hostName } from 'config/Config'
import CustomColumnSelection from './CustomColumnSelection'
import ColorPicker from './ColorPicker'
import { setColumnColors, setTextColors, setGridColor, setGridTextColor } from '../store/actions/GlobalActions'
import { TableSyncService } from './TableSyncService'
import DatePickerFilter from 'components/GeoFence/DatePickerFilter'
import { HeaderHeightDialog } from './HeaderHeightDialog'
import { getDataRoleRoutes } from './UserDataRoleUtil'
import { region_config } from 'config/RegionConfig'
import { Actions } from 'flexlayout-react'
import PRBChartModal from './PRBChartModal'
import AddNotesModal from './AddNotesModal'
import KPITrendChart from './KPITrendChart'
import { ssl } from 'config/Config'
import { saveUserNotesData } from 'api/actions'
import moment from 'moment'
import axios from 'axios'
import notesEventEmitter, { notesEventsConstants } from './NotesEventEmitter'
import { getHashColor } from './ThematicColorUtils'
import rttLoaderGif from '../assets/loader.gif'
import rttLoaderIcon from '../assets/rtt-logo.png'
import { getPeerHomeRoute, getPeerMapRoute, isEcdsHomeRoute, isEcdsMapRoute } from './ScreenRouteUtils'
import { supportsNgapHighlighting, hasValidNgapId } from './NgapFilterUtils'
import NgapIdRegistry from './NgapIdRegistry'
import { applyNgapIdFilter } from './useNgapFiltering'
import { toast } from 'react-toastify'
import { getUniqueExportParams } from './agGridExportUtils'
import { usesStableColumnStyles, decorateColumnDefs, gridStyleScope, buildHeaderCss, registerLiveViewGrid } from './ViewGridPersistence'

const isFwaDrillDownKpi = (colId) => typeof colId === 'string' && colId.toUpperCase().includes('FWA')

const canDrillDownKpiToQuery = (vendor, colId, value) => {
  if (value === 0 || value === '0') return false
  if (isFwaDrillDownKpi(colId)) return true
  if (vendor === 'MNI') return MNIDrillDownKPI.includes(colId)
  if (vendor === 'ECDS') return ECDSDrillDownKPI.includes(colId)
  return false
}

function CustomGridLoadingOverlay() {
  const [loaderSrc, setLoaderSrc] = useState(rttLoaderGif)

  return (
    <div className='ag-overlay-loading-center' style={{ border: 'none', background: 'transparent', boxShadow: 'none' }}>
      <div
        className='flex flex-col items-center rounded-md bg-white/85'
        style={{ gap: 'clamp(8px, 1.5vw, 12px)', padding: 'clamp(12px, 2vw, 18px)' }}
      >
        <img
          src={loaderSrc}
          alt='Loading data'
          className='h-auto w-auto'
          onError={() => setLoaderSrc(rttLoaderIcon)}
          style={{ objectFit: 'contain', width: 'clamp(96px, 12vw, 128px)', height: 'clamp(96px, 12vw, 128px)' }}
        />
        <span style={{ fontSize: 'clamp(12px, 1.3vw, 14px)', fontWeight: 600, color: '#111827' }}>Loading...</span>
      </div>
    </div>
  )
}

const sideBar = {
  toolPanels: [
    {
      id: 'columns',
      labelDefault: 'Columns',
      labelKey: 'columns',
      iconKey: 'columns',
      toolPanel: 'agColumnsToolPanel',
      toolPanelParams: {
        suppressRowGroups: true,
        suppressValues: true,
        suppressPivotMode: true,
        suppressPivots: true
      }
    },
    {
      id: 'filters',
      labelDefault: 'Filters',
      labelKey: 'filters',
      iconKey: 'filter',
      toolPanel: 'agFiltersToolPanel'
    }
  ],
  defaultToolPanel: false
}

const chartToolPanelsDef = {
  defaultToolPanel: 'settings',
  settingsPanel: {
    chartGroupsDef: {
      pieGroup: ['doughnut', 'pie'],
      columnGroup: ['stackedColumn', 'column', 'normalizedColumn'],
      barGroup: ['bar']
    }
  }
}

const chartThemeOverrides = {
  line: {
    axes: {
      time: {
        type: 'time',
        label: {
          formatter: (params) => {
            return Intl.DateTimeFormat('en-US', {
              day: '2-digit',
              month: '2-digit',
              year: undefined,
              hour: '2-digit',
              minute: 'numeric',
              hourCycle: 'h23'
            })
              .format(params.value)
              .replace(',', '')
          }
        }
      }
    }
  }
}

/**
 * Reads column styles for a given grid from the view.
 * Prefers the new `columnStyles` format; falls back to legacy `colorData` / `textColorData`
 * so that existing saved views continue to work.
 * Returns: { [columnId]: { backgroundColor, textColor } }
 */
// Header settings for grids without a user view, kept per grid so they survive remounts
const localHeaderSettings = new Map()
const EMPTY_COLUMN_DEFS = []
let nextViewGridStyleScope = 0

const migrateToColumnStyles = (view, gridName) => {
  const existing = view?.columnStyles?.[gridName]
  if (existing && !Array.isArray(existing) && Object.keys(existing).length > 0) return existing

  // Legacy fallback: merge colorData and textColorData into the new shape
  // Views saved before per-datasource query grids store colors under plain 'queryGrid'
  const legacyGridName = gridName?.startsWith('queryGrid_') ? 'queryGrid' : null
  const pickColors = (map) => {
    const own = map?.[gridName]
    if (own && !Array.isArray(own) && Object.keys(own).length > 0) return own
    return (legacyGridName && map?.[legacyGridName]) || {}
  }
  const bgColors = pickColors(view?.colorData)
  const txtColors = pickColors(view?.textColorData)
  const allKeys = new Set([...Object.keys(bgColors), ...Object.keys(txtColors)])
  if (allKeys.size === 0) return {}
  const merged = {}
  allKeys.forEach((key) => {
    merged[key] = { backgroundColor: bgColors[key] || null, textColor: txtColors[key] || null }
  })
  return merged
}

const splitColumnStyles = (styles) => TableSyncService.columnStylesToColorMaps(styles)

/**
 * Resolves a grid's column styles. With table sync on, a Map grid that has no color entry of its
 * own mirrors the Home (alarmCarrier) grid's colors.
 */
const resolveGridColumnStyles = (view, gridName, isSyncEnabled) => {
  const hasOwnEntry = [view?.columnStyles, view?.colorData, view?.textColorData].some(
    (colorsByGrid) => colorsByGrid?.[gridName] && typeof colorsByGrid[gridName] === 'object'
  )
  if (gridName === 'mapGrid' && isSyncEnabled === true && !hasOwnEntry) {
    return migrateToColumnStyles(view, 'alarmCarrier')
  }
  return migrateToColumnStyles(view, gridName)
}

// Test hook: exposes grid APIs to Cypress (window.__agGridApis[gridName]) so e2e specs can
// assert persisted column/filter/sort state. No-op outside Cypress.
const registerGridApiForE2E = (gridName, api) => {
  if (typeof window === 'undefined' || !window.Cypress || !gridName || !api) return
  window.__agGridApis = window.__agGridApis || {}
  window.__agGridApis[gridName] = api
}

function AgGridWrapper(props) {
  const { rowData } = props
  const gridRef = useRef(null)
  const screenFlag = props.screen
  const parentProps = props.parentProps
  //Grid message when no markets are selected
  const gridMessage =
    (screenFlag === gotoConstants.HOME || screenFlag === 'regionSummary') &&
    (parentProps?.selected_markets?.length === 0 ||
      gridRef.current?.props?.parentProps?.network !== parentProps?.currentView?.technology)
      ? 'Select Markets in Configure Tab'
      : screenFlag === gotoConstants.KILLERUEHOME
        ? 'Click on a KillerUe Triangle in the alarm grid.'
        : props.defaultMessage
  let dataSource = props.dataSourceFromFilter
  if (dataSource === '') {
    dataSource = 'AMF'
  }
  const getANPDScreens = []
  anpdScreens.forEach((screenList) => {
    if (screenList?.routerName) {
      const scrname = screenList?.routerName + ';' + screenList?.routerDisplayName
      getANPDScreens.push(scrname)
    }
  })
  const toast = useToast()
  const [autoSizeScroll, setAutoSizeScroll] = useState(true)
  const autoSizedColumns = useRef([])
  const [isFirstRendered, setIsFirstRendered] = useState(false)
  // const [killerUEHomeColumnState, setKillerUEHomeColumnState] = useState([])
  const [showPopup, setPopup] = useState(false)
  const [showHeaderHeight, setShowHeaderHeight] = useState(false)
  const headerSettingsKey = props.gridName ?? screenFlag
  const [localHeaderSetting, setLocalHeaderSetting] = useState(() => localHeaderSettings.get(headerSettingsKey))
  const isMarketTrendGrid = screenFlag === gotoConstants.MARKETTRENDTHRESHOLDS
  const [textAlignment, setTextAlignment] = useState(
    isMarketTrendGrid ? 'horizontal' : localHeaderSetting?.textAlignment ?? 'vertical'
  )
  const effectiveHeaderHeight = isMarketTrendGrid
    ? 50
    : parentProps?.userView?.headerHeight || localHeaderSetting?.headerHeight || 90
  const effectiveTextAlignment = isMarketTrendGrid
    ? 'horizontal'
    : parentProps?.userView?.textAlignment ?? localHeaderSetting?.textAlignment ?? 'vertical'
  const [colNameSelected, setColNameSelected] = useState('')
  // const [noRefreshOnload, setnoRefreshOnload] = useState(false)
  // const [noRefreshwhileUpdate, setnoRefreshwhileUpdate] = useState(false)
  const { defaultProfile } = useSelector((state) => state?.LoginReducer)
  const [params, setParams] = useState({})
  const [quickFilterText, setQuickFilterText] = useState()
  const [openColorPicker, setOpenColorPicker] = useState(false)
  const [colorPickerColumn, setColorPickerColumn] = useState(false)
  const [colorPickerPosition, setColorPickerPosition] = useState(false)
  const [pageNumber, setPageNumber] = useState(1)
  const mousePositionRef = useRef({ x: 0, y: 0 })

  const dispatch = useDispatch()
  const tooltipDesc = useSelector((state) => state.UserReducer.tooltipDesc)
  const updateTooltipDescData = tooltipDesc || {}
  const columnColors = useSelector((state) => state.GlobalReducer.columnColors)
  const textColors = useSelector((state) => state.GlobalReducer.textColors)
  // const [columnColorObj,setColumnColorObj] = useState({})

  // columnStylesData: single source of truth for column colors — { [columnId]: { backgroundColor, textColor } }
  // Initialized from view.columnStyles with legacy fallback to colorData / textColorData
  const [columnStylesData, setColumnStylesData] = useState(() =>
    migrateToColumnStyles(parentProps?.currentView?.view, props.gridName)
  )

  const { loadedViewState } = useSelector((state) => state.HomeReducer)
  // multipleColors and multipleColumnColors removed — colorData is the single source of truth
  const [sourceHO, setSourceHO] = useState()
  const [targetHO, setTargetHO] = useState()
  const [thematicColumns, setThematicColumns] = useState({}) // tracks which columns have thematic coloring applied

  const isRestoringColumnState = useRef(false)

  const hasRestoredInitialState = useRef(false)
  const isApplyingGridStateRef = useRef(false)
  const previousGroupByCellNameRef = useRef(props.groupByCellName)
  const isUserInteractingRef = useRef(false)
  const columnSaveTimerRef = useRef(null)
  const isFlushingColumnSaveRef = useRef(false)
  const saveFilterModelRef = useRef(null)
  const lastAppliedMapAlarmFilterRef = useRef(undefined)
  const hasAppliedAutoSizeRef = useRef(false)
  // Track last colors dispatched to Redux to avoid loop: dispatch → selector update → effect re-run → dispatch
  const lastDispatchedColorRef = useRef(null)
  const lastDispatchedTextColorRef = useRef(null)
  const normalizeColorMap = useCallback((value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
    return value
  }, [])

  const areColorMapsEqual = useCallback(
    (left, right) => {
      const leftMap = normalizeColorMap(left)
      const rightMap = normalizeColorMap(right)
      const leftKeys = Object.keys(leftMap)
      const rightKeys = Object.keys(rightMap)

      if (leftKeys.length !== rightKeys.length) return false

      for (const key of leftKeys) {
        if (leftMap[key] !== rightMap[key]) return false
      }

      return true
    },
    [normalizeColorMap]
  )

  const buildSortModelFromColumnState = (columnState = []) => {
    return columnState
      .filter((column) => Boolean(column?.sort))
      .sort((left, right) => {
        const leftIndex = Number.isFinite(left?.sortIndex) ? left.sortIndex : Number.MAX_SAFE_INTEGER
        const rightIndex = Number.isFinite(right?.sortIndex) ? right.sortIndex : Number.MAX_SAFE_INTEGER
        return leftIndex - rightIndex
      })
      .map((column, index) => ({
        colId: column.colId,
        sort: column.sort,
        sortIndex: Number.isFinite(column?.sortIndex) ? column.sortIndex : index
      }))
  }

  const notifyTableStateChange = (api, tableStateOverrides = {}) => {
    const restoreGuardRef = props?.restoreGuardRef || parentProps?.restoreGuardRef
    if (restoreGuardRef?.current) return
    const onTableStateChange = props?.onTableStateChange || parentProps?.onTableStateChange
    if (!onTableStateChange || !api) return

    const columnState = tableStateOverrides.columnState || api.getColumnState?.() || []
    const filterModel = tableStateOverrides.filterModel || api.getFilterModel?.() || {}
    const sortModel =
      tableStateOverrides.sortModel ||
      (typeof api.getSortModel === 'function' ? api.getSortModel() || [] : buildSortModelFromColumnState(columnState))
    const viewComponentName = parentProps?.viewComponentName ?? props?.viewComponentName
    let headerHeight =
      tableStateOverrides.headerHeight ??
      parentProps?.currentView?.view?.[viewComponentName]?.headerHeight ??
      parentProps?.userView?.headerHeight ??
      localHeaderSettings.get(headerSettingsKey)?.headerHeight ??
      props.headerHeight
    const syncedTextAlignment =
      tableStateOverrides.textAlignment ??
      parentProps?.currentView?.view?.[viewComponentName]?.textAlignment ??
      parentProps?.userView?.textAlignment ??
      textAlignment

    if (typeof headerHeight === 'string') {
      headerHeight = Number(headerHeight.replace('px', ''))
    }

    onTableStateChange({
      columnState,
      filterModel,
      sortModel,
      headerHeight,
      textAlignment: syncedTextAlignment,
      colorData: tableStateOverrides.colorData ?? splitColumnStyles(columnStylesData).colorData,
      textColorData: tableStateOverrides.textColorData ?? splitColumnStyles(columnStylesData).textColorData,
      gridName: props.gridName,
      overrideKeys: Object.keys(tableStateOverrides)
    })
  }

  const [prbChartData, setPrbChartData] = useState({})
  const [modalOpen, setModalOpen] = useState(false)
  const [carrierKey, setCarrierKey] = useState('')
  const [modalOpenNotes, setModalOpenNotes] = useState(false)
  const [notesReqObject, setNotesReqObject] = useState([])
  const [kpiTrendChartData, setKpiTrendChartData] = useState([])
  const [kpiTrendModalOpen, setKpiTrendModalOpen] = useState(false)
  const [kpiName, setKpiName] = useState('')
  const defaultColDef = {
    // autoHeaderHeight: true,
    // wrapHeaderText: false,
    resizable: true,
    sortable: true,
    filter: true,
    enableValue: true,
    enableRowGroup: true,
    enablePivot: true,
    minWidth: [gotoConstants.EVENTGRID, gotoConstants.ANPDEVENTGRID, gotoConstants.ANALYTICSGRID].includes(screenFlag)
      ? 60
      : 35,
    ...((screenFlag === gotoConstants.KILLERUEHOME ||
      screenFlag === gotoConstants.HOME ||
      screenFlag === gotoConstants.MAP ||
      screenFlag === 'regionSummary') && {
      tooltipComponent: 'customTooltip'
    }),
    ...(screenFlag ===
      (gotoConstants.EVENTGRID ||
        gotoConstants.ANPDEVENTGRID ||
        gotoConstants.ANALYTICSGRID ||
        gotoConstants.KPIEXPLORERGRID) && {
      flex: 1
    }),
    ...((screenFlag === gotoConstants.QUERY ||
      screenFlag === gotoConstants.SUBFIELDS ||
      screenFlag === gotoConstants.HANDOVER ||
      screenFlag === gotoConstants.ANCHORMATRIX ||
      screenFlag === gotoConstants.ANPDSUBFIELDS ||
      screenFlag === gotoConstants.ANPDQUERY ||
      screenFlag === gotoConstants.Handoff) && { minWidth: 50 }),
    ...(screenFlag === gotoConstants.NOTESGRID && {
      headerCheckboxSelection: props.headerCheckbox,
      headerCheckboxSelectionFilteredOnly: true
    })
  }

  const panelParam = { screen: '' }
  const loadTimeParam = { grid: '' }
  if (gotoConstants.KILLERUE === screenFlag) {
    panelParam.screen = 'killerue'
    loadTimeParam.grid = 'killerUeGrid'
  } else if (gotoConstants.MAP === screenFlag) {
    panelParam.screen = 'map'
    loadTimeParam.grid = 'mapGrid'
  } else if (gotoConstants.STATISTICS === screenFlag) {
    panelParam.screen = 'statistics'
    loadTimeParam.grid = 'statData'
  } else if (gotoConstants.QUERY === screenFlag) {
    panelParam.screen = 'query'
    loadTimeParam.grid = 'queryGrid'
  } else if (gotoConstants.DISTANCEHISTOGRAM === screenFlag) {
    panelParam.screen = 'disthisto'
    loadTimeParam.grid = 'distanceHistogramGrid'
  } else if (gotoConstants.MOBILELOCATOR === screenFlag) {
    panelParam.screen = 'mobileNumber'
    loadTimeParam.grid = 'mobileNumberDetails'
  } else if (gotoConstants.ANPDQUERY === screenFlag) {
    panelParam.screen = 'Anpdquery'
    loadTimeParam.grid = 'queryGrid'
  } else if (gotoConstants.ANPDDISTANCEHISTOGRAM === screenFlag) {
    panelParam.screen = 'AnpdDistanceHistogram'
    loadTimeParam.grid = 'AnpdDistanceHistogram'
  } else if (gotoConstants.FWAAnchorReport === screenFlag) {
    panelParam.screen = 'FWAAnchorReport'
    loadTimeParam.grid = 'FWAAnchorGrid'
  } else if (screenFlag === gotoConstants.AUTORCAGRID) {
    panelParam.screen = 'AutoRCAGrid'
    loadTimeParam.grid = 'AutoRCAGrid'
  }

  const statusBar = {
    statusPanels: [
      {
        statusPanel: ReturnedRecords,
        statusPanelParams: panelParam,
        align: 'left'
      },
      ...(screenFlag !== gotoConstants.MAP &&
      screenFlag !== gotoConstants.MOBILELOCATOR &&
      screenFlag !== gotoConstants.HISTORICALNOTESGRID &&
      screenFlag !== gotoConstants.MISSEDCELLSITES &&
      screenFlag !== gotoConstants.MARKETTRENDTHRESHOLDS
        ? [
            {
              statusPanel: MaxRecords,
              statusPanelParams: panelParam,
              align: 'center'
            }
          ]
        : []),
      ...(screenFlag !== gotoConstants.MISSEDCELLSITES && screenFlag !== gotoConstants.MARKETTRENDTHRESHOLDS
        ? [
            {
              statusPanel: LoadTime,
              statusPanelParams: loadTimeParam,
              align: 'right'
            }
          ]
        : [])
    ]
  }

  const frameworkComponents = {
    ...(screenFlag !== gotoConstants.KILLERUEHOME &&
      screenFlag !== (gotoConstants.NOTESGRID || gotoConstants.HISTORICALNOTESGRID) && {
        LoadTime: LoadTime,
        ReturnedRecords: ReturnedRecords
      }),
    ...(screenFlag !== gotoConstants.MAP &&
      screenFlag !== gotoConstants.KILLERUEHOME &&
      screenFlag !== (gotoConstants.NOTESGRID || gotoConstants.HISTORICALNOTESGRID) && {
        MaxRecords: MaxRecords
      }),
    ...((screenFlag === gotoConstants.MAP ||
      screenFlag === gotoConstants.KILLERUEHOME ||
      screenFlag === gotoConstants.HOME ||
      screenFlag === 'regionSummary') && {
      customTooltip: CustomTooltip
    }),
    ...(screenFlag === gotoConstants.ANALYTICSGRID && {
      customDropdownPanel: CustomDropdownPanel
    }),
    ...((screenFlag === gotoConstants.HOME || screenFlag === 'regionSummary' || screenFlag === gotoConstants.MAP) && {
      customColumnSelection: CustomColumnSelection
    }),
    ...(screenFlag === gotoConstants.ANALYTICSGRID && {
      customToolPanel: CustomStatsToolPanel
    }),
    ...(screenFlag === gotoConstants.NOTESGRID && {
      customEditor: DatePickerEditableCell,
      notesSelectAllHeader: props.notesSelectAllHeader
    }),
    ...(props.gridName === 'geofences' && {
      agDateInput: DatePickerFilter
    }),
    customLoadingOverlay: CustomGridLoadingOverlay
  }

  const { toolTipData } =
    screenFlag !== gotoConstants.ANALYTICSGRID &&
    useFetchTooltips(
      [gotoConstants.HANDOVER, gotoConstants.QUERY, gotoConstants.ANCHORMATRIX, gotoConstants.Handoff].includes(
        screenFlag
      )
        ? props?.columns?.map((c) => c?.field)
        : (props?.columns ?? []),
      dataSource,
      [gotoConstants.HANDOVER, gotoConstants.ANCHORMATRIX, gotoConstants.Handoff].includes(screenFlag)
        ? gotoConstants.QUERY
        : screenFlag
    )

  const lastTooltipPayloadRef = useRef('')
  const setTooltipData = parentProps?.setTooltipData

  useEffect(() => {
    if (screenFlag === gotoConstants.MAP) return
    if (toolTipData && setTooltipData) {
      const tooltipdata = toolTipData?.filter(
        (info) => info.enums !== null && info.enums !== undefined && info.enums.includes('\n')
      )
      const nextPayload = JSON.stringify(tooltipdata || [])
      if (lastTooltipPayloadRef.current !== nextPayload) {
        lastTooltipPayloadRef.current = nextPayload
        setTooltipData(tooltipdata)
      }
    }
  }, [screenFlag, toolTipData, setTooltipData])

  useEffect(() => {
    if (!props?.autoSize) {
      hasAppliedAutoSizeRef.current = false
      return
    }

    if (hasAppliedAutoSizeRef.current) return

    autoSizeColumns(params)
    hasAppliedAutoSizeRef.current = true
  }, [props.autoSize])

  // NOTE: Disabled reactive mapAlarmFilter application here because it can
  // create recursive grid/filter update loops under rapid state sync updates.
  useEffect(() => {
    const isTargetGrid =
      (screenFlag === gotoConstants.HOME && props.gridName === 'alarmCarrier') ||
      (screenFlag === gotoConstants.MAP && props.gridName === 'mapGrid')

    if (!isTargetGrid) return

    const api = params?.api || gridRef?.current?.api
    if (!api) return

    const wasGroupByCellNameChecked = previousGroupByCellNameRef.current === true
    previousGroupByCellNameRef.current = props.groupByCellName

    const currentState = api.getColumnState() || []
    const cellNameColumns = currentState.filter((column) => column.colId === 'cell_name')
    const groupedColumnsToUnhide = currentState.filter(
      (column) => column?.rowGroup === true || typeof column?.rowGroupIndex === 'number'
    )
    if (props.groupByCellName) {
      if (wasGroupByCellNameChecked && props.skipUngroupOnGroupByCellNameUncheck) return
      if (cellNameColumns.length === 0) return

      const findColumnByAliases = (aliases) => currentState.find((column) => aliases.includes(column?.colId))
      const sortPriorityColumns = (
        parentProps.network === '5G'
          ? [findColumnByAliases(['gNB']), findColumnByAliases(['Sector_5G']), findColumnByAliases(['Carrier_5G'])]
          : [findColumnByAliases(['eNB']), findColumnByAliases(['Sector_4G']), findColumnByAliases(['Carrier_4G'])]
      )
        .filter(Boolean)
        .filter((column, index, columns) => columns.findIndex((entry) => entry.colId === column.colId) === index)

      const nextState = cellNameColumns.map((column) => ({
        colId: column.colId,
        rowGroup: true,
        rowGroupIndex: 0,
        hide: true,
        sort: 'desc',
        sortIndex: 0
      }))

      const additionalSortState = sortPriorityColumns.map((column, index) => ({
        colId: column.colId,
        sort: 'desc',
        sortIndex: index + 1
      }))

      api.applyColumnState({
        defaultState: {
          rowGroup: false,
          rowGroupIndex: null,
          sort: null
        },
        state: [...nextState, ...additionalSortState]
      })

      const autoSizeTargetAliases =
        parentProps.network === '5G'
          ? ['gNB', 'Sector_5G', 'Carrier_5G', 'cell_name']
          : ['eNB', 'Sector_4G', 'Carrier_4G', 'cell_name']
      const allGridColumnIds = api.getAllGridColumns?.().map((column) => column.getColId()) || []
      const columnsToAutoSize = allGridColumnIds.filter((colId) => autoSizeTargetAliases.includes(colId))
      if (columnsToAutoSize.length > 0) {
        api.autoSizeColumns(columnsToAutoSize)
      }

      api.expandAll()
    } else {
      if (props.skipUngroupOnGroupByCellNameUncheck) return
      if (!wasGroupByCellNameChecked) return

      api.applyColumnState({
        defaultState: {
          rowGroup: false,
          rowGroupIndex: null,
          sort: null
        }
      })

      if (groupedColumnsToUnhide.length > 0) {
        api.applyColumnState({
          state: groupedColumnsToUnhide.map((column) => ({
            colId: column.colId,
            hide: false,
            rowGroup: false,
            rowGroupIndex: null,
            sort: null
          }))
        })
      }
    }
  }, [
    screenFlag,
    props.gridName,
    props.groupByCellName,
    props.skipUngroupOnGroupByCellNameUncheck,
    params,
    parentProps?.currentView?.viewname
  ])

  useEffect(() => {
    screenFlag === gotoConstants.MAP && setMapAlarmFilter()
  }, [parentProps?.mapAlarmFilter])

  // Cleanup the column-save debounce timer when the component unmounts
  useEffect(() => {
    return () => {
      clearTimeout(columnSaveTimerRef.current)
    }
  }, [])

  const setMapAlarmFilter = () => {
    const apiRef = props?.api
    if (!apiRef || typeof apiRef.setFilterModel !== 'function') return

    const nextMapAlarmFilter = Boolean(parentProps?.mapAlarmFilter)
    if (lastAppliedMapAlarmFilterRef.current === nextMapAlarmFilter) return

    const nextFilterModel = nextMapAlarmFilter
      ? {
          alarmRecord: {
            filterModels: [null, { filterType: 'set', values: ['1'] }],
            filterType: 'multi'
          }
        }
      : null

    apiRef.setFilterModel(nextFilterModel)
    lastAppliedMapAlarmFilterRef.current = nextMapAlarmFilter
  }

  const columnDefs = useGenerateColumnDefs({
    columns: props.columns,
    gridName: props.gridName,
    groupByCellName: props.groupByCellName,
    rowData,
    screenFlag,
    enableQueryThemeStyling: props.enableQueryThemeStyling,
    tooltip: props.tooltip,
    toolTipData,
    vendor: parentProps?.vendor,
    selectedEventSubFields: parentProps?.selectedEventSubFields,
    updateTooltipDescData: updateTooltipDescData,
    defaultProfile: defaultProfile,
    currentView: parentProps?.currentView?.view
    //anpdRegionQuery: parentProps?.currentView?.view?.conditions?.Region,
    //anpdRegionTimezone: parentProps?.currentView?.view?.anpdRegionTZ
  })

  const hexColumnsToPreserve = ['CSL_4G_FIRST_MR_SERVING_CELL_ID', 'CSL_4G_FIRST_NBR_CGI_1_CELL_ID']

  const processColumnDefsForHex = (defs) => {
    if (!defs || !Array.isArray(defs)) return defs
    return defs.map((col) => {
      const fieldName = col.field || col.colId
      if (hexColumnsToPreserve.includes(fieldName)) {
        return {
          ...col,
          cellDataType: 'text', // Forces AG Grid to treat as a string
          filter: 'agMultiColumnFilter', // Forces the filter to use text matching
          valueFormatter: (params) => params.value // Bypasses any default numeric formatters
        }
      }
      // If the column has children (grouped columns), process them recursively
      if (col.children) {
        return { ...col, children: processColumnDefsForHex(col.children) }
      }
      return col
    })
  }

  const finalColumnDefs = processColumnDefsForHex(
    props.columnDefs?.length > 0 ? props.columnDefs : props.columns?.length > 0 ? columnDefs : []
  )

  const stableStyles = usesStableColumnStyles(props.gridName)
  const activeThematicColumnRef = useRef(null)
  const stableStylesRef = useRef(columnStylesData)
  stableStylesRef.current = columnStylesData
  // React 17 compatible per-instance CSS scope (useId requires React 18).
  const styleScopeRef = useRef(null)
  if (styleScopeRef.current === null) styleScopeRef.current = gridStyleScope(++nextViewGridStyleScope)
  const styleScope = styleScopeRef.current
  const baseColumnDefs = props.columnDefs?.length > 0 ? props.columnDefs : props.columns?.length > 0 ? columnDefs : EMPTY_COLUMN_DEFS
  const styledColumnDefs = useMemo(
    () => stableStyles ? decorateColumnDefs(baseColumnDefs, () => stableStylesRef.current, () => activeThematicColumnRef.current) : baseColumnDefs,
    [stableStyles, baseColumnDefs]
  )
  const headerStyles = stableStyles && Object.keys(thematicColumns).length > 0
    ? Object.fromEntries(Object.entries(columnStylesData || {}).filter(([id]) => !thematicColumns[id]))
    : columnStylesData
  const headerCss = stableStyles ? buildHeaderCss(baseColumnDefs, headerStyles, styleScope) : ''
  const viewGridHostRef = useRef(null)
  const snapshotView = parentProps?.currentView || props.currentView
  const snapshotReadRef = useRef(null)
  snapshotReadRef.current = () => {
    const api = params?.api
    const guard = props?.restoreGuardRef || parentProps?.restoreGuardRef
    // Never overwrite a saved configuration with an uninitialized or restoring grid.
    if (!isFirstRendered || props.loading || guard?.current || isRestoringColumnState.current || isApplyingGridStateRef.current) return null
    if (!api || api.isDestroyed?.() || !viewGridHostRef.current?.getClientRects().length) return null
    return api
  }
  useEffect(() => registerLiveViewGrid(props.gridName, snapshotView, () => snapshotReadRef.current?.()), [
    props.gridName, params?.api, snapshotView?.viewname, snapshotView?.viewName, snapshotView?.username,
    snapshotView?.userName, snapshotView?.region, snapshotView?.technology, snapshotView?.vendor, Boolean(snapshotView?.view)
  ])

  const [columnDefObj, setColumnDefObj] = useState([])
  const thematicMapRef = useRef({})

  useEffect(() => {
    if (stableStyles || props?.rowData?.length > 0) {
      if (activeThematicColumnRef.current) {
        const filteredStylesData = { ...columnStylesData }
        delete filteredStylesData[activeThematicColumnRef.current]
        invokeColor(params, filteredStylesData, columnDefObj)

        // Re-apply thematic via the single-pass processor — no separate forEachNode
        const gridApi = params?.api || gridRef?.current?.api
        if (gridApi && thematicMapRef.current[activeThematicColumnRef.current]) {
          processThematicNodes(gridApi, {
            clearColumn: null,
            applyColumn: activeThematicColumnRef.current,
            updateRefs: false // refs already correct, just re-painting after data refresh
          })
        }
      } else {
        invokeColor(params, columnStylesData, columnDefObj)
      }
    }
  }, [props.rowData, columnStylesData, params?.api, stableStyles])

  const isSyncEnabled = props?.isTableSyncEnabled ?? parentProps?.isTableSyncEnabled ?? true

  useEffect(() => {
    const styles = resolveGridColumnStyles(parentProps?.currentView?.view, props.gridName, isSyncEnabled)
    const { colorData: viewColors, textColorData: viewTextColors } = splitColumnStyles(styles)

    setColumnStylesData((prevStyles) => (_.isEqual(prevStyles, styles) ? prevStyles : styles))

    // Keep Redux in sync so ColorPicker initial values and SaveView remain compatible.
    // Only dispatch when the value for this grid actually changed.
    if (!areColorMapsEqual(lastDispatchedColorRef.current, viewColors)) {
      lastDispatchedColorRef.current = viewColors
      dispatch(setGridColor({ gridName: props.gridName, colors: viewColors }))
    }
    if (!areColorMapsEqual(lastDispatchedTextColorRef.current, viewTextColors)) {
      lastDispatchedTextColorRef.current = viewTextColors
      dispatch(setGridTextColor({ gridName: props.gridName, colors: viewTextColors }))
    }
  }, [
    parentProps?.currentView?.view?.columnStyles,
    parentProps?.currentView?.view?.colorData,
    parentProps?.currentView?.view?.textColorData,
    props.gridName,
    isSyncEnabled,
    dispatch,
    areColorMapsEqual
  ])

  const previousColorRegionRef = useRef(parentProps?.region)
  useEffect(() => {
    if (previousColorRegionRef.current === parentProps?.region) return
    previousColorRegionRef.current = parentProps?.region
    setColumnStylesData({})
    setThematicColumns({})
    activeThematicColumnRef.current = null
    props.onThematicColorUpdate?.({})
  }, [parentProps?.region])

  const isUpdatingStyledDefsRef = useRef(false)
  const invokeColor = (params, stylesObj, colDef = {}) => {
    const api = params?.api || gridRef?.current?.api
    if (!api || api.isDestroyed?.()) return
    params = { ...params, api }
    // Use live definitions rather than the snapshot captured on first render.
    if (colDef?.length > 0 || columnDefObj.length > 0) {
      const liveDefs = api.getColumnDefs()
      if (Array.isArray(liveDefs) && liveDefs.length > 0) {
        colDef = liveDefs.map((def) => ({ ...def }))
      }
    }
    // stylesObj (columnStylesData) is the single source of truth for column styles.
    // Shape: { [columnId]: { backgroundColor, textColor } }
    const effectiveStyles = !stylesObj || Array.isArray(stylesObj) ? {} : stylesObj
    // Flat maps are derived for Redux (ColorPicker / SaveView2) and the cell renderers.
    const { colorData: effectiveColors, textColorData: effectiveTextColors } = splitColumnStyles(effectiveStyles)
    if (stableStyles) {
      stableStylesRef.current = effectiveStyles
      // Map KPI overlays consume the row-level custom color maps. Keep those maps in sync
      // without touching unrelated row properties or rewriting the column definitions.
      if (['mapGrid', 'alarmCarrier', 'queryGrid'].includes(props.gridName)) {
        api.forEachNode?.((node) => {
          if (!node.data) return
          const preserveOtherQueryColors = props.gridName === 'queryGrid'
          const nextColors = {
            ...(preserveOtherQueryColors && Object.keys(effectiveColors).length ? node.data.columnStylingCustom : {}),
            ...effectiveColors
          }
          const nextText = {
            ...(preserveOtherQueryColors && Object.keys(effectiveTextColors).length ? node.data.columnStylingCustomText : {}),
            ...effectiveTextColors
          }
          const thematic = activeThematicColumnRef.current
          if (thematic) {
            if (node.data.columnStylingCustom?.[thematic] != null) nextColors[thematic] = node.data.columnStylingCustom[thematic]
            if (node.data.columnStylingCustomText?.[thematic] != null) nextText[thematic] = node.data.columnStylingCustomText[thematic]
          }
          if (!_.isEqual(node.data.columnStylingCustom || {}, nextColors) || !_.isEqual(node.data.columnStylingCustomText || {}, nextText)) {
            node.setData({ ...node.data, columnStylingCustom: nextColors, columnStylingCustomText: nextText })
          }
        })
      }
      if (!areColorMapsEqual(columnColors?.[props.gridName], effectiveColors)) {
        dispatch(setGridColor({ gridName: props.gridName, colors: effectiveColors }))
      }
      if (!areColorMapsEqual(textColors?.[props.gridName], effectiveTextColors)) {
        dispatch(setGridTextColor({ gridName: props.gridName, colors: effectiveTextColors }))
      }
      api.refreshCells?.({ force: true })
      api.refreshHeader?.()
      return
    }
    const normalizeKey = (value) =>
      (value || '')
        .toString()
        .trim()
        .toLowerCase()
        .replace(/[_\-]+/g, ' ')
        .replace(/\s+/g, ' ')

    const normalizedColorMap = new Map(
      Object.entries(effectiveColors).map(([key, value]) => [normalizeKey(key), value])
    )
    const normalizedTextColorMap = new Map(
      Object.entries(effectiveTextColors).map(([key, value]) => [normalizeKey(key), value])
    )

    const getMappedValue = (column, source, normalizedSource) => {
      const colId = column?.colId
      const field = column?.field
      if (colId && Object.hasOwn(source, colId)) return source[colId]
      if (field && Object.hasOwn(source, field)) return source[field]
      const normalizedColId = normalizeKey(colId)
      if (normalizedSource.has(normalizedColId)) return normalizedSource.get(normalizedColId)
      const normalizedField = normalizeKey(field)
      if (normalizedSource.has(normalizedField)) return normalizedSource.get(normalizedField)
      return undefined
    }

    const updateStyledColumnDefs = (columnDefs) => {
      const columnState = params.api.getColumnState()
      const filterModel = params.api.getFilterModel()
      isUpdatingStyledDefsRef.current = true
      try {
        params.api.updateGridOptions({ columnDefs })
        params.api.applyColumnState({ state: columnState, applyOrder: true })
        params.api.setFilterModel(filterModel)
      } finally {
        isUpdatingStyledDefsRef.current = false
      }
    }

    if (colDef.length > 0) {
      colDef.map((item) => {
        const backgroundColor = getMappedValue(item, effectiveColors, normalizedColorMap)
        const textColor = getMappedValue(item, effectiveTextColors, normalizedTextColorMap)

        const nextCellStyle = { ...(item['cellStyle'] || {}) }
        const nextHeaderStyle = { ...(item['headerStyle'] || {}) }

        if (backgroundColor !== undefined || textColor !== undefined) {
          nextCellStyle.color = textColor
          nextCellStyle.backgroundColor = backgroundColor
          nextHeaderStyle.color = textColor
          nextHeaderStyle.backgroundColor = backgroundColor
        } else {
          delete nextCellStyle.color
          delete nextCellStyle.backgroundColor
          delete nextHeaderStyle.color
          delete nextHeaderStyle.backgroundColor
        }

        if (Object.keys(nextCellStyle).length > 0) {
          item['cellStyle'] = nextCellStyle
        } else {
          delete item['cellStyle']
        }

        if (Object.keys(nextHeaderStyle).length > 0) {
          item['headerStyle'] = nextHeaderStyle
        } else {
          delete item['headerStyle']
        }
      })

      const nextGridColors = { ...columnColors, [props.gridName]: { ...effectiveColors } }
      const nextGridTextColors = { ...textColors, [props.gridName]: { ...effectiveTextColors } }
      const previousGridColors = columnColors?.[props.gridName] || {}
      const previousGridTextColors = textColors?.[props.gridName] || {}
      if (
        !areColorMapsEqual(previousGridColors, effectiveColors) ||
        !areColorMapsEqual(previousGridTextColors, effectiveTextColors)
      ) {
        dispatch(setColumnColors(nextGridColors))
        dispatch(setTextColors(nextGridTextColors))
      }
      setColumnDefObj(colDef)
      updateStyledColumnDefs(colDef)
      params.api.redrawRows(params)
    } else if (columnDefObj.length > 0) {
      columnDefObj.map((item) => {
        const backgroundColor = getMappedValue(item, effectiveColors, normalizedColorMap)
        const textColor = getMappedValue(item, effectiveTextColors, normalizedTextColorMap)

        const nextCellStyle = { ...(item['cellStyle'] || {}) }
        const nextHeaderStyle = { ...(item['headerStyle'] || {}) }

        if (backgroundColor !== undefined || textColor !== undefined) {
          nextCellStyle.color = textColor
          nextCellStyle.backgroundColor = backgroundColor
          nextHeaderStyle.color = textColor
          nextHeaderStyle.backgroundColor = backgroundColor
        } else {
          delete nextCellStyle.color
          delete nextCellStyle.backgroundColor
          delete nextHeaderStyle.color
          delete nextHeaderStyle.backgroundColor
        }

        if (Object.keys(nextCellStyle).length > 0) {
          item['cellStyle'] = nextCellStyle
        } else {
          delete item['cellStyle']
        }

        if (Object.keys(nextHeaderStyle).length > 0) {
          item['headerStyle'] = nextHeaderStyle
        } else {
          delete item['headerStyle']
        }
      })
      const nextGridColors = { ...columnColors, [props.gridName]: { ...effectiveColors } }
      const nextGridTextColors = { ...textColors, [props.gridName]: { ...effectiveTextColors } }
      const previousGridColors = columnColors?.[props.gridName] || {}
      const previousGridTextColors = textColors?.[props.gridName] || {}
      if (
        !areColorMapsEqual(previousGridColors, effectiveColors) ||
        !areColorMapsEqual(previousGridTextColors, effectiveTextColors)
      ) {
        dispatch(setColumnColors(nextGridColors))
        dispatch(setTextColors(nextGridTextColors))
      }
      setColumnDefObj(columnDefObj)
      updateStyledColumnDefs(columnDefObj)
      params.api.redrawRows(params)
    } else {
      // Synced Home/Map grids must show exactly the current colors, so previously applied ones are dropped.
      const replaceExistingColors = props.gridName === 'alarmCarrier' || props.gridName === 'mapGrid'
      params?.api?.forEachNode((node) => {
        if (node.data) {
          const nextCustom = replaceExistingColors ? {} : { ...(node.data.columnStylingCustom || {}) }
          const nextCustomText = replaceExistingColors ? {} : { ...(node.data.columnStylingCustomText || {}) }

          if (Object.keys(effectiveColors).length > 0) {
            Object.assign(nextCustom, effectiveColors)
          } else {
            Object.keys(nextCustom).forEach((key) => delete nextCustom[key])
          }

          if (Object.keys(effectiveTextColors).length > 0) {
            Object.assign(nextCustomText, effectiveTextColors)
          } else {
            Object.keys(nextCustomText).forEach((key) => delete nextCustomText[key])
          }

          let newData = {
            ...node.data,
            columnStylingCustom: Object.keys(nextCustom).length > 0 ? nextCustom : {},
            columnStylingCustomText: Object.keys(nextCustomText).length > 0 ? nextCustomText : {}
          }

          if (!node.data.columnStylingText && node.data.columnStyling) {
            const textStyling = {}
            Object.keys(node.data.columnStyling).forEach((key) => {
              textStyling[key] = '#000000'
            })
            newData.columnStylingText = textStyling
          }
          node.setData(newData)
        }
      })
      const nextGridColors = { ...columnColors, [props.gridName]: { ...effectiveColors } }
      const nextGridTextColors = { ...textColors, [props.gridName]: { ...effectiveTextColors } }
      const previousGridColors = columnColors?.[props.gridName] || {}
      const previousGridTextColors = textColors?.[props.gridName] || {}
      if (
        !areColorMapsEqual(previousGridColors, effectiveColors) ||
        !areColorMapsEqual(previousGridTextColors, effectiveTextColors)
      ) {
        dispatch(setColumnColors(nextGridColors))
        dispatch(setTextColors(nextGridTextColors))
      }
    }
  }

  const fetchPrbVisualizationData = async (row, apiurl) => {
    if (!row?.enb_vendor) {
      setModalOpen(false)
      toast.error('eNB/gNB Vendor information is missing for the selected carrier')
      return
    }
    const requestBody = {
      prb_mktenb: row.Market_4G
        ? row.Market_4G?.toString().padStart(3, 0) + row.eNB?.toString().padStart(3, '0')
        : row.Market_5G.toString().padStart(3, 0) + row.gNB?.toString().padStart(4, '0'),
      prb_sector: row.Market_4G ? row.Sector_4G : row.Sector_5G,
      prb_carrier: row.Market_4G ? row.Carrier_4G : row.Carrier_5G,
      prb_du: row.Market_4G ? '0' : row.DU,
      network: row.Market_4G ? '4G' : '5G',
      vendor: row.enb_vendor
    }
    axios
      .post(ssl + hostName + apiurl, requestBody)
      .then((res) => {
        if (
          res?.data?.data?.freq?.length > 0 &&
          (res?.data?.data?.sectorCarrier?.length > 0 || res?.data?.data?.prb?.length > 0)
        ) {
          setPrbChartData(res?.data?.data)
          setModalOpen(true)
          setCarrierKey(row?.carrier_key)
        } else {
          setModalOpen(false)
          toast.error('No PRB Data available for the selected carrier in airwave')
          setPrbChartData({})
        }
      })
      .catch((err) => {
        setModalOpen(false)
        console.error('Error fetching PRB Visualization data:', err)
        toast.error('Error fetching PRB Visualization data')
      })
  }
  const fetchKpiTrendData = async (row, colId, apiurl) => {
    const { startTime, endTime } = getStartAndEndTime('7d', null)
    const requestBody = {
      username: getCookie('usernameHeader'),
      region: window.sessionStorage.getItem('region') + '_' + parentProps.network,
      timeZone: region_config[window.sessionStorage.getItem('region')]?.timeZone || 'US/Eastern',
      trendKpi: colId,
      startDate: startTime,
      endDate: endTime,
      trend_market: row.Market_4G ? row.Market_4G : row.Market_5G,
      trend_enb: row.Market_4G ? row.eNB : '0',
      trend_gnb: row.gNB ? row.gNB : '0',
      trend_sector: row.Market_4G ? row.Sector_4G : row.Sector_5G,
      trend_carrier: row.Market_4G ? row.Carrier_4G : row.Carrier_5G,
      trend_du: row.Market_4G ? '0' : row.DU
    }
    axios
      .post(ssl + hostName + apiurl, requestBody)
      .then((res) => {
        if (res?.data?.data?.length > 0) {
          setKpiTrendChartData(res?.data?.data)
        } else {
          setKpiTrendChartData([])
          setKpiTrendModalOpen(false)
          toast.error('No KPI Trend Data available for the selected KPI')
        }
      })
      .catch((err) => {
        setKpiTrendChartData([])
        setKpiTrendModalOpen(false)
        console.error('Error fetching KPI Trend data:', err)
        toast.error('Error fetching KPI Trend data')
      })
  }

  const saveUserNotesDataFunc = async (requestBody, apiUrl) => {
    const response = await saveUserNotesData(requestBody, apiUrl)
    if (response && response.responseCode === 200) {
      toast.success('Notes saved successfully')
      // call notes and atoll api and call AC grid api to see notes in notes and atoll and see notes column in ac grid
      notesEventEmitter.emit(notesEventsConstants.REFRESH_NOTES)
      if (requestBody[0]?.technology === '4G') {
        notesEventEmitter.emit(
          notesEventsConstants.CARRIER_KEY_NOTE_ADDED,
          `${requestBody[0].marketId}.${requestBody[0].enb}.${requestBody[0].sectorId}.${requestBody[0].carrierId}`
        )
      } else if (requestBody[0]?.technology === '5G') {
        notesEventEmitter.emit(
          notesEventsConstants.CARRIER_KEY_NOTE_ADDED,
          `${requestBody[0].marketId}.${requestBody[0].gnb}.${requestBody[0].du}.${requestBody[0].sectorId}.${requestBody[0].carrierId}`
        )
      }
    } else {
      toast.error(response?.message || 'Error saving notes')
    }
  }

  const processThematicNodes = useCallback(
    (gridApi, { clearColumn = null, applyColumn = null, updateRefs = true } = {}) => {
      if (!gridApi) return { clearedNodes: [], appliedNodes: [], allChangedNodes: [] }

      const clearedNodes = []
      const appliedNodes = []
      const allChangedNodes = []
      const columnsToRefresh = new Set()

      gridApi.forEachNode((node) => {
        if (!node.data) return

        let changed = false
        let updatedData = null

        // ── Clear previous thematic column ──
        if (clearColumn) {
          const hasCustom = clearColumn in (node.data.columnStylingCustom || {})
          const hasText = clearColumn in (node.data.columnStylingCustomText || {})
          if (hasCustom || hasText) {
            const newCustom = { ...(node.data.columnStylingCustom || {}) }
            const newCustomText = { ...(node.data.columnStylingCustomText || {}) }
            delete newCustom[clearColumn]
            delete newCustomText[clearColumn]
            updatedData = { ...node.data, columnStylingCustom: newCustom, columnStylingCustomText: newCustomText }
            changed = true
            clearedNodes.push(node)
            columnsToRefresh.add(clearColumn)
          }
        }

        // ── Apply new thematic column ──
        if (applyColumn) {
          const base = updatedData || node.data
          const raw = base[applyColumn]
          if (raw !== null && raw !== undefined && raw !== '' && raw !== 'NA') {
            const normalized = typeof raw === 'string' ? raw.trim() : String(raw)
            const { bg, text } = getHashColor(normalized)

            updatedData = {
              ...(updatedData || node.data),
              columnStylingCustom: { ...(base.columnStylingCustom || {}), [applyColumn]: bg },
              columnStylingCustomText: { ...(base.columnStylingCustomText || {}), [applyColumn]: text }
            }

            appliedNodes.push(node)
            columnsToRefresh.add(applyColumn)
            changed = true
          }
        }

        // Immutable update — triggers AG Grid change detection
        if (updatedData) {
          node.setData(updatedData)
        }

        if (changed) {
          allChangedNodes.push(node)
        }
      })

      // ── Update tracking refs ──
      if (updateRefs) {
        if (clearColumn) {
          delete thematicMapRef.current[clearColumn]
        }
        if (applyColumn) {
          activeThematicColumnRef.current = applyColumn
          thematicMapRef.current = { [applyColumn]: true }
        } else if (clearColumn && !applyColumn) {
          // Only clearing, no new column — reset active ref
          if (activeThematicColumnRef.current === clearColumn) {
            activeThematicColumnRef.current = null
          }
        }
      }

      // ── Single batch refresh for ALL changed nodes and columns ──
      if (allChangedNodes.length > 0) {
        gridApi.refreshCells({
          rowNodes: allChangedNodes,
          // columns: Array.from(columnsToRefresh),
          force: true
        })
      }

      return { clearedNodes, appliedNodes, allChangedNodes }
    },
    []
  )

  const applyThematicColor = useCallback(
    (columnId, gridApi, prevColumnId = null) => {
      const shouldClearPrev = prevColumnId && prevColumnId !== columnId
      processThematicNodes(gridApi, {
        clearColumn: shouldClearPrev ? prevColumnId : null,
        applyColumn: columnId,
        updateRefs: true
      })
    },
    [processThematicNodes]
  )

  const removeThematicFromColumn = useCallback(
    (columnId, gridApi) => {
      if (!gridApi || !columnId) return

      processThematicNodes(gridApi, {
        clearColumn: columnId,
        applyColumn: null,
        updateRefs: true
      })

      // Remove from thematicColumns state
      setThematicColumns((prev) => {
        const updated = { ...prev }
        delete updated[columnId]
        return updated
      })
    },
    [processThematicNodes]
  )

  const handleApplyThematic = useCallback(
    (columnId) => {
      const gridApi = params?.api || gridRef?.current?.api
      if (!gridApi) return

      // Single function handles both clearing previous and applying new
      applyThematicColor(columnId, gridApi, activeThematicColumnRef.current)

      // Update state — only one column at a time
      const updatedThematicColumns = { [columnId]: { thematic: true } }
      setThematicColumns(updatedThematicColumns)

      // Notify parent (QueryScreenLayout) for map sync
      if (props.onThematicColorUpdate) {
        props.onThematicColorUpdate(updatedThematicColumns)
      }

      // Save to view
      const componentName = parentProps?.viewComponentName ?? props.viewComponentName
      const columnColor = { columnId: columnId, thematic: true }
      if (props?.updateView) {
        props?.updateView(componentName, { columnColor: columnColor })
      } else if (parentProps?.updateView) {
        parentProps?.updateView(componentName, { columnColor: columnColor })
      }
    },
    [params, applyThematicColor, props, parentProps]
  )

  const handleRemoveThematic = useCallback(
    (columnId) => {
      const gridApi = params?.api || gridRef?.current?.api
      if (!gridApi) return

      removeThematicFromColumn(columnId, gridApi)

      // Notify parent — empty means no thematic
      if (props.onThematicColorUpdate) {
        props.onThematicColorUpdate({})
      }

      // Save to view — clear thematic
      const componentName = parentProps?.viewComponentName ?? props.viewComponentName
      const columnColor = { columnId: columnId, thematic: false }
      if (props?.updateView) {
        props?.updateView(componentName, { columnColor: columnColor })
      } else if (parentProps?.updateView) {
        parentProps?.updateView(componentName, { columnColor: columnColor })
      }
    },
    [params, removeThematicFromColumn, props, parentProps]
  )

  const handleColorApply = useCallback(
    (columnId, colorProps, applyThematic) => {
      // ColorPicker sends { backgroundColor, textColor }; a plain string is treated as a background color.
      const isPayloadObject = colorProps && typeof colorProps === 'object' && !Array.isArray(colorProps)
      const backgroundColor = (isPayloadObject ? colorProps.backgroundColor : colorProps) ?? null
      const textColor = (isPayloadObject ? colorProps.textColor : null) ?? null
      if (applyThematic && screenFlag === gotoConstants.QUERY) {
        handleApplyThematic(columnId)
        return
      }

      const gridApi = params?.api || gridRef?.current?.api

      // If switching from thematic to flat color, clear thematic via the single-pass processor
      const wasThematic = thematicColumns[columnId]
      if (wasThematic && gridApi) {
        processThematicNodes(gridApi, {
          clearColumn: columnId,
          applyColumn: null,
          updateRefs: true
        })

        setThematicColumns((prev) => {
          const updated = { ...prev }
          delete updated[columnId]
          return updated
        })

        if (props.onThematicColorUpdate) {
          props.onThematicColorUpdate({})
        }
        const componentName = parentProps?.viewComponentName ?? props.viewComponentName
        if (props?.updateView) {
          props?.updateView(componentName, { columnColor: { columnId, thematic: false } })
        } else if (parentProps?.updateView) {
          parentProps?.updateView(componentName, { columnColor: { columnId, thematic: false } })
        }
      }

      const currentStyle = (Array.isArray(columnStylesData) ? {} : columnStylesData)[columnId] || {}
      const updatedStyle = {
        ...currentStyle,
        ...(backgroundColor != null ? { backgroundColor } : {}),
        ...(textColor != null ? { textColor } : {})
      }
      const mergedStyles = { ...(Array.isArray(columnStylesData) ? {} : columnStylesData), [columnId]: updatedStyle }
      setColumnStylesData(mergedStyles)
      invokeColor(params, mergedStyles)

      // Save the full styles map to view.columnStyles — single updateView call
      const updatedColumnStyles = {
        ...(parentProps?.currentView?.view?.columnStyles || {}),
        [props.gridName]: mergedStyles
      }
      const updateViewFn = props?.updateView || parentProps?.updateView
      if (updateViewFn) {
        updateViewFn('columnStyles', updatedColumnStyles, true)
      }
      notifyTableStateChange(gridApi || props?.api, splitColumnStyles(mergedStyles))
    },
    [params, thematicColumns, processThematicNodes, handleApplyThematic, columnStylesData, props, parentProps]
  )

  if (typeof window !== 'undefined' && window.Cypress) {
    window.__agGridSetColumnColors ??= {}
    window.__agGridSetColumnColors[props.gridName] = (columnId, color) => handleColorApply(columnId, color, false)
  }

  const handleColorApplyForText = (columnId, color) => {
    const currentStyles = Array.isArray(columnStylesData) ? {} : columnStylesData
    const mergedStyles = { ...currentStyles, [columnId]: { ...(currentStyles[columnId] || {}), textColor: color } }
    setColumnStylesData(mergedStyles)
    invokeColor(params, mergedStyles)
    // Save the full styles map to view.columnStyles so it persists across saves/loads
    const updatedColumnStyles = {
      ...(parentProps?.currentView?.view?.columnStyles || {}),
      [props.gridName]: mergedStyles
    }
    const updateViewFn = props?.updateView || parentProps?.updateView
    if (updateViewFn) {
      updateViewFn('columnStyles', updatedColumnStyles, true)
    }
    notifyTableStateChange(params?.api || gridRef?.current?.api || props?.api, splitColumnStyles(mergedStyles))
  }

  const saveNotes = (message, expiryDate) => {
    notesReqObject &&
      Object.keys(notesReqObject).length > 0 &&
      saveUserNotesDataFunc(
        [{ ...notesReqObject[0], message, expiryDate }],
        API_Config_Common.userNotesUrl + parentProps.network
      )
  }

  const getContextMenuItems = (params) => {
    const result = params.defaultItems ? params.defaultItems.splice(0) : []
    let contextMenuItems = []
    const contextSubMenuItems = []
    const contextSubMenuItems1 = []
    const href_Name = window.location.href.toLocaleLowerCase()
    const enabledTabs = getDataRoleRoutes()
    //check if its anpd and form contextmenu
    if (href_Name.match('anpd') !== null) {
      const getScreenName = window.location.pathname.split('/')[1].toLocaleLowerCase()
      //if (getANPDScreens.includes(getScreenName)) {
      getANPDScreens.forEach((menuItems) => {
        if (menuItems.split(';')[0].toLocaleLowerCase() !== getScreenName) {
          contextSubMenuItems.push(getMenuItems(menuItems, params, 'gotoStoreANPD'))
        }
        if (menuItems.split(';')[0] === 'anpdKillerUe') {
          contextSubMenuItems1.push(getMenuItemsForUE(gotoConstants.ANPDQUERY, params, 'gotoStoreANPD'))
        }
      })
      //}
    } else {
      if (
        [gotoConstants.HOME, gotoConstants.MAP].includes(screenFlag) &&
        !(parentProps?.screenname === 'home' || parentProps?.screenname === 'map') &&
        !window.location.href.toLocaleLowerCase().match('anpd')
      ) {
        const airwavesubmenuList = [
          {
            name: 'Airwave',
            disabled:
              (params?.node?.data?.Market_4G?.toString()?.length || params?.node?.data?.Market_5G?.toString()?.length) >
              3
                ? true
                : false,
            action: () => {
              let defaultCat
              const network = params?.node?.data?.Market_4G ? '4G' : '5G'
              const airwaveUrl = hostName.includes('staging')
                ? `https://airwave-uat.nss.vzwnet.com/app`
                : hostName.includes('dev')
                  ? `https://airwave-dev.nss.vzwnet.com/app`
                  : `https://airwave-prod.nss.vzwnet.com/app`
              const region = window.sessionStorage.getItem('region')
              const markettypeValue = region?.includes('MNI') ? 'ALPT' : 'ELPT'
              function getGotoValues(params, networkType) {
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
                  cell_type,
                  cell_name
                } = params.node.data
                const cellName = cell_name?.replace(/ /g, '_')
                const cellType = cell_type?.replace(/ /g, '_')

                const getFormattedValues = (market, base, padLength) => {
                  const marketValue = market?.toString().padStart(3, '0')
                  const baseValue = base?.toString().padStart(padLength, '0')
                  const siteValue = `${marketValue}${baseValue}_${cellName}`
                  const enbValue = `${marketValue}${baseValue}`
                  return { marketValue, baseValue, siteValue, enbValue }
                }
                let url
                if (networkType === '4G') {
                  defaultCat = 68
                  const { siteValue, enbValue } = getFormattedValues(Market_4G, eNB, 3)
                  url = `${airwaveUrl}/kpi?enb=${enbValue}&sec=${Sector_4G}&car=${Carrier_4G}&site=${siteValue}&cat=${defaultCat}&market_type=${markettypeValue}&site_type=${cellType}`
                } else {
                  const ECDSdefaultValue = 106
                  const MNIdefaultValue = 624
                  const defaultCat = region?.includes('MNI') ? ECDSdefaultValue : MNIdefaultValue
                  const { siteValue, enbValue } = getFormattedValues(Market_5G, gNB, 4)
                  url = `${airwaveUrl}/kpi?enb=${enbValue}&sec=${Sector_5G}&car=${Carrier_5G}&site=${siteValue}&cat=${defaultCat}&market_type=${markettypeValue}&site_type=${cellType}&du=${DU}&du_friendly_name=${cellName}`
                }
                window.open(url, '_blank')
              }
              if (network === '4G') {
                getGotoValues(params, '4G')
              } else {
                getGotoValues(params, '5G')
              }
            }
          }
        ]
        contextSubMenuItems.push(...airwavesubmenuList)
      }
      if (
        [
          gotoConstants.STATISTICS,
          gotoConstants.KILLERUE,
          gotoConstants.MAP,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.QUERY //
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.HOME)
      ) {
        /*Goto for Home Screen*/
        contextSubMenuItems.push(getMenuItems(gotoConstants.HOME, params, gotoConstants.HOMESECTORDETAILS))
      }
      if (
        [
          gotoConstants.STATISTICS,
          gotoConstants.KILLERUE,
          gotoConstants.HOME,
          gotoConstants.MAP,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.NOTESGRID,
          gotoConstants.FWAAnchorReport
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.QUERY)
      ) {
        /*Goto for Query Screen*/
        const disabled =
          (params?.node?.data?.Market_4G?.toString()?.length || params?.node?.data?.DU?.toString()?.length) > 0
            ? false
            : true
        params.disabled = disabled
        if (!disabled) {
          contextSubMenuItems.push(getMenuItems(gotoConstants.QUERY, params, gotoConstants.QUERYSECTORDETAILS))
        } else if (screenFlag === gotoConstants.FWAAnchorReport) {
          contextSubMenuItems.push(getMenuItems(gotoConstants.QUERY, params, gotoConstants.QUERYSECTORDETAILS))
        }
      }
      if ([gotoConstants.KILLERUE].includes(screenFlag) && enabledTabs?.includes(EnabledTabsConstants.QUERY)) {
        /*Goto for Query Screen from KILLERUE */
        contextSubMenuItems1.push(getMenuItemsForUE(gotoConstants.QUERY, params, gotoConstants.QUERYSECTORDETAILS))
      }
      if (
        [
          gotoConstants.KILLERUE,
          gotoConstants.HOME,
          gotoConstants.MAP,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.QUERY,
          gotoConstants.NOTESGRID,
          gotoConstants.MISSEDCELLSITES,
          'query'
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.STATS)
      ) {
        /*Goto for Statistics Screen*/
        contextSubMenuItems.push(
          getMenuItems(gotoConstants.STATISTICS, params, gotoConstants.STATSECTORDETAILS, gotoConstants.STATKPIDETAILS)
        )
      }
      if (
        [
          gotoConstants.STATISTICS,
          gotoConstants.HOME,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.KILLERUE,
          gotoConstants.QUERY,
          gotoConstants.NOTESGRID
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.MAP)
      ) {
        /*Goto for Map Screen*/
        if (screenFlag === 'notesAtollGrid' && window.location.href.match('/Map')) {
          contextSubMenuItems.push(getMenuItems(gotoConstants.HOME, params, gotoConstants.HOMESECTORDETAILS))
        } else {
          contextSubMenuItems.push(getMenuItems(gotoConstants.MAP, params, gotoConstants.MAPSECTORDETAILS))
        }
      }

      if (
        [
          gotoConstants.STATISTICS,
          gotoConstants.HOME,
          gotoConstants.MAP,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.QUERY,
          gotoConstants.NOTESGRID
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.KILLERUE)
      ) {
        /*Goto for KillerUE Screen*/
        contextSubMenuItems.push(getMenuItems(gotoConstants.KILLERUE, params, gotoConstants.KILLERUESECTORDETAILS))
      }

      if (
        [
          gotoConstants.STATISTICS,
          gotoConstants.HOME,
          gotoConstants.MAP,
          gotoConstants.KILLERUE,
          gotoConstants.QUERY,
          gotoConstants.NOTESGRID
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.DISTANCEHISTOGRAM)
      ) {
        /*Goto for DistanceHistogram Screen*/
        contextSubMenuItems.push(
          getMenuItems(gotoConstants.DISTANCEHISTOGRAM, params, gotoConstants.DISTANCEHISTOGRAMSECTORDETAILS)
        )
      }
      if (
        [
          gotoConstants.STATISTICS,
          gotoConstants.HOME,
          gotoConstants.MAP,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.QUERY,
          gotoConstants.KILLERUE,
          gotoConstants.NOTESGRID
        ].includes(screenFlag) &&
        enabledTabs?.includes(EnabledTabsConstants.GENERICGRAPHING)
      ) {
        /*Goto for GenericGraphing Screen*/
        contextSubMenuItems.push(
          getMenuItems(gotoConstants.GENERICGRAPHING, params, gotoConstants.GENERICGRAPHINGSECTORDETAILS)
        )
      }
    }

    // Check if we're on Statistics Beta screen - hide "Go to this Carrier in" menu
    const isStatisticsBeta = window?.location?.pathname?.toLowerCase() === '/statisticsbeta'
    if (!isStatisticsBeta) {
      contextMenuItems = [{ name: 'Go to this Carrier in', id: screenFlag, subMenu: contextSubMenuItems }]
    }
    if (props?.isGoToUeEnable === true && contextSubMenuItems1?.length > 0) {
      contextMenuItems.push({ name: 'Go to this UE in', id: screenFlag, subMenu: contextSubMenuItems1 })
    }
    if (screenFlag === gotoConstants.KILLERUE) {
      /*Run FWA Query Test - top level item, only for FWA devices (is_fwa === 1)*/
      const ueRow = params?.node?.data || {}
      const mdnValue = ueRow?.Subscriber_MSISDN || ueRow?.['IMSI/UE ID'] || ueRow?.IMSI
      const hasMdnValue = mdnValue !== undefined && mdnValue !== null && mdnValue !== '' && mdnValue !== 'NA'
      if (ueRow?.is_fwa === 1 && hasMdnValue) {
        contextMenuItems.push({
          name: 'Run FWA Query Test',
          id: 'run_fwa_query_test',
          icon: '<img src="' + ReportIcon + '" style="height: 15px;margin-left: 0px;margin-top: 2px;width: 17px;"/>',
          action: () => {
            if (typeof parentProps?.runFwaQueryTest === 'function') {
              parentProps.runFwaQueryTest({
                identifierKey: 'Subscriber_MSISDN',
                identifierValue: mdnValue,
                rowData: ueRow
              })
            }
          }
        })
      }
    }
    if (screenFlag === gotoConstants.FWAAnchorReport) {
      contextMenuItems = [{ name: 'Go to this Fields in', id: screenFlag, subMenu: contextSubMenuItems }]
    }
    if (
      params.node.data.Type === 'Total' ||
      params.node.data.Type === 'Average' ||
      params.node.data.Type === 'Median' ||
      params.node.data.Type === 'Unique Count'
    ) {
      return []
    }
    if (result.length >= 0) {
      const menuList = []
      //Screen/component specific menu list items should be passed by getMenuList function from parent component
      if (props?.getMenuList || parentProps?.getMenuList) {
        let menuListItems = undefined
        if (props?.getMenuList && typeof props?.getMenuList === 'function') {
          menuListItems = props?.getMenuList(params)
        } else if (parentProps?.getMenuList && typeof parentProps?.getMenuList === 'function') {
          menuListItems = parentProps?.getMenuList(params)
        }
        const items = menuListItems
        if (Array.isArray(items) && items.length > 0) {
          menuList.push(...items)
        }
      }

      if (screenFlag === gotoConstants.QUERY) {
        params.api.updateGridOptions('cellSelection', true)
        const cellRanges = params?.api?.getCellRanges()
        const valueMap = {
          Subscriber_MSISDN: [],
          IMEI: [],
          IMSI: []
        }
        const rowMap = new Map() // rowIndex -> full row object
        let disabled = true
        let deviceKey = ''
        let deviceValue = ''

        // Get all visible columns to include full row data
        const allColumns = params.api.getAllGridColumns()
        const allColIds = allColumns.map((col) => col.getColId())

        cellRanges?.forEach((range) => {
          for (let rowIndex = range.startRow.rowIndex; rowIndex <= range.endRow.rowIndex; rowIndex++) {
            const rowNode = params.api.getDisplayedRowAtIndex(rowIndex)
            const rowObj = {}

            allColIds.forEach((colId) => {
              const cellValue = params.api.getCellValue({ rowNode, colKey: colId })
              rowObj[colId] = cellValue

              // Only track identifier columns for device check
              if (valueMap.hasOwnProperty(colId)) {
                valueMap[colId].push(cellValue)
              }
            })

            rowMap.set(rowIndex, rowObj)
          }
        })

        const allEqual = (arr) => arr.length > 0 && arr.every((val) => val === arr[0])

        for (const [key, values] of Object.entries(valueMap)) {
          if (allEqual(values)) {
            disabled = false
            deviceKey = key
            deviceValue = values[0]
            break // Just need one matching ID
          }
        }

        if (!disabled) {
          const selectionArray = Array.from(rowMap.values())
          menuList.push({
            name: `Plot ${params?.column?.colId} for Device on Map`,
            id: 'device_Location',
            action: () => {
              parentProps?.plotDeviceOnMap(params?.column?.colId, deviceKey, deviceValue, selectionArray)
            }
          })
        }
      }

      if (
        screenFlag === gotoConstants.MAP ||
        screenFlag === gotoConstants.QUERY ||
        screenFlag === gotoConstants.ANPDQUERY ||
        screenFlag === gotoConstants.EVENTGRID
      ) {
        menuList.push(
          params.node.data.cell_name !== undefined ||
            params.node.data.enb_cell_name ||
            params.node.data.gnb_cell_name ||
            screenFlag === gotoConstants.QUERY
            ? {
                name: 'Center to this Sector-Carrier in Map',
                action: () => {
                  const network =
                    screenFlag !== gotoConstants.QUERY
                      ? parentProps?.network || parentProps?.currentView?.technology || '4G'
                      : (parentProps?.currentView?.view?.network ?? parentProps?.currentView?.technology ?? undefined)
                  let reqobj = {}
                  if (
                    network === '4G' &&
                    (params.node.data.eNB !== undefined || params.node.data.eNB !== '' || !params.node.data.eNB > 0)
                  ) {
                    const { Market_4G, eNB, Sector_4G, Carrier_4G, latitude, longitude } = params.node.data
                    let lat, long
                    if (screenFlag === gotoConstants.QUERY) {
                      lat = params.node.data['Lat 4g Source']
                      long = params.node.data['Long 4g Source']
                    } else if (screenFlag === gotoConstants.DISTANCEHISTOGRAM) {
                      if (network === '4G') {
                        lat = params.node.data['eNB_latitude']
                        long = params.node.data['eNB_longitude']
                      } else if (netowrk === '5G') {
                        lat = params.node.data['gNB_latitude']
                        long = params.node.data['gNB_longitude']
                      }
                    } else {
                      lat = latitude
                      long = longitude
                    }
                    reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G, latitude: lat, longitude: long, zoom: 18 }
                  } else if (network === '5G' || params.node.data.gNB > 0) {
                    const { Market_5G, gNB, DU, Sector_5G, Carrier_5G, latitude, longitude } = params.node.data
                    let lat, long
                    if (screenFlag === gotoConstants.QUERY) {
                      lat = params.node.data['Lat 5G Target']
                      long = params.node.data['Long 5G Target']
                    } else {
                      lat = latitude
                      long = longitude
                    }
                    reqobj = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, latitude: lat, longitude: long }
                  } else if (screenFlag === gotoConstants.QUERY) {
                    if (
                      params.node.data.Market_5G &&
                      params.node.data.Market_5G !== undefined &&
                      params.node.data.Market_5G !== '' &&
                      params.node.data.gNB &&
                      params.node.data.gNB !== undefined &&
                      params.node.data.gNB !== '' &&
                      params.node.data.Sector_5G &&
                      params.node.data.Sector_5G !== undefined &&
                      params.node.data.Sector_5G !== '' &&
                      params.node.data.Carrier_5G &&
                      params.node.data.Carrier_5G !== undefined &&
                      params.node.data.Sector_5G !== '' &&
                      params.node.data.DU &&
                      params.node.data.DU !== undefined &&
                      params.node.data.DU !== ''
                    ) {
                      reqobj = {
                        Market_5G: params.node.data.Market_5G,
                        gNB: params.node.data.gNB,
                        DU: params.node.data.DU,
                        Sector_5G: params.node.data.Sector_5G,
                        Carrier_5G: params.node.data.Carrier_5G
                      }
                    } else {
                      reqobj = {
                        Market_4G: params.node.data.Market_4G,
                        eNB: params.node.data.eNB,
                        Sector_4G: params.node.data.Sector_4G,
                        Carrier_4G: params.node.data.Carrier_4G
                      }
                    }
                  }
                  parentProps?.goToGridToMap(reqobj, 12)
                }
              }
            : {
                name: 'Center to this Sector-Carrier in Map',
                disabled: true,
                tooltip: 'Plotted only when having all coordinates'
              }
        )
        if (
          params.node.data?.['Distance between Source 4G & Target 5G (miles)'] !== 0 &&
          params.node.data?.['Distance between Source 4G & Target 5G (miles)']
        ) {
          menuList.push({
            name: 'Click to Plot Spider Lines',
            tooltip: 'draw a line between 4g and 5g nodes',
            action: () => {
              const startPoint = [params.node.data['Lat 4g Source'], params.node.data['Long 4g Source']]
              const endPoint = [params.node.data['Lat 5G Target'], params.node.data['Long 5G Target']]
              parentProps?.plotPointsAndDrawLine(startPoint, endPoint)
            }
          })
        }

        // Add new menu option for getting all KPI to AI assistant
        if (screenFlag === gotoConstants.EVENTGRID) {
          menuList.push({
            name: 'Send all KPIs to AI Assistant',
            action: async () => {
              try {
                const uniqueID = parentProps?.selectedRecordEvents?.UniqueID
                const pattern = /\s[A-Z]{2,3}$/
                const endDate = parentProps?.selectedRecordEvents?.EndTime.replace(pattern, '')
                const region = window.sessionStorage.getItem('region')
                const username = getCookie('usernameHeader')
                const timeZone = region_config[region]?.timeZone || 'US/Eastern'
                const payload = {
                  failureRecs: false,
                  region: region || '',
                  timezone: timeZone,
                  endDate: endDate || '',
                  uniqueID: uniqueID || '',
                  username: username || ''
                }
                if (parentProps?.myRowClickedHandler) {
                  const handlerParams =
                    params && params.node && !params.data
                      ? { ...params, data: params.node.data }
                      : { data: rowData, node: { setSelected: () => {} } }
                  try {
                    parentProps.myRowClickedHandler(handlerParams)
                  } catch (e) {
                    // swallow handler errors to avoid blocking the KPI fetch
                    console.warn('myRowClickedHandler failed in AIassistant action', e)
                  }
                }

                const response = await getAllKpiDetails(
                  payload,
                  API_Config[props.parentProps.vendor].getAllKpi_Aiassistant
                )
                const responseData = response.data //
                if (responseData) {
                  parentProps?.setAI_RawRecordData(responseData[0] || {})
                  toast.success('All KPIs added to AI assistant successfully')
                }
                if (parentProps?.model) {
                  const model = parentProps.model
                  const node = typeof model.getNodeById === 'function' ? model.getNodeById('RttAssistant') : null
                  !node?._visible && parentProps.model.doAction(Actions.selectTab('RttAssistant'))
                }
                // parentProps?.handleModalShow('RTTAssistant')
              } catch (error) {
                console.error('Error fetching AI data:', error)
                toast.warning('Failed to add KPIs to AI assistant')
              }
            }
          })
        }
        if (params.node.data?.EstimatedLat && params.node.data?.EstimatedLong) {
          menuList.push({
            name: 'Center to this Call Location in Map',
            action: () => {
              let reqobj = {}
              if (
                (params.node.data.Market_4G &&
                  params.node.data.Market_4G !== undefined &&
                  params.node.data.Market_4G !== '') ||
                (params.node.data.Market_5G &&
                  params.node.data.Market_5G !== undefined &&
                  params.node.data.Market_5G !== '')
              ) {
                const {
                  Market_4G,
                  eNB,
                  Sector_4G,
                  Carrier_4G,
                  Market_5G,
                  gNB,
                  Sector_5G,
                  Carrier_5G,
                  latitude,
                  longitude,
                  EstimatedLat,
                  EstimatedLong
                } = params.node.data
                reqobj = {
                  Market_4G,
                  eNB,
                  Sector_4G,
                  Carrier_4G,
                  Market_5G,
                  gNB,
                  Sector_5G,
                  Carrier_5G,
                  latitude,
                  longitude,
                  EstimatedLat,
                  EstimatedLong
                }
              }
              parentProps?.goToGridToMap(reqobj)
              params.node.setSelected(true)
            }
          })
        }
      }
      if (
        [
          gotoConstants.KILLERUE,
          gotoConstants.STATISTICS,
          gotoConstants.DISTANCEHISTOGRAM,
          gotoConstants.HOME,
          gotoConstants.QUERY,
          gotoConstants.MAP,
          gotoConstants.ANPDQUERY,
          gotoConstants.ANPDDISTANCEHISTOGRAM,
          gotoConstants.FWAAnchorReport,
          gotoConstants.MISSEDCELLSITES
          // gotoConstants.NOTESGRID
        ].includes(screenFlag)
      ) {
        /*Goto Options Menu*/
        // console.log('go to options ', ...contextMenuItems)
        menuList.push(...contextMenuItems)
      }
      if (
        !window.location.href.match('/anpdStatistics') &&
        gotoConstants.STATISTICS === screenFlag &&
        props.groupENBsBy !== '*.*.*.*.*'
      ) {
        menuList.push({
          name: 'Site Info',
          action: () => {
            parentProps?.setStatRecordData(params.node.data)
            parentProps?.setShowAtoll(true)
            getAtollDataStatScreen(params.node.data)
          }
        })
      }

      if (gotoConstants.DISTANCEHISTOGRAM === screenFlag && props.groupENBsBy !== '*.*.*.*.*') {
        menuList.push({
          name: 'Site Info',
          action: () => {
            parentProps?.setDistHistoRecordData(params.node.data)
            parentProps?.setShowAtoll(true)
            getAtollDataStatScreen(params.node.data)
          }
        })
      }
      if (gotoConstants.QUERY === screenFlag) {
        menuList.push({
          name: 'Plot Throughput Chart',
          disabled:
            params?.node?.data?.IMSI !== null && params?.node?.data?.IMSI !== '' && params?.node?.data?.IMSI?.length > 0
              ? false
              : true,
          tooltip: 'Plot throughput chart for the IMSI in the selected record',
          action: () => {
            parentProps.setThroughputIMSI(params.node.data.IMSI)
          }
        })
      }
      if (props?.isStatScreenView || props?.isDistHistoView) {
        menuList.push({
          name: props?.isDistHistoView ? 'Copy URL' : 'Copy URL',
          action: async () => {
            const reqBody = {
              viewName: params.node.data.viewname,
              screenName: props.screenName
            }
            const detail = await fetchUserView(reqBody, API_Config[props.vendor].getViewDataUrl2)
            const thresholdValue = detail.data.view?.maxRecords ? detail.data.view?.maxRecords : 5000
            const timeFrame = detail.data.view?.setSelectedTimeFrame ? detail.data.view?.setSelectedTimeFrame : 'today'
            const { startTime, endTime } = getStartAndEndTimeForMasterStatURL(
              timeFrame,
              detail.data.view?.setTimeInterval
            )

            const url = props?.isDistHistoView
              ? `https://${window.location.hostname}/rtt2-ws/master-distance-histogram/HistogramScreen?dates=${`${startTime}::${endTime}`}&thresholdvalue=${thresholdValue}&username=${params.node.data.username}&viewname=${params.node.data.viewname}`
              : `https://${window.location.hostname}/rtt2-ws/master-stat/StatScreen?ThresholdValue=${thresholdValue}&dates=${`${startTime}::${endTime}`}&username=${params.node.data.username}&viewname=${params.node.data.viewname}`
            navigator.clipboard.writeText(url).then(
              function () {
                toast.success(`URL copied successfully for ${params.node.data.viewname}`)
              },
              function (err) {
                toast.warning(`URL not copied`)
              }
            )
          }
        })
        menuList.push({
          name: props?.isDistHistoView ? 'Copy CURL' : 'Copy CURL',
          action: async () => {
            const reqBody = {
              viewName: params.node.data.viewname,
              screenName: props.screenName
            }
            const detail = await fetchUserView(reqBody, API_Config[props.vendor].getViewDataUrl2)
            const thresholdValue = detail.data.view?.maxRecords ? detail.data.view?.maxRecords : 5000
            const timeFrame = detail.data.view?.setSelectedTimeFrame ? detail.data.view?.setSelectedTimeFrame : 'today'
            const { startTime, endTime } = getStartAndEndTimeForMasterStatURL(
              timeFrame,
              detail.data.view?.setTimeInterval
            )

            const url = props?.isDistHistoView
              ? `curl -X POST "https://${window.location.hostname}/rtt2-ws/master-distance-histogram/HistogramScreen?dates=${`${startTime}::${endTime}`}&thresholdvalue=${thresholdValue}&username=${params.node.data.username}&viewname=${params.node.data.viewname}" ` +
                `-H "accept: */*" -H "Accept: text/csv" -H "Content-Type: application/json" -d "{  \\"binSize\\": ${detail.data.view?.binSize}, \\"cdfMark\\": ${detail.data.view?.CDFMarker} , \\"maxDistance\\": ${detail.data.view?.maxDistance}}" `
              : ` curl -X GET "https://${window.location.hostname}/rtt2-ws/master-stat/StatScreen?ThresholdValue=${thresholdValue}&dates=${`${startTime}::${endTime}`}&username=${params.node.data.username}&viewname=${params.node.data.viewname}" ` +
                `-H "accept: */*" -H "Content-Type: application/json"`
            navigator.clipboard.writeText(url).then(
              function () {
                toast.success(`CURL copied successfully for ${params.node.data.viewname}`)
              },
              function (err) {
                toast.warning(`CURL not copied`)
              }
            )
          }
        })
      }

      if (gotoConstants.QUERY === screenFlag) {
        const region = window.sessionStorage.getItem('region') || ''
        const subMenuList = [
          {
            name: 'Commonality Matrix',
            action: () => {
              parentProps?.handleModalShow('CM')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          }
        ]
        const handOverMatrixList = [
          {
            name: '4G to 4G eNB HandOver Matrix',
            action: () => {
              parentProps?.handleModalShow('HM')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          }
        ]
        const anchorMatrixList = [
          {
            name: '4G to 5G Anchor Matrix',
            action: () => {
              parentProps?.handleModalShow('AM')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          }
        ]

        const DHsubmenuList = [
          {
            name: 'First Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('FDH')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          },
          {
            name: 'Last Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('LDH')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          },
          {
            name: 'First PUSCH Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('FPDH')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          },
          {
            name: '5G First Distance Mile Histogram',
            action: () => {
              parentProps?.handleModalShow('FDMH')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          },
          {
            name: '5G Last Distance Mile Histogram',
            action: () => {
              parentProps?.handleModalShow('LDMH')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          }
        ]
        const ecdsDHsubmenuList = [
          {
            name: 'First Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('FDH')
              dispatch(setOpenSummary(true))
            }
          },
          {
            name: 'Last Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('LDH')
              dispatch(setOpenSummary(true))
            }
          },
          {
            name: '5G Distance(Miles)',
            action: () => {
              parentProps?.handleModalShow('5GDM')
              dispatch(setOpenSummary(true))
            }
          },
          {
            name: 'IMSI Rollup',
            disabled: !params?.node?.data?.IMSI,
            tooltip: !params?.node?.data?.IMSI ? 'IMSI value is required for IMSI Rollup' : '',
            action: () => {
              parentProps?.handleModalShow('IMSI_ROLLUP')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          }
        ]
        const dmcDHsubmenuList = [
          {
            name: 'First Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('FDH')
              dispatch(setOpenSummary(true))
            }
          },
          {
            name: 'Last Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('LDH')
              dispatch(setOpenSummary(true))
            }
          },
          {
            name: 'IMSI Rollup',
            disabled: !params?.node?.data?.IMSI,
            tooltip: !params?.node?.data?.IMSI ? 'IMSI value is required for IMSI Rollup' : '',
            action: () => {
              parentProps?.handleModalShow('IMSI_ROLLUP')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          },
          {
            name: 'First PUSCH Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('FPDH')
              dispatch(setOpenSummary(true))
              parentProps?.setSelectedRecord(params.node.data)
            }
          }
        ]

        if (region.includes('ECDS')) {
          subMenuList.push(...ecdsDHsubmenuList)
        }  else if(!(region.includes('MNI')) && props.vendor === 'MNI') {
             subMenuList.push(...dmcDHsubmenuList)
             if(params?.node?.data?.eNB != null && params?.node?.data?.eNB != ''){
                subMenuList.push(...anchorMatrixList)
              }
        } else {
          subMenuList.push(...DHsubmenuList)
        }

        if (params?.node?.data?.eNB !== null && params?.node?.data?.eNB !== '') {
          subMenuList.push(...handOverMatrixList)
        }
        if (params?.node?.data?.eNB != null && params?.node?.data?.eNB != '' && region.includes('MNI')) {
          subMenuList.push(...anchorMatrixList)
        }
        result.push({
          name: 'Reports',
          icon: '<img src="' + ReportIcon + '" style="height: 15px;margin-left: 0px;margin-top: 2px;width: 17px;"/>',
          subMenu: subMenuList
        })
      }

      if (screenFlag === gotoConstants.ANPDQUERY) {
        const subMenuList = []
        // ── NGAP ID Cross-Grid Highlighting ──
        const datasource =
          parentProps?.queryViewFilterConditions?.dataSource || parentProps?.dataSourceFromFilter || 'AMF'
        const rowData = params.node?.data
        if (supportsNgapHighlighting(datasource) && hasValidNgapId(rowData) && rowData.AMF_UE_NGAP_ID !== 'NA') {
          menuList.push({
            name: 'Show Matching AMF_UE_NGAP_ID',
            icon: '<span style="color: #1976d2;"><i class="fa fa-search"></i></span>',
            action: () => {
              const targetNgapId = rowData.AMF_UE_NGAP_ID
              const gridRegistry = NgapIdRegistry.getAllGrids()
              // Highlight the source row so user knows which row triggered the action
              params.node.setSelected(true)
              // Apply filter across all active grids except the source grid (current datasource)
              applyNgapIdFilter(targetNgapId, gridRegistry, datasource)
            }
          })
        }
        const DHsubmenuList = [
          {
            name: '5G Initial Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('ANPDFDH')
              dispatch(setOpenSummary(true))
              dispatch(setHandOffDisable(params.node.data?.['location_target.NCGI'] === 'NA'))
            }
          },
          {
            name: '5G Final Distance Histogram',
            action: () => {
              parentProps?.handleModalShow('ANPDLDH')
              dispatch(setOpenSummary(true))
              dispatch(setHandOffDisable(params.node.data?.['location_target.NCGI'] === 'NA'))
            }
          },
          {
            name: 'Handoff Matrix',
            action: () => {
              params.node.setSelected(true)
              const rowData = params.node.data
              parentProps?.handover(rowData)
              parentProps?.handleModalShow('ANPDHO')
              dispatch(setOpenSummary(true))
            },
            disabled: params.node.data?.['location_target.NCGI'] === 'NA'
          }
        ]
        subMenuList.push(...DHsubmenuList)
        result.push({
          name: 'Reports',
          icon: '<img src="' + ReportIcon + '" style="height: 15px;margin-left: 0px;margin-top: 2px;width: 17px;"/>',
          subMenu: subMenuList
        })
      }

      if (screenFlag === gotoConstants.NOTESGRID) {
        const subMenu = [
          {
            name: 'Include',
            disabled:
              props?.polygonCarriers?.length > 0 && window.location.href.includes('/Map')
                ? false
                : props?.gridRef?.current?.getSelectedRows().length === 0 &&
                    props?.gridRef?.current?.getServerSideSelectionState()?.toggledNodes?.length === 0
                  ? true
                  : false,
            tooltip: 'Rows which are selected for include will display only these records in the alarm grid.',
            action: () => {
              props.carrierKeySelectionIE('Include')
            }
          },
          {
            name: 'Exclude',
            disabled:
              props?.polygonCarriers?.length > 0 && window.location.href.includes('/Map')
                ? false
                : props?.gridRef?.current?.getSelectedRows().length === 0 &&
                    props?.gridRef?.current?.getServerSideSelectionState()?.toggledNodes?.length === 0
                  ? true
                  : false,
            tooltip:
              "Rows which are selected for exclude will display all the records in the alarm grid except the one's which are selected.",
            action: () => {
              props.carrierKeySelectionIE('Exclude')
            }
          },
          {
            name: 'Reset',
            tooltip: 'This will reset Alarm Grid as per the selected view.',
            action: () => {
              props.carrierKeySelectionIE('Reset')
            }
          }
        ]
        if (parentProps?.screenname === 'home') {
          subMenu.push({
            name: 'Send All Include/Exclude to Map',
            disabled: props.includeSelectedCKGrid3.length > 0 || props.excludeSelectedCKGrid3.length > 0 ? false : true,
            action: () => {
              const targetMapRoute = getPeerMapRoute(window.location.pathname)
              localStorage.setItem(IncludedSectors, props.includeSelectedCKGrid3)
              localStorage.setItem(ExcludedSectors, props.excludeSelectedCKGrid3)
              localStorage.setItem('setNetwork', parentProps?.network)
              // TODO: we need to do this and not set this in local storage, then in map layout you can use history.location.state to get those values.
              // Might need to use Link
              dropByCacheKey(targetMapRoute)
              props?.history?.push({
                pathname: 'targetMapRoute',
                state: {
                  IncludedSectors: props.includeSelectedCKGrid3,
                  ExcludedSectors: props.excludeSelectedCKGrid3,
                  setNetwork: parentProps?.network
                }
              })
            }
          })
        }
        if (parentProps?.screenname === 'map') {
          subMenu.push({
            name: 'Send All Include/Exclude to Home',
            disabled: props.includeSelectedCKGrid3.length > 0 || props.excludeSelectedCKGrid3.length > 0 ? false : true,
            action: () => {
              const targetHomeRoute = getPeerHomeRoute(window.location.pathname)
              localStorage.setItem(IncludedSectors, props.includeSelectedCKGrid3)
              localStorage.setItem(ExcludedSectors, props.excludeSelectedCKGrid3)
              localStorage.setItem('setNetwork', parentProps?.network)
              dropByCacheKey(targetHomeRoute)
              props.history.push({
                pathname: targetHomeRoute,
                state: {
                  IncludedSectors: props.includeSelectedCKGrid3,
                  ExcludedSectors: props.excludeSelectedCKGrid3,
                  setNetwork: parentProps?.network
                }
              })
            }
          })
          const carrierKeyArr = props.carrierKeyPolygon?.carrierKey?.split(',') ?? []
          subMenu.push({
            name: 'Send all Geofence selected records to Home',
            disabled: carrierKeyArr.length > 0 ? false : true,
            action: () => {
              const targetHomeRoute = getPeerHomeRoute(window.location.pathname)
              dispatch(
                setMapToHomeFilters({
                  includeFilters: carrierKeyArr,
                  excludeFilters: []
                })
              )
              dropByCacheKey(targetHomeRoute)
              props.history.push({
                pathname: targetHomeRoute,
                state: {
                  fromMap: true,
                  loadedViewState
                }
              })
            }
          })
        }
        menuList.push({
          name: 'Expire to Historic Notes',
          disabled:
            parentProps.vendor === 'ANPD' ||
            !(params?.node?.data?.Notes && params.node.data.Notes.toString().trim() !== ''),
          tooltip:
            params?.node?.data?.Notes && params.node.data.Notes.toString().trim() !== ''
              ? 'Move this note to Historic Notes'
              : 'No notes available for this carrier',
          action: () => {
            const selectedRows = props?.gridRef?.current?.getSelectedRows() || []
            const selectedWithNotes = selectedRows.filter((row) => row?.Notes && row.Notes.toString().trim() !== '')
            // Use all selected rows with notes; fall back to only the right-clicked row
            const rowsToExpire = selectedWithNotes.length > 0 ? selectedWithNotes : [params.node.data]
            props.expireToHistoricNotes(rowsToExpire)
          }
        })
        menuList.push('separator')
        menuList.push(...contextMenuItems)
        menuList.push(
          ...[
            {
              name: 'Copy Notes/Expiry Date',
              disabled:
                props?.gridRef?.current?.getSelectedRows().length === 0
                  ? true
                  : props?.gridRef?.current?.getSelectedRows().length === 1
                    ? false
                    : true,
              action: () => {
                props.copyNotesExpiryRow()
              }
            },
            {
              name: 'Paste Notes/Expiry Date',
              disabled: props?.gridRef?.current?.copiedRow >= 1 ? true : false,
              action: () => {
                const getSelectedRows = props?.gridRef?.current?.getSelectedRows()
                if (getSelectedRows.length >= bulkPasteNotesMaxLimit) {
                  props.pasteMaxLimitValidation()
                } else {
                  props.updateItems()
                }
              }
            },
            {
              name: 'Remove the Carrier',
              //disabled: props?.gridRef?.current?.getSelectedRows().length === 0 ? true : false,
              disabled: parentProps.vendor === 'ANPD',
              action: () => {
                const getSelectedRows = props?.gridRef?.current?.getSelectedRows()
                if (getSelectedRows?.length >= 0) {
                  props.removeCarrierKeyFromNotes()
                }
              }
            },
            {
              name: 'Go to NMC ticket Dashboard',
              action: () => {
                const username = getCookie('usernameHeader')
                const newTab = window.open(
                  `https://iop.vh.vzwnet.com/user/${username}/fast-dashboard/tickets`,
                  '_blank'
                )
                newTab.focus()
              }
            },
            {
              name: 'Include/Exclude',
              subMenu: subMenu
            },
            'separator',
            'export',
            {
              name: 'Bulk Export',
              action: () => {
                props.bulkExport()
              }
            }
          ]
        )
      }
      // added PRB visualization per carrier for home and map screen
      if (
        (screenFlag === 'Home' && isEcdsHomeRoute(window.location.pathname)) ||
        (screenFlag === 'Map' && isEcdsMapRoute(window.location.pathname))
      ) {
        if (parentProps.vendor === 'MNI' || parentProps.vendor === 'ECDS') {
          menuList.push({
            name: 'Show PRB per Carrier',
            action: async () => {
              setModalOpen(true)
              setPrbChartData({}) // clear previous data
              if (screenFlag === 'Home') {
                await fetchPrbVisualizationData(
                  params.node.data,
                  API_Config[parentProps.vendor].prbVisualizationUrlHome
                )
              } else {
                await fetchPrbVisualizationData(params.node.data, API_Config[parentProps.vendor].prbVisualizationUrlMap)
              }
            }
          })
        }
      }

      if (screenFlag === 'Home' && isEcdsHomeRoute(window.location.pathname)) {
        if (parentProps.vendor === 'MNI' || parentProps.vendor === 'ECDS') {
          menuList.push({
            name: 'KPI Drilldown to Statistics',
            disabled:
              excludedKPIForDrillDown.includes(params?.column?.colId) ||
              params?.value === 0 ||
              params?.value === '0',
            action: () => {
              const network =
                props.api?.current?.props?.parentProps?.network ??
                gridRef.current?.props?.parentProps?.network ??
                parentProps?.currentView?.technology ??
                '4G'
              let reqobj = {}
              let obj = {}
              if (network === gotoConstants.FOURG) {
                const { Market_4G, eNB, Sector_4G, Carrier_4G } = params.node.data
                const carrier_key = Market_4G + '.' + eNB + '.' + Sector_4G + '.' + Carrier_4G
                reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G, carrier_key }
              } else if (network === gotoConstants.FIVEG) {
                const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
                const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G
                reqobj = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, carrier_key }
              }
              obj = JSON.stringify(reqobj)
              // dropByCacheKey('/Query')
              if (isEcdsHomeRoute(window.location.pathname)) {
                localStorage.setItem('KpiBundling', params?.column?.colId)
              }
              localStorage.setItem('STATSECTORDETAILS', obj)
              dropByCacheKey('/Statistics')
              props?.history?.push({
                pathname: '/Statistics',
                state: { ['STATSECTORDETAILS']: obj, dontLoadDefaultView: true, kpiBundling: params?.column?.colId }
              })
            }
          })
        }
      }

      // added drilldown kpi for home to query
      if (
        (screenFlag === 'Home' && isEcdsHomeRoute(window.location.pathname)) ||
        (screenFlag === 'Map' && isEcdsMapRoute(window.location.pathname))
      ) {
        if (parentProps.vendor === 'MNI' || parentProps.vendor === 'ECDS') {
          menuList.push({
            name: 'KPI Drilldown to Query',
            disabled: !canDrillDownKpiToQuery(parentProps.vendor, params?.column?.colId, params?.value),
            action: () => {
              const network =
                props.api?.current?.props?.parentProps?.network ??
                gridRef.current?.props?.parentProps?.network ??
                parentProps?.currentView?.technology ??
                '4G'
              let reqobj = {}
              let obj = {}
              if (network === gotoConstants.FOURG) {
                const { Market_4G, eNB, Sector_4G, Carrier_4G } = params.node.data
                const carrier_key = Market_4G + '.' + eNB + '.' + Sector_4G + '.' + Carrier_4G
                reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G, carrier_key }
              } else if (network === gotoConstants.FIVEG) {
                const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
                const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G
                reqobj = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, carrier_key }
              }
              obj = JSON.stringify(reqobj)
              dropByCacheKey('/Query')
              if (isEcdsHomeRoute(window.location.pathname) || isEcdsMapRoute(window.location.pathname)) {
                if (canDrillDownKpiToQuery(parentProps.vendor, params?.column?.colId, params?.value)) {
                  localStorage.setItem('kpiQueryDrillDown', params?.column?.colId)
                }
              }
              localStorage.setItem('QuerySectorDetails', obj)
              props?.history?.push({
                pathname: '/Query',
                state: { ['QuerySectorDetails']: obj, dontLoadDefaultView: true }
              })
            }
          })
        }
        if (screenFlag === 'Map' && isEcdsMapRoute(window.location.pathname)) {
          menuList.push({
            name: 'Apply KPI Values to MAP',
            disabled: !columnColors.mapGrid || !Object.hasOwnProperty.call(columnColors.mapGrid, params.column.colId),
            action: () => {
              const viewComponentName = parentProps?.viewComponentName ?? props?.viewComponentName
              if (props?.updateView) {
                props?.updateView(viewComponentName, {
                  mapSelectedKPI: params?.column?.colId,
                  mapSelectedKPIColor: params?.node?.data?.columnStylingCustom[params?.column?.colId]
                })
              } else {
                parentProps?.updateView(viewComponentName, {
                  mapSelectedKPI: params?.column?.colId,
                  mapSelectedKPIColor: params?.node?.data?.columnStylingCustom[params?.column?.colId]
                })
              }
            }
          })
        }
      }
      // added kpi trend chart for home and map screen
      if (
        (screenFlag === 'Home' && isEcdsHomeRoute(window.location.pathname)) ||
        (screenFlag === 'Map' && isEcdsMapRoute(window.location.pathname))
      ) {
        if (parentProps.vendor === 'MNI' || parentProps.vendor === 'ECDS') {
          menuList.push({
            name: 'Show KPI Trend Chart',
            disabled: typeof params?.value === 'string' || params?.column?.colId === 'Record Count',
            action: async () => {
              setKpiTrendModalOpen(true)
              setKpiTrendChartData([]) // clear previous data
              setKpiName(params?.column?.colId)
              setCarrierKey(params?.node?.data?.carrier_key)
              const region = window.sessionStorage.getItem('region')
              if(parentProps.vendor === 'MNI' && !region.includes('MNI')) {
                await fetchKpiTrendData(params?.node?.data, params?.column?.colId, API_Config[parentProps.vendor].kpiTrendChartUrlDMC)
              }
              else{
              await fetchKpiTrendData(
                params?.node?.data,
                params?.column?.colId,
                API_Config[parentProps.vendor].kpiTrendChartUrl
              )
            }
          }
          })
        }
      }
      // added drilldown kpi for anpdhome to query
      if (
        (screenFlag === 'Home' && window.location.pathname === '/anpdHome') ||
        (screenFlag === 'Map' && window.location.pathname === '/anpdMap')
      ) {
        if (parentProps.vendor === 'ANPD') {
          menuList.push({
            name: 'KPI Drilldown to Query',
            disabled: !ANPDDrillDownKPI.includes(params?.column?.colId) || params?.value === 0,
            action: () => {
              const network =
                props.api?.current?.props?.parentProps?.network ??
                gridRef.current?.props?.parentProps?.network ??
                parentProps?.currentView?.technology ??
                '4G'
              let reqobj = {}
              let obj = {}
              if (network === gotoConstants.FOURG) {
                const { Market_4G, eNB, Sector_4G, Carrier_4G } = params.node.data
                const carrier_key = Market_4G + '.' + eNB + '.' + Sector_4G + '.' + Carrier_4G
                reqobj = {
                  mktEnbSectorCarrier: Market_4G + '.' + eNB + '.' + Sector_4G + '.' + Carrier_4G,
                  carrier_key
                }
              } else if (network === gotoConstants.FIVEG) {
                const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
                const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G
                reqobj = {
                  mktGnbDuSectorCarrier: Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G,
                  carrier_key
                }
              }
              obj = JSON.stringify(reqobj)
              dropByCacheKey('/anpdQuery')
              if (window.location.pathname === '/anpdHome' || window.location.pathname === '/anpdMap') {
                if (params?.value !== 0 && ANPDDrillDownKPI.includes(params?.column?.colId)) {
                  localStorage.setItem('kpiQueryDrillDown_anpd', params?.column?.colId)
                }
              }
              localStorage.setItem('QuerySectorDetails_anpd', obj)
              props?.history?.push({
                pathname: '/anpdQuery',
                state: { ['QuerySectorDetails_anpd']: obj, dontLoadDefaultView: true }
              })
            }
          })
        }
      }
      // added Add Notes for home and map screen
      if (
        ((screenFlag === 'Home' && isEcdsHomeRoute(window.location.pathname)) ||
          (screenFlag === 'Map' && isEcdsMapRoute(window.location.pathname))) &&
        (!params?.node?.data?.Market_5G || params?.node?.data?.DU !== '')
      ) {
        menuList.push({
          name: 'Add Notes',
          action: async () => {
            const rowData = params.node.data
            setModalOpenNotes(true)

            if (parentProps.network === gotoConstants.FOURG) {
              const { Market_4G, eNB, Sector_4G, Carrier_4G } = params.node.data
              setNotesReqObject([
                {
                  carrierId: Carrier_4G ?? '',
                  createDate: moment(new Date()).format('YYYY-MM-DD HH:mm:ss.SSS'),
                  enb: eNB,
                  lastUpdatedBy: getCookie('usernameHeader'),
                  lastUpdatedTs: moment(new Date()).format('YYYY-MM-DD HH:mm:ss.SSS'),
                  marketId: Market_4G,
                  region: window.sessionStorage.getItem('region'),
                  sectorId: Sector_4G,
                  technology: parentProps.network,
                  timeZone: region_config[window.sessionStorage.getItem('region')].timeZone,
                  username: getCookie('usernameHeader')
                }
              ])
            } else if (parentProps.network === gotoConstants.FIVEG) {
              const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
              const formatedDU = DU[0] === '0' ? parseInt(DU, 10).toString() : DU
              const formatedGNB = gNB[0] === '0' ? parseInt(gNB, 10).toString() : gNB
              setNotesReqObject([
                {
                  carrierId: Carrier_5G ?? '',
                  createDate: moment(new Date()).format('YYYY-MM-DD HH:mm:ss.SSS'),
                  gnb: formatedGNB,
                  du: formatedDU,
                  lastUpdatedBy: getCookie('usernameHeader'),
                  lastUpdatedTs: moment(new Date()).format('YYYY-MM-DD HH:mm:ss.SSS'),
                  marketId: Market_5G,
                  region: window.sessionStorage.getItem('region'),
                  sectorId: Sector_5G,
                  technology: parentProps.network,
                  timeZone: region_config[window.sessionStorage.getItem('region')].timeZone,
                  username: getCookie('usernameHeader')
                }
              ])
            }
          }
        })
      }
      // added Remove the Carrier for home and map screen
      if (
        ((screenFlag === 'Home' && isEcdsHomeRoute(window.location.pathname)) ||
          (screenFlag === 'Map' && isEcdsMapRoute(window.location.pathname))) &&
        (parentProps.vendor === 'MNI' || parentProps.vendor === 'ECDS')
      ) {
        menuList.push({
          name: 'Remove the Carrier',
          disabled: (() => {
            const selectedRows = params?.api?.getSelectedRows() || []
            return selectedRows.length === 0
          })(),
          action: () => {
            if (props.removeCarrierKeyFromAlarmGrid) {
              props.removeCarrierKeyFromAlarmGrid()
            }
          }
        })
      }
      //add for FWA Query Screen Test
      if (
        screenFlag === 'AnalyticsGrid' &&
        (params.node.data.Key === 'Subscriber_MSISDN' || params.node.data.Key === 'GPSI') &&
        params.node.data.Value !== '' &&
        params.node.data.Value !== 'NA'
      ) {
        menuList.push({
          name: 'Run FWA Query Test',
          icon: '<img src="' + ReportIcon + '" style="height: 15px;margin-left: 0px;margin-top: 2px;width: 17px;"/>',
          disabled:
            (params.node.data.Key !== 'Subscriber_MSISDN' || params.node.data.Key !== 'GPSI') &&
            params.node.data.Value === '' &&
            params.node.data.Value !== 'NA',
          action: () => {
            dispatch(setShowFWAQueryTest(false))
            const obj1 = {
              mdn: params.node.data.Value
            }
            let queryValue = params.node.data.Value

            if (params.node.data?.Key === 'GPSI' && queryValue && queryValue.length > 1) {
              queryValue = queryValue.substring(1)
            }

            sessionStorage.setItem('fwaQueryMdn', queryValue)

            dispatch(setShowFWAQueryTest(true))
          }
        })
      }
      if (screenFlag !== gotoConstants.NOTESGRID) {
        menuList.push(...result)
      }
      return menuList.length > 0 ? menuList : result
    }

    return result
  }

  const getMenuItemsForUE = (name, params, item) => {
    const href_Name = window.location.href.toLocaleLowerCase()
    const getActionName = name
    if (href_Name.match('anpd') !== null) {
      return {
        name: `${name} Screen`,
        id: `${name}_screen`,
        action: () => {
          // try to use passed in ref first
          let network =
            props.api?.current?.props?.parentProps?.network ??
            gridRef.current?.props?.parentProps?.network ??
            parentProps?.currentView?.technology ??
            '5G'
          if (href_Name.match('anpd') !== null) {
            network = '5G'
          }
          if (href_Name.match('anpd') !== null) {
            const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            const SUPI = params.node.data['SUPI']
            const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G
            const reqobjANPD = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, SUPI, carrier_key }

            Object.keys(reqobjANPD).forEach((key) => {
              if (!reqobjANPD[key]) {
                delete reqobjANPD[key]
              }
            })
            if (
              getActionName.toLocaleLowerCase() === 'anpdstatistics' ||
              getActionName.toLocaleLowerCase() === 'anpdkillerue' ||
              getActionName.toLocaleLowerCase() === 'anpdmap'
            ) {
              const mktenbanpd =
                [Market_5G] +
                '.' +
                [gNB] +
                '.' +
                [DU && DU.length > 0 ? DU : '*'] +
                '.' +
                [Sector_5G && Sector_5G.length ? Sector_5G : '*'] +
                '.' +
                [Carrier_5G && Carrier_5G.length ? Carrier_5G : '*']
              localStorage.setItem(item, mktenbanpd)
            } else {
              localStorage.setItem(item, JSON.stringify(reqobjANPD))
            }

            dropByCacheKey(`/anpdQuery`)
            props?.history?.push({
              pathname: `/${getActionName}`,
              state: { [item]: JSON.stringify(reqobjANPD) }
            })
          }
        }
      }
    } else {
      return {
        name: `${name} Screen`,
        id: `${name}_screen`,
        action: () => {
          // try to use passed in ref first
          let network =
            props.api?.current?.props?.parentProps?.network ??
            gridRef.current?.props?.parentProps?.network ??
            parentProps?.currentView?.technology ??
            '5G'
          if (window.location.pathname.match('anpd') !== null) {
            network = '5G'
          }
          if (window.location.pathname.match('anpd') !== null) {
            const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            const getDUValue = (du) => (du === '' || du === null || du === undefined ? '*' : du)
            const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G

            const reqobjANPD = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, carrier_key }
            if (name === 'anpdstatistics' || name === 'anpdkillerue' || name === 'anpdmap') {
              const mktenbanpd =
                [Market_5G] + '.' + [gNB] + '.' + [getDUValue(DU)] + '.' + [Sector_5G] + '.' + [Carrier_5G]
              localStorage.setItem(item, mktenbanpd)
            } else {
              localStorage.setItem(item, JSON.stringify(reqobjANPD))
            }
            /*if (name === 'anpdmap') {
              dropByCacheKey('/anpdMap')
              props?.history?.push({
                pathname: '/anpdMap',
                state: { [item]: JSON.stringify(reqobjANPD) }
              })
            } else {*/
            // TODO: we need to do this and not set this in local storage, then in map layout you can use history.location.state to get those values.
            dropByCacheKey(`/${name}`)
            localStorage.setItem(item, reqobjANPD)
            props?.history?.push({
              pathname: `/${name}`,
              state: { [item]: JSON.stringify(reqobjANPD) }
            })
            //}
          }
          //else {
          if (
            screenFlag === gotoConstants.QUERY ||
            screenFlag === gotoConstants.MAP ||
            screenFlag === gotoConstants.ANPDQUERY
          ) {
            const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            network = !(
              Market_5G &&
              Market_5G !== 0 &&
              Market_5G !== '' &&
              gNB &&
              gNB !== 0 &&
              gNB !== '' &&
              Sector_5G &&
              Sector_5G !== 0 &&
              Sector_5G !== '' &&
              Carrier_5G &&
              Carrier_5G !== 0 &&
              Carrier_5G !== ''
            )
              ? gotoConstants.FOURG
              : gotoConstants.FIVEG
          }
          let reqobj = {}
          let obj = {}
          if (network === gotoConstants.FOURG) {
            let { Market_4G, eNB, Sector_4G, Carrier_4G } = params.node.data
            const IMSI = params.node.data['IMSI/UE ID']
            if (
              !(
                (Market_4G || Market_4G === 0) &&
                (eNB || eNB === 0) &&
                (Sector_4G || Sector_4G === 0) &&
                (Carrier_4G || Carrier_4G === 0)
              )
            ) {
              ;[Market_4G, eNB, Sector_4G, Carrier_4G] = [
                gotoConstants.KILLERUE,
                gotoConstants.STATISTICS,
                gotoConstants.MAP
              ].includes(screenFlag)
                ? params.node.data.Group_By_Key.split('.')
                : params.node.data.CarrierKey.split('.')
            }
            if (
              [
                gotoConstants.HOME,
                gotoConstants.STATISTICS,
                gotoConstants.KILLERUE,
                gotoConstants.DISTANCEHISTOGRAM,
                gotoConstants.GENERICGRAPHING,
                gotoConstants.MAP
              ].includes(name)
            ) {
              reqobj = [Market_4G] + '.' + [eNB] + '.' + [Sector_4G] + '.' + [Carrier_4G]
            } else {
              reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G, IMSI }
            }
          } else if (network === gotoConstants.FIVEG) {
            let { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            const IMSI = params.node.data['IMSI/UE ID']
            if (
              !(
                (Market_5G || Market_5G === 0) &&
                (gNB || gNB === 0) &&
                (DU || DU === 0) &&
                (Sector_5G || Sector_5G === 0) &&
                (Carrier_5G || Carrier_5G === 0)
              )
            ) {
              ;[Market_5G, gNB, DU, Sector_5G, Carrier_5G] = [
                gotoConstants.KILLERUE,
                gotoConstants.STATISTICS,
                gotoConstants.MAP
              ].includes(screenFlag)
                ? params.node.data.Group_By_Key.split('.')
                : params.node.data.CarrierKey.split('.')
            }
            if (
              [
                gotoConstants.HOME,
                gotoConstants.STATISTICS,
                gotoConstants.KILLERUE,
                gotoConstants.DISTANCEHISTOGRAM,
                gotoConstants.GENERICGRAPHING,
                gotoConstants.MAP
              ].includes(name)
            ) {
              reqobj = [Market_5G] + '.' + [gNB] + '.' + [DU] + '.' + [Sector_5G] + '.' + [Carrier_5G]
            } else {
              reqobj = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, IMSI }
            }
          } else {
            const { Market_4G, eNB, Sector_4G, Carrier_4G, Market_5G, gNB, DU, Sector_5G, Carrier_5G } =
              params.node.data
            const IMSI = params.node.data['IMSI/UE ID']
            if (
              Market_4G &&
              eNB &&
              Sector_4G &&
              Carrier_4G &&
              Market_4G !== '' &&
              eNB !== '' &&
              Sector_4G !== '' &&
              Carrier_4G !== ''
            ) {
              network = '4G'
              if (
                [
                  gotoConstants.HOME,
                  gotoConstants.STATISTICS,
                  gotoConstants.KILLERUE,
                  gotoConstants.DISTANCEHISTOGRAM,
                  gotoConstants.GENERICGRAPHING,
                  gotoConstants.MAP
                ].includes(name)
              ) {
                reqobj = [Market_4G] + '.' + [eNB] + '.' + [Sector_4G] + '.' + [Carrier_4G]
              } else {
                reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G, IMSI }
              }
            } else if (
              Market_5G &&
              gNB &&
              DU &&
              Sector_5G &&
              Carrier_5G &&
              Market_5G !== '' &&
              gNB !== '' &&
              DU !== '' &&
              Sector_5G !== '' &&
              Carrier_5G !== ''
            ) {
              network = '5G'
              const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
              const IMSI = params.node.data['IMSI/UE ID']
              if (
                [
                  gotoConstants.HOME,
                  gotoConstants.STATISTICS,
                  gotoConstants.KILLERUE,
                  gotoConstants.DISTANCEHISTOGRAM,
                  gotoConstants.GENERICGRAPHING,
                  gotoConstants.MAP
                ].includes(name)
              ) {
                reqobj = [Market_5G] + '.' + [gNB] + '.' + [DU] + '.' + [Sector_5G] + '.' + [Carrier_5G]
              } else {
                const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G
                reqobj = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, IMSI, carrier_key }
              }
            }
          }
          if (name === gotoConstants.KILLERUE) {
            localStorage.setItem(gotoConstants.KILLERUENETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            if (parentProps.currentView.technology !== network) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          } else if (name === gotoConstants.STATISTICS) {
            localStorage.setItem(gotoConstants.STATNETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            if (parentProps.currentView.technology !== network) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          } else if (name === gotoConstants.QUERY) {
            //
            obj = JSON.stringify(reqobj)
          } else if (name === gotoConstants.MAP) {
            localStorage.setItem(gotoConstants.MAPNETWORKDETAILS, network)
            //obj = JSON.stringify({ ...reqobj, network: network })
            obj = reqobj
          } else if (name === gotoConstants.DISTANCEHISTOGRAM) {
            localStorage.setItem(gotoConstants.DISTANCEHISTOGRAMNETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            if (parentProps.currentView.technology !== network) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          } else if (name === gotoConstants.HOME) {
            localStorage.setItem(gotoConstants.HOMENETWORKDETAILS, network)
            obj = reqobj
          } else if (name === gotoConstants.GENERICGRAPHING) {
            localStorage.setItem(gotoConstants.GENERICGRAPHINGNETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            if (parentProps.currentView.technology !== network) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          }
          if (name === 'GenericGraphing' && isEcdsHomeRoute(window.location.pathname)) {
            localStorage.setItem(item, obj)
            localStorage.setItem('timeFrame', 'last2hour')
            localStorage.setItem('resolution', 'PT1M')
            dropByCacheKey(`/${name}`)
            props?.history?.push({
              pathname: `/${name}`,
              state: { [item]: obj, timeFrame: 'last2hour', resolution: 'PT1M' }
            })
          } else {
            dropByCacheKey(`/${name}`)
            localStorage.setItem(item, obj)
            props?.history?.push({
              pathname: `/${name}`,
              state: { [item]: obj }
            })
          }
        }
      }
    }
  }

  const getMenuItems = (name, params, item) => {
    const getDisplayName = name.split(';')[1]
    const getActionName = name.split(';')[0]
    const href_Name = window.location.href.toLocaleLowerCase()
    if (href_Name.match('anpd') !== null) {
      return {
        name: `${getDisplayName} Screen`,
        id: `${getActionName}_screen`,
        action: () => {
          // try to use passed in ref first
          let network =
            props.api?.current?.props?.parentProps?.network ??
            gridRef.current?.props?.parentProps?.network ??
            parentProps?.currentView?.technology ??
            '4G'
          if (href_Name.match('anpd') !== null) {
            network = '5G'
          }
          if (href_Name.match('anpd') !== null) {
            const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            const reqobjANPD = { Market_5G, gNB, DU, Sector_5G, Carrier_5G }
            Object.keys(reqobjANPD).forEach((key) => {
              if (!reqobjANPD[key]) {
                delete reqobjANPD[key]
              }
            })
            if (
              getActionName.toLocaleLowerCase() === 'anpdstatistics' ||
              getActionName.toLocaleLowerCase() === 'anpdkillerue' ||
              getActionName.toLocaleLowerCase() === 'anpdmap' ||
              getActionName.toLocaleLowerCase() === 'anpddistancehistogram' ||
              getActionName.toLocaleLowerCase() === 'anpdquery' ||
              getActionName.toLocaleLowerCase() === 'anpdhome'
            ) {
              const rawMktenbanpd = [Market_5G] + '.' + [gNB] + '.' + [DU] + '.' + [Sector_5G] + '.' + [Carrier_5G]
              // Notes grid rows hold raw gNB/DU values (e.g. 70.2.1.1.3); send the padded
              // carrier key (e.g. 70.0002.0001.1.3) like the other ANPD grids do
              const mktenbanpd = screenFlag === gotoConstants.NOTESGRID ? formatIpString(rawMktenbanpd) : rawMktenbanpd
              if (
                location.pathname.toLocaleLowerCase() === '/anpdhome' ||
                location.pathname.toLocaleLowerCase() === '/anpdmap'
              ) {
                let selectedRegionFromGoto = []
                // Notes grid on ANPD Map passes the mapping as regionList instead of marketRegionMappingOnLoad
                const marketRegionMappingOnLoad =
                  props.parentProps?.marketRegionMappingOnLoad || props.parentProps?.regionList || {}
                const getMatchingRegionBasedOnMarket = Object.entries(marketRegionMappingOnLoad)
                  .filter(([_, arr]) => Array.isArray(arr) && arr.includes(parseInt(Market_5G)))
                  .map(([key]) => key)
                const getSelectedClientRegion = props.parentProps?.currentView?.view?.clientSelectedRegion
                // If a selected client region exists, find intersection and log the matching region(s)
                if (getSelectedClientRegion) {
                  const selectedRegions = Array.isArray(getSelectedClientRegion)
                    ? getSelectedClientRegion.map((r) => String(r).trim())
                    : String(getSelectedClientRegion)
                        .split(',')
                        .map((r) => r.trim())
                        .filter(Boolean)

                  const matches = getMatchingRegionBasedOnMarket.filter((region) => selectedRegions.includes(region))

                  if (matches.length > 0) {
                    selectedRegionFromGoto = matches
                  } else {
                    selectedRegionFromGoto =
                      selectedRegions.length > 0 ? selectedRegions : getMatchingRegionBasedOnMarket
                  }
                } else {
                  selectedRegionFromGoto = getMatchingRegionBasedOnMarket
                }

                const gotoObj = {
                  mktGnbDuSectorCarrier: mktenbanpd,
                  Region:
                    props.parentProps?.ANPDRegionValueLabelList?.filter((e) => e.label === selectedRegionFromGoto[0])[0]
                      ?.value ||
                    props.parentProps?.anpdDataSourceRegion ||
                    props.parentProps?.currentView?.view?.anpdRegion
                }
                localStorage.setItem(item, JSON.stringify(gotoObj))
              } else {
                const gotoObj = {
                  mktGnbDuSectorCarrier: mktenbanpd,
                  Region: props.parentProps.anpdDataSourceRegion || props.parentProps.currentView.view.anpdRegion
                }
                localStorage.setItem(item, JSON.stringify(gotoObj))
              }
            } else {
              localStorage.setItem(item, JSON.stringify(reqobjANPD))
            }
            // if (getActionName === 'anpdmap') {
            // props?.history?.push({
            //   pathname: '/anpdMap',
            //   state: {[item]: JSON.stringify(reqobjANPD)}
            // });
            // } else {
            dropByCacheKey(`/${getActionName}`)
            props?.history?.push({
              pathname: `/${getActionName}`,
              state: { [item]: JSON.stringify(reqobjANPD), dontLoadDefaultView: true }
            })
            //}
          }
        }
      }
    } else {
      return {
        name:
          screenFlag === gotoConstants.HOME
            ? name === 'DistanceHistogram'
              ? 'Distance Histogram Screen'
              : name === 'GenericGraphing'
                ? 'Generic Graphing Screen'
                : `${name} Screen`
            : `${name} Screen`,
        id: `${name}_screen`,
        action: () => {
          // try to use passed in ref first
          let network =
            props.api?.current?.props?.parentProps?.network ??
            gridRef.current?.props?.parentProps?.network ??
            parentProps?.currentView?.technology ??
            '4G'
          if (window.location.pathname.match('anpd') !== null) {
            network = '5G'
          }
          if (screenFlag === gotoConstants.DISTANCEHISTOGRAM) {
            const { Market_5G } = params.node.data
            network = Market_5G !== undefined && Market_5G !== null && Market_5G !== '' ? '5G' : '4G'
          }
          if (window.location.pathname.match('anpd') !== null) {
            const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            const getDUValue = (du) => (du === '' || du === null || du === undefined ? '*' : du)
            const reqobjANPD = { Market_5G, gNB, DU, Sector_5G, Carrier_5G }
            if (name === 'anpdstatistics' || name === 'anpdkillerue' || name === 'anpdmap') {
              const mktenbanpd =
                [Market_5G] + '.' + [gNB] + '.' + [getDUValue(DU)] + '.' + [Sector_5G] + '.' + [Carrier_5G]
              localStorage.setItem(item, mktenbanpd)
            } else {
              localStorage.setItem(item, JSON.stringify(reqobjANPD))
            }
            if (name === 'anpdmap') {
              dropByCacheKey('/anpdMap')
              props?.history?.push({
                pathname: '/anpdMap',
                state: { [item]: JSON.stringify(reqobjANPD) }
              })
            } else {
              // TODO: we need to do this and not set this in local storage, then in map layout you can use history.location.state to get those values.
              dropByCacheKey(`/${name}`)
              props?.history?.push({
                pathname: `/${name}`,
                state: { [item]: JSON.stringify(reqobjANPD) }
              })
            }
          }
          //else {
          if (
            screenFlag === gotoConstants.QUERY ||
            screenFlag === gotoConstants.MAP ||
            screenFlag === gotoConstants.MISSEDCELLSITES
          ) {
            const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            network = !(
              Market_5G &&
              Market_5G !== 0 &&
              Market_5G !== '' &&
              gNB &&
              gNB !== 0 &&
              gNB !== '' &&
              Sector_5G &&
              Sector_5G !== 0 &&
              Sector_5G !== '' &&
              Carrier_5G &&
              Carrier_5G !== 0 &&
              Carrier_5G !== ''
            )
              ? gotoConstants.FOURG
              : gotoConstants.FIVEG
          }
          let reqobj = {}
          let obj = ''
          if (screenFlag === gotoConstants.FWAAnchorReport) {
            const { IMSI, IMEI, MSISDN } = params.node.data
            reqobj = { IMSI, IMEI }
            reqobj['Subscriber_MSISDN'] = MSISDN
            obj = JSON.stringify(reqobj)
          } else if (network === gotoConstants.FOURG) {
            let { Market_4G, eNB, Sector_4G, Carrier_4G } = params.node.data
            if (
              !(
                (Market_4G || Market_4G === 0) &&
                (eNB || eNB === 0) &&
                (Sector_4G || Sector_4G === 0) &&
                (Carrier_4G || Carrier_4G === 0)
              )
            ) {
              ;[Market_4G, eNB, Sector_4G, Carrier_4G] = [
                gotoConstants.KILLERUE,
                gotoConstants.STATISTICS,
                gotoConstants.MAP
              ].includes(screenFlag)
                ? params.node.data.Group_By_Key.split('.')
                : params.node.data.CarrierKey.split('.')
            }
            if (
              [
                gotoConstants.HOME,
                gotoConstants.STATISTICS,
                gotoConstants.KILLERUE,
                gotoConstants.DISTANCEHISTOGRAM,
                gotoConstants.GENERICGRAPHING,
                gotoConstants.MAP
              ].includes(name)
            ) {
              reqobj = [Market_4G] + '.' + [eNB] + '.' + [Sector_4G] + '.' + [Carrier_4G]
            } else {
              reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G }
            }
          } else if (network === gotoConstants.FIVEG) {
            let { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
            const getDUValue = (du) => (du === '' || du === null || du === undefined ? '*' : du)
            if (
              !(
                (Market_5G || Market_5G === 0) &&
                (gNB || gNB === 0) &&
                (DU || DU === 0 || DU === '') &&
                (Sector_5G || Sector_5G === 0) &&
                (Carrier_5G || Carrier_5G === 0)
              )
            ) {
              ;[Market_5G, gNB, DU, Sector_5G, Carrier_5G] = [
                gotoConstants.KILLERUE,
                gotoConstants.STATISTICS,
                gotoConstants.MAP
              ].includes(screenFlag)
                ? params.node.data.Group_By_Key.split('.')
                : params.node.data?.CarrierKey?.split('.')
                  ? params.node.data.CarrierKey.split('.')
                  : [Market_5G, gNB, DU, Sector_5G, Carrier_5G]
            }
            if (
              [
                gotoConstants.HOME,
                gotoConstants.STATISTICS,
                gotoConstants.KILLERUE,
                gotoConstants.DISTANCEHISTOGRAM,
                gotoConstants.GENERICGRAPHING,
                gotoConstants.MAP
              ].includes(name)
            ) {
              reqobj = [Market_5G] + '.' + [gNB] + '.' + [getDUValue(DU)] + '.' + [Sector_5G] + '.' + [Carrier_5G]
            } else {
              reqobj = {
                Market_5G,
                gNB,
                DU: getDUValue(DU),
                Sector_5G,
                Carrier_5G
              }
            }
          } else {
            const { Market_4G, eNB, Sector_4G, Carrier_4G, Market_5G, gNB, DU, Sector_5G, Carrier_5G } =
              params.node.data
            if (
              Market_4G &&
              eNB &&
              Sector_4G &&
              Carrier_4G &&
              Market_4G !== '' &&
              eNB !== '' &&
              Sector_4G !== '' &&
              Carrier_4G !== ''
            ) {
              network = '4G'
              if (
                [
                  gotoConstants.HOME,
                  gotoConstants.STATISTICS,
                  gotoConstants.KILLERUE,
                  gotoConstants.DISTANCEHISTOGRAM,
                  gotoConstants.GENERICGRAPHING,
                  gotoConstants.MAP
                ].includes(name)
              ) {
                reqobj = [Market_4G] + '.' + [eNB] + '.' + [Sector_4G] + '.' + [Carrier_4G]
              } else {
                const carrier_key = Market_4G + '.' + eNB + '.' + Sector_4G + '.' + Carrier_4G
                reqobj = { Market_4G, eNB, Sector_4G, Carrier_4G, carrier_key }
              }
            } else if (
              Market_5G &&
              gNB &&
              DU &&
              Sector_5G &&
              Carrier_5G &&
              Market_5G !== '' &&
              gNB !== '' &&
              DU !== '' &&
              Sector_5G !== '' &&
              Carrier_5G !== ''
            ) {
              network = '5G'
              const { Market_5G, gNB, DU, Sector_5G, Carrier_5G } = params.node.data
              if (
                [
                  gotoConstants.HOME,
                  gotoConstants.STATISTICS,
                  gotoConstants.KILLERUE,
                  gotoConstants.DISTANCEHISTOGRAM,
                  gotoConstants.GENERICGRAPHING,
                  gotoConstants.MAP
                ].includes(name)
              ) {
                reqobj = [Market_5G] + '.' + [gNB] + '.' + [DU] + '.' + [Sector_5G] + '.' + [Carrier_5G]
              } else {
                const carrier_key = Market_5G + '.' + gNB + '.' + DU + '.' + Sector_5G + '.' + Carrier_5G
                reqobj = { Market_5G, gNB, DU, Sector_5G, Carrier_5G, carrier_key }
              }
            }
          }
          if (name === gotoConstants.KILLERUE) {
            localStorage.setItem(gotoConstants.KILLERUENETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            if (parentProps.currentView.technology !== network) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          } else if (name === gotoConstants.STATISTICS) {
            localStorage.setItem(gotoConstants.STATNETWORKDETAILS, network)
            // For unified dual-grid Statistics screen, set carrier filter based on technology
            // UnifiedStatDataScreen expects: mktEnbSectorCarrier (4G) or mktGnbDUSectorCarrier (5G)
            let stateKey = ''
            let stateValue = ''

            if (typeof reqobj === 'string') {
              stateValue = reqobj
            } else if (typeof reqobj === 'object' && reqobj) {
              // If reqobj is an object, convert to carrier key string
              if (network === '4G' || network === gotoConstants.FOURG) {
                if (
                  reqobj.Market_4G !== undefined &&
                  reqobj.eNB !== undefined &&
                  reqobj.Sector_4G !== undefined &&
                  reqobj.Carrier_4G !== undefined
                ) {
                  stateValue = reqobj.Market_4G + '.' + reqobj.eNB + '.' + reqobj.Sector_4G + '.' + reqobj.Carrier_4G
                }
              } else if (network === '5G' || network === gotoConstants.FIVEG) {
                if (
                  reqobj.Market_5G !== undefined &&
                  reqobj.gNB !== undefined &&
                  reqobj.DU !== undefined &&
                  reqobj.Sector_5G !== undefined &&
                  reqobj.Carrier_5G !== undefined
                ) {
                  stateValue =
                    reqobj.Market_5G +
                    '.' +
                    reqobj.gNB +
                    '.' +
                    reqobj.DU +
                    '.' +
                    reqobj.Sector_5G +
                    '.' +
                    reqobj.Carrier_5G
                }
              }
            }

            // Set the appropriate carrier filter key based on technology
            if (network === '4G' || network === gotoConstants.FOURG) {
              stateKey = 'mktEnbSectorCarrier'
            } else if (network === '5G' || network === gotoConstants.FIVEG) {
              stateKey = 'mktGnbDUSectorCarrier'
            }

            obj = JSON.stringify({ [stateKey]: stateValue })

            // we need a check when coming from query screen as tech could change
            const currentTech =
              parentProps?.network || parentProps?.currentView?.view?.technology || parentProps?.currentView?.technology
            if (currentTech && currentTech !== network && parentProps.setTechnology) {
              parentProps.setTechnology(network)
            }
          } else if (name === gotoConstants.QUERY) {
            // Ensure obj is always a JSON string for Query screen
            if (typeof reqobj === 'string') {
              // If reqobj is a carrier key string (e.g., "70.1.1.1"), wrap it in an object
              obj = JSON.stringify({ carrier_key: reqobj, network: network })
            } else {
              // If reqobj is already an object, stringify it
              obj = JSON.stringify(reqobj)
            }
          } else if (name === gotoConstants.MAP) {
            localStorage.setItem(gotoConstants.MAPNETWORKDETAILS, network)
            //obj = JSON.stringify({ ...reqobj, network: network })
            obj = reqobj
          } else if (name === gotoConstants.DISTANCEHISTOGRAM) {
            localStorage.setItem(gotoConstants.DISTANCEHISTOGRAMNETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            const currentTech =
              parentProps?.network || parentProps?.currentView?.view?.technology || parentProps?.currentView?.technology
            if (currentTech && currentTech !== network && parentProps.setTechnology) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          } else if (name === gotoConstants.HOME) {
            localStorage.setItem(gotoConstants.HOMENETWORKDETAILS, network)
            obj = reqobj
          } else if (name === gotoConstants.GENERICGRAPHING) {
            localStorage.setItem(gotoConstants.GENERICGRAPHINGNETWORKDETAILS, network)
            // we need a check when coming from query screen as tech could change
            const currentTech =
              parentProps?.network || parentProps?.currentView?.view?.technology || parentProps?.currentView?.technology
            if (currentTech && currentTech !== network && parentProps.setTechnology) {
              parentProps.setTechnology(network)
            }
            obj = reqobj
          }
          if (name === 'GenericGraphing' && isEcdsHomeRoute(window.location.pathname)) {
            localStorage.setItem(item, obj)
            localStorage.setItem('timeFrame', 'last2hour')
            localStorage.setItem('resolution', 'PT1M')
            dropByCacheKey(`/${name}`)
            props?.history?.push({
              pathname: `/${name}`,
              state: { [item]: obj, timeFrame: 'last2hour', resolution: 'PT1M', dontLoadDefaultView: true }
            })
          }
          if (name === gotoConstants.QUERY) {
            dropByCacheKey(`/${name}`)
            let newObj = {}
            try {
              newObj = JSON.parse(obj)
            } catch (e) {
              console.error('Error parsing obj in QUERY navigation:', e)
              newObj = { carrier_key: obj, network: network }
            }
            if (screenFlag === gotoConstants.FWAAnchorReport) {
              localStorage.setItem(item, JSON.stringify(newObj))
            } else {
              // If carrier_key not already set, compute it from the parsed object
              if (!newObj.carrier_key) {
                let carrier_key = ''
                if (network === '4G' || network === gotoConstants.FOURG) {
                  if (
                    newObj.Market_4G !== undefined &&
                    newObj.eNB !== undefined &&
                    newObj.Sector_4G !== undefined &&
                    newObj.Carrier_4G !== undefined
                  ) {
                    carrier_key = newObj.Market_4G + '.' + newObj.eNB + '.' + newObj.Sector_4G + '.' + newObj.Carrier_4G
                  }
                } else if (network === '5G' || network === gotoConstants.FIVEG) {
                  if (
                    newObj.Market_5G !== undefined &&
                    newObj.gNB !== undefined &&
                    newObj.DU !== undefined &&
                    newObj.Sector_5G !== undefined &&
                    newObj.Carrier_5G !== undefined
                  ) {
                    carrier_key =
                      newObj.Market_5G +
                      '.' +
                      newObj.gNB +
                      '.' +
                      newObj.DU +
                      '.' +
                      newObj.Sector_5G +
                      '.' +
                      newObj.Carrier_5G
                  }
                }
                newObj['carrier_key'] = carrier_key
              }
              localStorage.setItem(item, JSON.stringify(newObj))
            }
            props?.history?.push({
              pathname: `/${name}`,
              state: { [item]: JSON.stringify(newObj), dontLoadDefaultView: true }
            })
          } else {
            dropByCacheKey(`/${name}`)
            // Ensure obj is a string for localStorage
            const objToStore = typeof obj === 'string' ? obj : JSON.stringify(obj)
            localStorage.setItem(item, objToStore)

            // For Statistics screen, pass the parsed state object directly (not wrapped in item key)
            // UnifiedStatDataScreen expects: { mktEnbSectorCarrier: "..." } or { mktGnbDUSectorCarrier: "..." }
            if (name === gotoConstants.STATISTICS) {
              try {
                const stateParsed = JSON.parse(objToStore)
                props?.history?.push({
                  pathname: `/${name}`,
                  state: { ...stateParsed, dontLoadDefaultView: true }
                })
              } catch (e) {
                // Fallback to standard state format if parsing fails
                props?.history?.push({
                  pathname: `/${name}`,
                  state: { [item]: objToStore, dontLoadDefaultView: true }
                })
              }
            } else {
              props?.history?.push({
                pathname: `/${name}`,
                state: { [item]: objToStore, dontLoadDefaultView: true }
              })
            }
          }
        }
      }
    }
  }

  const resetAllFilters = useCallback(() => {
    const api =
      screenFlag && ['Statistics', 'Map'].includes(screenFlag) ? props?.api?.current?.api : gridRef?.current?.api
    if (!api) return
    api.setFilterModel(null) // reset filter
    api.resetColumnState() // reset columns (visibility, order, sort)
    const viewComponentName = parentProps?.viewComponentName ?? props?.viewComponentName
    if (viewComponentName && (parentProps?.updateView || props?.updateView)) {
      const columnState = api.getColumnState()
      const headerHeight =
        parentProps?.currentView?.view?.[viewComponentName]?.headerHeight ??
        parentProps?.userView?.headerHeight ??
        props?.headerHeight ??
        90
      if (props?.updateView) {
        props.updateView(viewComponentName, { columnState, filterOptions: {}, headerHeight })
      } else {
        parentProps.updateView(viewComponentName, { columnState, filterOptions: {}, headerHeight })
      }
    }
  }, [props?.api, screenFlag, parentProps, props])

  const autoSizeColumnsScroll = useCallback(
    (params, reset = false) => {
      const api = params.api
      if ((!api || !autoSizeScroll || !params.afterScroll) && !reset) {
        return
      }
      const allDisplayedColumns = api.getAllDisplayedVirtualColumns()?.map((col) => col.getColId())
      // get column not yet auto sized
      const columnsToAutoSize = allDisplayedColumns?.filter((column) => !autoSizedColumns.current.includes(column))
      if (columnsToAutoSize.length === 0) {
        // no new columns to auto size
        return
      }
      // save all columns we've auto sized
      autoSizedColumns.current = [...autoSizedColumns.current, ...columnsToAutoSize]
      api.autoSizeColumns(columnsToAutoSize)
    },
    [autoSizeScroll]
  )

  const getMainMenuItems = (params) => {
    const menuArray = params.defaultItems.slice(0)

    const autoSizeIndex = menuArray.indexOf('autoSizeAll')
    if (autoSizeIndex) {
      menuArray.splice(autoSizeIndex + 1, 0, {
        name: `Autosize All Columns With Scroll (${autoSizeScroll ? 'ON' : 'OFF'})`,
        action: () => {
          if (!autoSizeScroll) {
            // autosize the current columns if turning on
            params.api.autoSizeAllColumns(true)
          } else {
            // reset saved auto sized columns if turning off
            autoSizedColumns.current = []
          }
          setAutoSizeScroll(!autoSizeScroll)
        }
      })
    }

    menuArray.push('separator')
    menuArray.push({
      name: 'Header Settings',
      action: () => {
        setShowHeaderHeight(true)
      }
    })
    menuArray.push({
      name: 'Reset Grid',
      action: () => {
        resetAllFilters()
      }
    })
    if (getCookie('role') !== null && getCookie('role').toLowerCase() === 'admin') {
      //localstorage
      menuArray.unshift({
        name: 'Edit Tooltip',
        action: () => {
          setColNameSelected(params.column.colId)
          setPopup(true)
          dispatch(setShowPopup(true))
        },
        icon: '<span><i class="fa fa-edit"></i></span>'
      })
    }
    menuArray.push({
      name: 'Color Picker',
      action: () => {
        setColorPickerColumn(params.column)
        setColorPickerPosition(mousePositionRef.current)
        setOpenColorPicker(true)
      }
    })
    // Add Thematic options — only for Query screen + Florida region
    const region = parentProps?.region || props?.region || ''
    if (screenFlag === gotoConstants.QUERY && GEOLOCATION_REGION.includes(region)) {
      const columnId = params.column.colId
      if (activeThematicColumnRef.current === columnId) {
        menuArray.push({
          name: 'Remove Thematic',
          action: () => {
            handleRemoveThematic(columnId)
          }
        })
      } else {
        menuArray.push({
          name: 'Apply Thematic',
          action: () => {
            handleApplyThematic(columnId)
          }
        })
      }
    }
    return menuArray
  }

  const getAtollDataStatScreen = async (RowData) => {
    const region = window.sessionStorage.getItem('region')
    const vendor = region?.includes('MNI') ? 'MNI' : 'ECDS'
    const market_4g = RowData.Market_4G
    const market_5g = RowData.Market_5G
    const sector_4g = RowData.Sector_4G
    const sector_5g = RowData.Sector_5G
    const carrier_4g = RowData.Carrier_4G
    const carrier_5g = RowData.Carrier_5G
    const gNB = RowData.gNB
    const eNB = RowData.eNB
    const DU = RowData.DU
    parentProps?.fetchStatAtollDataRequest({
      requestBody: {
        market_4g: market_4g,
        market_5g: market_5g,
        sector_4g: sector_4g,
        sector_5g: sector_5g,
        carrier_4g: carrier_4g,
        carrier_5g: carrier_5g,
        gNB: gNB,
        eNB: eNB,
        DU: DU,
        record_Type: 'siteInfo'
      },
      urlEndpoint: API_Config[vendor].queryAtollFieldUrl
    })
  }

  const onFirstDataRendered = (params) => {
    // const allColumnIds = []
    setParams(params)
    const currentColDef = props?.columnDefs ? params.api.getColumnDefs() : {}
    if (currentColDef.length > 0) {
      setColumnDefObj(params.api.getColumnDefs())
    }
    const styles = resolveGridColumnStyles(parentProps?.currentView?.view, props.gridName, isSyncEnabled)
    if (Object.keys(styles).length > 0) {
      setColumnStylesData(styles)
      invokeColor(params, styles, params.api.getColumnDefs())
    }
    autoSizeColumns(params)

    // if (screenFlag === gotoConstants.KILLERUEHOME) {
    //   params.api.getAllColumns().forEach(function (column) {
    //     allColumnIds.push(column.colId)
    //   })
    //   params.api.autoSizeColumns(allColumnIds, true)
    // }
    setIsFirstRendered(true)

    // Set isDualListUpdate to false after grid data is loaded for ANPD Query screens
    // This ensures that subsequent manual column reordering will have the flag as false
    if (props.screen === 'AnpdQuery') {
      if (props.gridName === 'queryGrid' && parentProps?.isDualListUpdate?.current !== undefined) {
        setTimeout(() => {
          parentProps.isDualListUpdate.current = false
        }, 100) // Small delay to ensure grid is fully updated
      }
    }

    restoreColumnstate(params)
  }

  const saveFilterModel = (params) => {
    if (isUpdatingStyledDefsRef.current) return
    const restoreGuardRef = props?.restoreGuardRef || parentProps?.restoreGuardRef
    props?.filterOptionsRefresh && props?.filterOptionsRefresh(params)
    if (restoreGuardRef?.current) {
      return
    }
    if (parentProps?.isThemeGroupUpdate?.current) {
      return
    }
    if (isRestoringColumnState.current || isApplyingGridStateRef.current) {
      return
    }
    if (isFirstRendered && (parentProps?.updateView || props?.updateView) && !isRestoringColumnState.current) {
      // Debounce all column-state events (visible, moved, pinned, resized, etc.) to batch rapid user
      // interactions into a single updateView call. Without this, each rapid column toggle triggers a
      // updateView which can was leading to stale view issues
      const isColumnEvent = params?.type?.startsWith('column')
      if (isColumnEvent && !isFlushingColumnSaveRef.current) {
        isUserInteractingRef.current = true
        clearTimeout(columnSaveTimerRef.current)
        const api = params.api
        const type = params.type
        const source = params.source
        columnSaveTimerRef.current = setTimeout(() => {
          columnSaveTimerRef.current = null
          isUserInteractingRef.current = false
          // isFlushingColumnSaveRef prevents re-entry into this debounce block on the re-call
          isFlushingColumnSaveRef.current = true
          saveFilterModelRef.current?.({ api, type, source })
          isFlushingColumnSaveRef.current = false
        }, 300)
        return
      }

      const isUserInitiated = !['api', 'autosizeColumns', 'sizeColumnsToFit', 'flex', 'flexColumns'].includes(
        params.source
      )

      const columnState = params.api.getColumnState()
      const filterOptions = params.api.getFilterModel()
      const sortModel =
        typeof params.api.getSortModel === 'function'
          ? params.api.getSortModel() || []
          : buildSortModelFromColumnState(columnState)
      const viewComponentName = parentProps?.viewComponentName ?? props?.viewComponentName
      let headerHeight =
        parentProps?.currentView?.view?.[viewComponentName]?.headerHeight ?? parentProps?.userView?.headerHeight
      const filteredData = []
      params.api.forEachNodeAfterFilterAndSort((node) => {
        filteredData.push(node.data)
      })
      parentProps?.setPinnedRowsVisibility?.(filteredData)
      notifyTableStateChange(params.api, {
        columnState,
        filterModel: filterOptions,
        sortModel
      })

      if (headerHeight === 0) {
        headerHeight = 30
      }
      if (parentProps?.viewComponentName === 'viewListTable') {
        localStorage.setItem(
          parentProps?.viewComponentName,
          JSON.stringify({ columnState, filterOptions, headerHeight })
        )
      } else {
        const viewComponentName = parentProps?.viewComponentName ?? props?.viewComponentName
        if (props?.updateView) {
          props?.updateView(viewComponentName, { columnState, filterOptions, headerHeight }, false, isUserInitiated)
        } else {
          if (viewComponentName === 'queryGrid') {
            const getAdditionalColumnsCheck =
              props.screen === 'AnpdQuery' ? parentProps?.queryAdditionalColumns1 : parentProps?.queryAdditionalColumns
            const checkIfGridColChanged = columnState.map((stateCol) => stateCol.colId)
            // Only proceed if there is a change in grid columns compared to additionalColumns
            if (JSON.stringify(getAdditionalColumnsCheck) === JSON.stringify(checkIfGridColChanged)) {
              parentProps?.updateView('queryGrid', { columnState, filterOptions, headerHeight }, false, isUserInitiated)
              return false
            }
            const isDualListUpdate = parentProps?.isDualListUpdate?.current
            parentProps?.updateView('queryGrid', { columnState, filterOptions, headerHeight }, false, isUserInitiated)
            if (!isDualListUpdate) {
              const visibleColumns = columnState
                .filter(
                  (stateCol) =>
                    !stateCol.hide &&
                    stateCol.colId !== 'Type' &&
                    stateCol.colId !== 'type' &&
                    stateCol.colId !== 'class'
                )
                .map((stateCol) => stateCol.colId)
              const allGridColumns = columnState
                .filter(
                  (stateCol) => stateCol.colId !== 'Type' && stateCol.colId !== 'type' && stateCol.colId !== 'class'
                )
                .map((stateCol) => stateCol.colId)

              const isANPD = props.screen === 'AnpdQuery'
              let currentColumns = []
              if (isANPD) {
                currentColumns =
                  parentProps?.queryAdditionalColumns1 || parentProps?.currentView?.view?.setAdditionalColumns || []
              } else {
                currentColumns = parentProps?.queryAdditionalColumns || []
              }

              const updateKey = isANPD ? 'setAdditionalColumns' : 'queryAdditionalColumns'
              const currentColumnsSet = new Set(currentColumns)
              const allGridColumnsSet = new Set(allGridColumns)
              const hasNewColumns = allGridColumns.some((col) => !currentColumnsSet.has(col))
              const hasRemovedColumns = currentColumns.some((col) => !allGridColumnsSet.has(col))
              const originalVisibleOrder = currentColumns.filter((col) => visibleColumns.includes(col))
              const actualVisibleOrder = visibleColumns
              const isReordered = JSON.stringify(originalVisibleOrder) !== JSON.stringify(actualVisibleOrder)

              // Only sync when it's pure reordering (no actual columns added/removed)
              const onlyOrderChanged = !hasNewColumns && !hasRemovedColumns && isReordered

              if (onlyOrderChanged) {
                // Set isDualListUpdate to false since this is a manual grid column reorder
                if (parentProps?.isDualListUpdate?.current !== undefined && parentProps.screen === 'AnpdQuery') {
                  parentProps.isDualListUpdate.current = false
                }

                const newDualListOrder = []
                let visibleIndex = 0
                currentColumns.forEach((col) => {
                  if (visibleColumns.includes(col)) {
                    // This is a visible column - use its new position from the reordered grid
                    newDualListOrder.push(visibleColumns[visibleIndex])
                    visibleIndex++
                  } else {
                    // This is a hidden column - keep it in its relative position
                    newDualListOrder.push(col)
                  }
                })

                if (isANPD) {
                  //check if columns have any displayName associated with it if its there then get the display name and send it to parent
                  const updatedDualOrderList = []
                  newDualListOrder.forEach((element) => {
                    const y = parentProps.displayNameColsListMap.get(element)
                    if (y !== undefined) {
                      updatedDualOrderList.push(y)
                    } else {
                      updatedDualOrderList.push(element)
                    }
                  })
                  parentProps?.setAdditionalColumns && parentProps.setAdditionalColumns(updatedDualOrderList)
                  parentProps?.updateView(updateKey, updatedDualOrderList, false, isUserInitiated)
                } else {
                  // For regular query screens, just update view
                  parentProps?.updateView(updateKey, newDualListOrder, false, isUserInitiated)
                }
              } else {
                // Set isDualListUpdate to false since this is a manual grid change (columns added/removed)
                if (parentProps?.isDualListUpdate?.current !== undefined && parentProps.screen === 'AnpdQuery') {
                  parentProps.isDualListUpdate.current = false
                }

                if (props.screen === 'AnpdQuery') {
                  const visibleColumns = columnState
                    .filter(
                      (stateCol) =>
                        !stateCol.hide &&
                        stateCol.colId !== 'Type' &&
                        stateCol.colId !== 'type' &&
                        stateCol.colId !== 'class'
                    )
                    .map((stateCol) => stateCol.colId)
                  const updatedDualOrderList = []
                  visibleColumns.forEach((element) => {
                    const y = parentProps.displayNameColsListMap.get(element)
                    if (y !== undefined) {
                      updatedDualOrderList.push(y)
                    } else {
                      updatedDualOrderList.push(element)
                    }
                  })
                  parentProps?.updateView('setAdditionalColumns', updatedDualOrderList, false, isUserInitiated)
                }
              }
            } else {
              const isANPD = props.screen === 'AnpdQuery'
              const dualListOrder = isANPD
                ? parentProps?.queryAdditionalColumns1 || []
                : parentProps?.queryAdditionalColumns || []

              if (dualListOrder.length > 0) {
                const reorderedColumnState = []
                dualListOrder.forEach((colId) => {
                  const columnStateItem = columnState.find((col) => col.colId === colId)
                  if (columnStateItem) {
                    reorderedColumnState.push(columnStateItem)
                  } else {
                    // In case of ANPD Query, check if the colId is a display name that maps to an actual colId
                    if (props.screen === 'AnpdQuery') {
                      const actualColIdOfDisplayName = _.invert(Object.fromEntries(parentProps.displayNameColsListMap))[
                        colId
                      ]
                      if (actualColIdOfDisplayName) {
                        const columnStateItem = columnState.find((col) => col.colId === actualColIdOfDisplayName)
                        if (columnStateItem) {
                          reorderedColumnState.push(columnStateItem)
                        }
                      }
                    }
                  }
                })
                columnState.forEach((col) => {
                  if (!reorderedColumnState.some((item) => item.colId === col.colId)) {
                    reorderedColumnState.push(col)
                  }
                })

                parentProps?.updateView(
                  'queryGrid',
                  {
                    columnState: reorderedColumnState,
                    filterOptions,
                    headerHeight
                  },
                  false,
                  isUserInitiated
                )
              } else {
                parentProps?.updateView('queryGrid', { columnState, filterOptions, headerHeight })
              }
            }
          } else if (viewComponentName?.startsWith('queryGrid_') && props.screen === 'AnpdQuery') {
            parentProps?.updateView(
              viewComponentName,
              { columnState, filterOptions, headerHeight },
              false,
              isUserInitiated
            )
            // onNewColumnsLoaded → restoreColumnstate → state-revert loop.
            const isColumnEvent = params?.type?.startsWith('column')
            const dataSource = viewComponentName.replace('queryGrid_', '')
            if (isColumnEvent && dataSource && dataSource !== 'default') {
              const isDualListUpdate = parentProps?.isDualListUpdate?.current
              if (!isDualListUpdate) {
                const visibleColumns = columnState
                  .filter(
                    (stateCol) =>
                      !stateCol.hide &&
                      stateCol.colId !== 'Type' &&
                      stateCol.colId !== 'type' &&
                      stateCol.colId !== 'class'
                  )
                  .map((stateCol) => stateCol.colId)
                const updatedColList = []
                visibleColumns.forEach((element) => {
                  const displayName = parentProps?.displayNameColsListMap?.get(element)
                  updatedColList.push(displayName !== undefined ? displayName : element)
                })
                const existingBySource = parentProps?.currentView?.view?.setAdditionalColumnsBySource || {}
                parentProps?.updateView('setAdditionalColumnsBySource', {
                  ...existingBySource,
                  [dataSource]: updatedColList
                })
              }
            }
          } else {
            parentProps?.updateView(
              viewComponentName,
              { columnState, filterOptions, headerHeight },
              false,
              isUserInitiated
            )
          }
        }
      }
    }
    if (gotoConstants.DISTANCEHISTOGRAM === screenFlag || gotoConstants.ANPDDISTANCEHISTOGRAM === screenFlag) {
      props.updateChartData(params.api, props.selectedIds)
    }
  }

  const updateHeader = ({ headerHeight, textAlignment }) => {
    const updatedHeight = headerHeight === 0 ? 30 : headerHeight
    setTextAlignment(textAlignment)
    const headerSetting = { headerHeight: updatedHeight, textAlignment }
    localHeaderSettings.set(headerSettingsKey, headerSetting)
    setLocalHeaderSetting(headerSetting)
    const componentName = parentProps?.viewComponentName ?? props.viewComponentName
    if (props?.updateView) {
      props?.updateView(componentName, { headerHeight: updatedHeight, textAlignment })
    } else if (parentProps?.updateView) {
      parentProps?.updateView(componentName, { headerHeight: updatedHeight, textAlignment })
    }

    if (props.api && 'setGridOption' in props.api) {
      props.api.setGridOption('headerHeight', updatedHeight)
    } else {
      gridRef.current?.api?.setGridOption('headerHeight', updatedHeight)
    }
    notifyTableStateChange(props.api || gridRef.current?.api, {
      headerHeight: updatedHeight,
      textAlignment
    })
  }

  saveFilterModelRef.current = saveFilterModel
  const restoreColumnstate = (params) => {
    if (isUpdatingStyledDefsRef.current) return
    // Skip restoration while the user is actively interacting with columns or synced state is being applied.
    // A pending debounced save means the current grid state is ahead of what's persisted;
    if (isUserInteractingRef.current || isApplyingGridStateRef.current) return
    const userViewData = parentProps?.userView || props?.userView
    if (params?.api && userViewData) {
      const savedColumnState = userViewData?.columnState
      const savedFilterModel = userViewData?.filterOptions
      const savedSortModel = userViewData?.sortModel
      const isInitialRestore = !hasRestoredInitialState.current
      const hasSavedColumnState = Array.isArray(savedColumnState) && savedColumnState.length > 0
      const hasSavedFilterModel = savedFilterModel && Object.keys(savedFilterModel).length > 0
      let savedHeaderHeight = userViewData?.headerHeight
      if (typeof savedHeaderHeight === 'string') {
        savedHeaderHeight = Number(savedHeaderHeight.replace('px', ''))
      }

      const currentGridColIds = new Set(params.api.getColumnState().map((c) => c.colId))
      const savedStateForCurrentColumns =
        !isInitialRestore && Array.isArray(savedColumnState)
          ? savedColumnState.filter((c) => currentGridColIds.has(c.colId))
          : []
      const shouldGuardSaves = isInitialRestore || hasSavedColumnState || hasSavedFilterModel

      // Prevent any filter/column events from writing stale state back while we restore.
      if (shouldGuardSaves) {
        isRestoringColumnState.current = true
        isApplyingGridStateRef.current = true
      }

      if (hasSavedFilterModel) {
        const value = Object.values(savedFilterModel)[0]
        isRestoringColumnState.current = true
        if (value?.filterType === 'multi') {
          params.api.setFilterModel(savedFilterModel)
        } else if (screenFlag === gotoConstants.NOTESGRID) {
          props?.restoreFilterModel && props?.restoreFilterModel(savedFilterModel)
        } else {
          params.api.setFilterModel(convertToMultiFilter(savedFilterModel))
        }
      }

      // ─── Column-state restoration ─────────────────────────────────────────────
      if (savedColumnState !== undefined && savedColumnState.length > 0) {
        if (hasRestoredInitialState.current) {
          if (savedStateForCurrentColumns.length > 0) {
            params.api.applyColumnState({ state: savedStateForCurrentColumns, applyOrder: true })
          }
        } else {
          // Initial restoration — apply the complete saved column state.
          isRestoringColumnState.current = true
          const currentColumnIds = Array.isArray(props?.columns)
            ? props.columns
                .map((column) => (typeof column === 'string' ? column : column?.field))
                .filter((columnId) => columnId && columnId !== 'Type' && columnId !== 'type' && columnId !== 'class')
            : []
          const missingCurrentColumns = currentColumnIds.filter(
            (columnId) => !savedColumnState?.some((savedColumn) => savedColumn.colId === columnId)
          )

          if (screenFlag === gotoConstants.NOTESGRID) {
            const additonalColumns = grid3ColumnOrder.filter(
              (str) => !savedColumnState?.some((obj) => obj.colId === str)
            )
            const additionalColumnState = []
            additonalColumns?.length > 0 &&
              additonalColumns?.forEach((column) => {
                const obj = { ...agGridColumn }
                obj['colId'] = column
                additionalColumnState.push(obj)
              })
            if (additionalColumnState.length > 0) {
              params.api.applyColumnState({ state: [...savedColumnState, ...additionalColumnState], applyOrder: true })
            } else {
              params.api.applyColumnState({ state: savedColumnState, applyOrder: true })
            }
          } else if (screenFlag === gotoConstants.DISTANCEHISTOGRAM) {
            params.api.applyColumnState({ state: props?.columns, applyOrder: true })
          } else {
            const additionalColumnState = missingCurrentColumns.map((columnId) => {
              const obj = { ...agGridColumn }
              obj['colId'] = columnId
              obj['hide'] = false
              return obj
            })

            if (additionalColumnState.length > 0) {
              params.api.applyColumnState({ state: [...savedColumnState, ...additionalColumnState], applyOrder: true })
            } else {
              params.api.applyColumnState({ state: savedColumnState, applyOrder: true })
            }
          }
        }
      }

      // Clear the guards after AG Grid has finished processing column/filter events.
      if (shouldGuardSaves) {
        setTimeout(
          () => {
            isRestoringColumnState.current = false
            isApplyingGridStateRef.current = false
          },
          isInitialRestore ? (hasSavedColumnState ? 600 : 250) : 0
        )
      }

      if (isInitialRestore) {
        const sortModelToApply =
          Array.isArray(savedSortModel) && savedSortModel.length > 0
            ? savedSortModel
            : buildSortModelFromColumnState(hasSavedColumnState ? savedColumnState : [])
        if (sortModelToApply.length > 0) {
          // AG Grid v32 has no api.setSortModel; sorts are applied through column state.
          if (typeof params.api.setSortModel === 'function') {
            params.api.setSortModel(sortModelToApply)
          } else {
            params.api.applyColumnState({
              state: sortModelToApply.map((sort, index) => ({
                colId: sort.colId,
                sort: sort.sort,
                sortIndex: Number.isFinite(sort.sortIndex) ? sort.sortIndex : index
              })),
              defaultState: { sort: null }
            })
          }
        }
      }

      // Only lock the flag when the grid actually has data — if rowData is still empty
      if ((props.rowData?.length ?? 0) > 0) {
        hasRestoredInitialState.current = true
      }

      if (savedHeaderHeight) {
        params.api.updateGridOptions({ headerHeight: savedHeaderHeight })
      } else {
        params.api.updateGridOptions({
          headerHeight: localHeaderSettings.get(headerSettingsKey)?.headerHeight ?? props.headerHeight ?? 90
        })
      }
      if (userViewData?.textAlignment) {
        setTextAlignment(userViewData.textAlignment)
      }
    } else if (params.api) {
      params.api.updateGridOptions({
        headerHeight: isMarketTrendGrid
          ? 50
          : localHeaderSettings.get(headerSettingsKey)?.headerHeight ?? props.headerHeight ?? 90
      })
    }
  }

  const onRowDataChanged = (params) => {
    autoSizedColumns.current = []
    autoSizeColumnsScroll(params, true)
    // Set isDualListUpdate to false after grid data is updated for ANPD Query screens
    // This ensures that subsequent manual column reordering will have the flag as false
    if (props.screen === 'AnpdQuery') {
      if (props.gridName === 'queryGrid' && parentProps?.isDualListUpdate?.current !== undefined) {
        setTimeout(() => {
          parentProps.isDualListUpdate.current = false
        }, 100) // Small delay to ensure grid is fully updated
      }
    }
  }

  const autoSizeColumns = (params) => {
    const allColumnIds = []
    params?.api?.getAllGridColumns()?.forEach(function (column) {
      allColumnIds.push(column.getId())
    })
    if (screenFlag !== gotoConstants.HISTORICALNOTESGRID) {
      if ((gotoConstants.EVENTGRID, gotoConstants.ANPDEVENTGRID, gotoConstants.ANALYTICSGRID).includes(screenFlag)) {
        params?.api?.sizeColumnsToFit()
      } else {
        params?.api?.autoSizeColumns(allColumnIds, true)
      }
    }
  }

  // `defaultExportParams` is the pre-v27 AG Grid prop still used by callers; map it to the current CSV/Excel props
  const { defaultExportParams, defaultCsvExportParams, defaultExcelExportParams, ...agGridProps } = props
  return (
    <div
      ref={viewGridHostRef}
      id={parentProps?.viewComponentName}
      style={{ width: '100%', height: '100%' }}
      className={`${props.className ?? ''} ${stableStyles ? styleScope : ''} ${
        textAlignment === 'vertical' && screenFlag !== gotoConstants.AUTORCAGRID ? 'verticalHeader' : ''
      }`.trim()}
    >
      {headerCss && <style>{headerCss}</style>}
      {props.showQuickFilter && (
        <div className='example-header' style={{ display: 'flex' }}>
          <span>Quick Filter: </span>
          {screenFlag === gotoConstants.NOTESGRID &&
          !(window.location.href.match('anpdMap') || window.location.href.match('anpdHome')) ? (
            <input
              style={{ marginLeft: '10px' }}
              type='text'
              id='filter-text-box'
              placeholder='Filter...'
              // value={props.quickFilterText}
              onChange={(e) => props.handleQuickFilterChange(e.target.value)}
            />
          ) : (
            <input
              style={{ marginLeft: '10px' }}
              type='text'
              id='filter-text-box'
              placeholder='Filter...'
              value={quickFilterText}
              onChange={(e) => setQuickFilterText(e.target.value)}
            />
          )}
          {quickFilterText && (
            <span onClick={() => setQuickFilterText('')}>
              <svg
                fill='#000000'
                height='16px'
                width='16px'
                version='1.1'
                id='Capa_1'
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 460.775 460.775'
                xmlSpace='preserve'
                style={{ marginLeft: '-20px', marginTop: '2px' }}
              >
                <g id='SVGRepo_bgCarrier' strokeWidth='0'></g>
                <g id='SVGRepo_tracerCarrier' strokeLinecap='round' strokeLinejoin='round'></g>
                <g id='SVGRepo_iconCarrier'>
                  {' '}
                  <path d='M285.08,230.397L456.218,59.27c6.076-6.077,6.076-15.911,0-21.986L423.511,4.565c-2.913-2.911-6.866-4.55-10.992-4.55 c-4.127,0-8.08,1.639-10.993,4.55l-171.138,171.14L59.25,4.565c-2.913-2.911-6.866-4.55-10.993-4.55 c-4.126,0-8.08,1.639-10.992,4.55L4.558,37.284c-6.077,6.075-6.077,15.909,0,21.986l171.138,171.128L4.575,401.505 c-6.074,6.077-6.074,15.911,0,21.986l32.709,32.719c2.911,2.911,6.865,4.55,10.992,4.55c4.127,0,8.08-1.639,10.994-4.55 l171.117-171.12l171.118,171.12c2.913,2.911,6.866,4.55,10.993,4.55c4.128,0,8.081-1.639,10.992-4.55l32.709-32.719 c6.074-6.075,6.074-15.909,0-21.986L285.08,230.397z'></path>{' '}
                </g>
              </svg>
            </span>
          )}
          {props.children}
          {props?.showRowsSelected > 0 && (
            <div>
              <span style={{ paddingLeft: 10 }}>
                Rows Selected: <b>{props?.selectedRowsDisplay}</b>{' '}
              </span>
            </div>
          )}
          {props?.submitMessageInfo ? (
            <p style={{ display: 'inline', color: 'green', paddingLeft: 10 }}>Notes Saved Successfully</p>
          ) : props?.deleteMessageInfo ? (
            <p style={{ display: 'inline', color: 'green', paddingLeft: 10 }}>Notes Deleted Succesfully</p>
          ) : null}
          {screenFlag === gotoConstants.NOTESGRID &&
            !(window.location.href.match('anpdMap') || window.location.href.match('anpdHome')) && (
              <div style={{ marginLeft: 'auto' }}>
                <span style={{ marginLeft: '10px' }}>Jump to Page : </span>
                <input
                  style={{ marginLeft: '2px', width: '50px' }}
                  className='small-input'
                  type='text'
                  // id='filter-text-box'
                  name='pageNumber'
                  placeholder='Enter Page No...'
                  value={pageNumber}
                  onChange={(e) => {
                    const value = e.target.value
                    const pageNumber = Number(e.target.value)
                    if (pageNumber !== 0 && pageNumber !== 'NaN') props.api?.paginationGoToPage(pageNumber - 1)
                    else setPageNumber(value)
                  }}
                />
              </div>
            )}
        </div>
      )}
      <AgGridReact
        {...agGridProps}
        defaultCsvExportParams={getUniqueExportParams({ ...defaultExportParams, ...defaultCsvExportParams })}
        defaultExcelExportParams={getUniqueExportParams({ ...defaultExportParams, ...defaultExcelExportParams })}
        onVirtualColumnsChanged={autoSizeColumnsScroll}
        quickFilterText={quickFilterText}
        chartThemeOverrides={chartThemeOverrides}
        ref={props?.api ? props.api : gridRef}
        defaultColDef={defaultColDef}
        loading={props.loading}
        headerHeight={effectiveHeaderHeight}
        columnDefs={styledColumnDefs}
        rowData={rowData}
        overlayNoRowsTemplate={
          gridMessage ? `<span style="color:'#000000'; font-size:14px;">${gridMessage}</span>` : undefined
        }
        loadingOverlayComponent={'customLoadingOverlay'}
        sideBar={
          screenFlag === gotoConstants.ANALYTICSGRID
            ? document.cookie?.includes('admin')
              ? props.sideBar
              : null
            : sideBar
        }
        statusBar={
          props.gridName !== 'views' &&
          props.gridName !== 'geofences' &&
          screenFlag !== gotoConstants.KILLERUEHOME &&
          screenFlag !== gotoConstants.HOME &&
          screenFlag !== gotoConstants.REGIONSUMMARY &&
          screenFlag !== gotoConstants.EVENTGRID &&
          screenFlag !== gotoConstants.ANPDEVENTGRID &&
          screenFlag !== gotoConstants.ANALYTICSGRID &&
          screenFlag !== gotoConstants.SUBFIELDS &&
          screenFlag !== gotoConstants.ANPDSUBFIELDS &&
          screenFlag !== gotoConstants.NOTESGRID &&
          screenFlag !== gotoConstants.SITEINFO &&
          screenFlag !== gotoConstants.KPIEXPLORERGRID &&
          screenFlag !== 'query'
            ? statusBar
            : ''
        }
        suppressColumnVirtualisation={props?.suppressColumnVirtualisation ?? false}
        components={frameworkComponents}
        context={props.gridContext}
        getContextMenuItems={getContextMenuItems}
        allowDragFromColumnsToolPanel={true}
        getMainMenuItems={getMainMenuItems}
        onSortChanged={(params) => {
          props?.onSortChanged?.(params)
          saveFilterModel(params)
        }}
        onGridReady={(params) => {
          registerGridApiForE2E(props.gridName, params?.api)
          setParams(params)
          return props?.onGridReady?.(params)
        }}
        onFirstDataRendered={props?.onFirstDataRendered ?? onFirstDataRendered}
        onColumnVisible={(params) => {
          props?.onColumnVisible?.(params)
          saveFilterModel(params)
        }}
        onColumnPinned={(params) => {
          props?.onColumnPinned?.(params)
          saveFilterModel(params)
        }}
        onColumnResized={(params) => {
          props?.onColumnResized?.(params)
          saveFilterModel(params)
        }}
        onColumnMoved={(params) => {
          props?.onColumnMoved?.(params)
          saveFilterModel(params)
        }}
        onColumnRowGroupChanged={(params) => {
          props?.onColumnRowGroupChanged?.(params)
          saveFilterModel(params)
        }}
        onColumnValueChanged={(params) => {
          props?.onColumnValueChanged?.(params)
          saveFilterModel(params)
        }}
        onColumnPivotChanged={(params) => {
          props?.onColumnPivotChanged?.(params)
          saveFilterModel(params)
        }}
        tooltipShowDelay={1}
        onFilterChanged={(params) => {
          props?.onFilterChanged?.(params)
          saveFilterModel(params)
        }}
        onRowDataUpdated={screenFlag !== gotoConstants.ANALYTICSGRID ? onRowDataChanged : null}
        onNewColumnsLoaded={props?.restoreColumnState ?? restoreColumnstate}
        // onFirstDataRendered={restoreColumnstate}
        enableCharts={true}
        chartToolPanelsDef={chartToolPanelsDef}
        enableRangeSelection={screenFlag === 'query' ? false : true}
        maintainColumnOrder={true}
        columnMenu='legacy'
        onPaginationChanged={(params) => {
          setPageNumber(params.api.paginationGetCurrentPage() + 1)
          props.onPaginationChanged && props.onPaginationChanged(params)
        }}
        initialGroupOrderComparator={props?.initialGroupOrderComparator}
      />
      {showPopup ? <AdminTooltipScreenLayout screen={''} colName={colNameSelected} showPopup={showPopup} /> : null}
      <HeaderHeightDialog
        isOpen={showHeaderHeight}
        setIsOpen={setShowHeaderHeight}
        updateHeader={updateHeader}
        headerHeight={effectiveHeaderHeight}
        alignment={effectiveTextAlignment}
      />
      {openColorPicker && (
        <>
          <ColorPicker
            column={colorPickerColumn}
            position={colorPickerPosition}
            onClose={() => setOpenColorPicker(false)}
            onApply={handleColorApply}
            onApplyForText={handleColorApplyForText}
            gridName={props.gridName}
          />
        </>
      )}
      {modalOpen && (
        <PRBChartModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          chartData={prbChartData}
          carrierKey={carrierKey}
        />
      )}
      {modalOpenNotes && (
        <AddNotesModal
          open={modalOpenNotes}
          onClose={() => setModalOpenNotes(false)}
          onSave={saveNotes}
          // chartData={prbChartData}
          // carrierKey={carrierKey}
        />
      )}
      {kpiTrendModalOpen && (
        <KPITrendChart
          isOpen={kpiTrendModalOpen}
          onClose={() => setKpiTrendModalOpen(false)}
          chartData={kpiTrendChartData}
          kpiName={kpiName}
          carrierKey={carrierKey}
        />
      )}
    </div>
  )
}

AgGridWrapper.propTypes = {
  screen: PropTypes.string,
  parentProps: PropTypes.object,
  api: PropTypes.object,
  columnDefs: PropTypes.array,
  columns: PropTypes.array,
  setPopupData: PropTypes.func,
  groupENBsBy: PropTypes.string,
  headerHeight: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  rowData: PropTypes.array,
  gridName: PropTypes.string,
  onGridReady: PropTypes.func,
  defaultExportParams: PropTypes.object,
  headerCheckbox: PropTypes.func,
  isFirstColumn: PropTypes.func,
  pasteMaxLimitValidation: PropTypes.func,
  updateItems: PropTypes.func,
  removeCarrierKeyFromNotes: PropTypes.func,
  includeSelectedCKGrid3: PropTypes.array,
  copyNotesExpiryRow: PropTypes.func,
  carrierKeySelectionIE: PropTypes.func,
  excludeSelectedCKGrid3: PropTypes.array,
  tooltip: PropTypes.object,
  getChartImage: PropTypes.func,
  btnclick: PropTypes.func,
  dataSourceFromFilter: PropTypes.string,
  bulkExport: PropTypes.func,
  carrierKeyPolygon: PropTypes.object,
  loading: PropTypes.bool,
  onPaginationChanged: PropTypes.func,
  onSortChanged: PropTypes.func,
  sideBar: PropTypes.object,
  showAlarmFilter: PropTypes.bool,
  showRowsSelected: PropTypes.bool,
  selectedRowsDisplay: PropTypes.string,
  submitMessageInfo: PropTypes.bool,
  deleteMessageInfo: PropTypes.bool,
  showQuickFilter: PropTypes.bool,
  handleQuickFilterChange: PropTypes.func,
  viewComponentName: PropTypes.string,
  updateView: PropTypes.func,
  history: PropTypes.object,
  isDistHistoView: PropTypes.bool,
  screenName: PropTypes.string,
  vendor: PropTypes.string,
  isStatScreenView: PropTypes.bool,
  autoSize: PropTypes.bool,
  isGoToUeEnable: PropTypes.bool,
  getMenuList: PropTypes.oneOfType([PropTypes.func, PropTypes.any]),
  defaultMessage: PropTypes.string,
  removeCarrierKeyFromAlarmGrid: PropTypes.func
}

export default withRouter(AgGridWrapper)
