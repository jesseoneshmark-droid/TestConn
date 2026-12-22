import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useDidCache, dropByCacheKey } from 'react-router-cache-route'
import { useLocation } from 'react-router-dom'
import { Model, TabNode, Layout, Action, Actions } from 'flexlayout-react'
import { json } from './unifiedLayout'
import UnifiedFilters from './UnifiedFilters'
import StatDataGrid from './StatDataGrid'
import StatChartJS from './StatChartJS'
import AdditionalColumns from './AdditionalColumns'
import SaveView from 'components/UserView/SaveView2'
import LoadView from 'components/UserView/LoadView2'
import { useUnifiedStatData } from './useUnifiedStatData'
import { useFetchStatKPINames } from './useFetchStatKPINames'
import { getCookie } from 'Utils/http_utils'
import { region_config } from 'config/RegionConfig'
import { ErrorBoundary } from 'components/ErrorBoundary/ErrorBoundary'
import { ErrorFallback } from 'components/ErrorBoundary/ErrorFallback'
import type { IRootState } from 'App'
import type { Vendor, View } from 'components/UserView/UserViews'
import { SETSHOWATOLL } from 'store/actions/ActionTypes'
import { DialogCloseButton, DialogContent, DialogPortal, DialogRoot, DialogTitle, Overlay } from 'components/ui/Dialog'
import StatAtollDataGrid from './StatAtollDataGrid'
import { useInterval } from 'Utils/useInterval'
import 'flexlayout-react/style/light.css'
import '../../App.css'

export interface StatView {
  clientSelectedKPIs?: string[]
  clientSelectedKPIs4G?: string[]
  clientSelectedKPIs5G?: string[]
  layout?: any
  selectedChartKPIs?: string[]
  selectedChartKPIs4G?: string[]
  selectedChartKPIs5G?: string[]
  setGroupENBsBy?: string
  setGroupGNBsBy?: string
  setMktEnbSectorCarrier?: string
  setMktGnbDUSectorCarrier?: string
  selectedMarkets4G?: number[]
  selectedMarkets5G?: number[]
  selectedMarkets?: number[]
  setSelectedDays?: string[]
  setSelectedGroupTimeBy?: string
  setSelectedHours?: string[]
  setTimeInterval?: [string, string]
  maxRecords?: string
  setSelectedTimeFrame?: string
  chartType?: string
  viewListTable?: any
  statScreenProfile?: {
    columnState: any[]
    filterOptions: any
    headerHeight: number
  }
  setHourTimeInterval: string
  fwaData: boolean
  Zoom?: boolean
  isNewStatisticsBeta?: boolean
}

interface UnifiedStatDataScreenProps {
  technology: '4G' | '5G'
  setTechnology?: (newTech: '4G' | '5G') => void
  region: string
  vendor: Vendor
  saveView: (newView: View) => void
  currentView: View<StatView>
  isViewLoaded: boolean
  userViews: View[]
  updateViews: (updatedView: View) => void
  updateView: <K extends keyof StatView>(componentName: K, settings: StatView[K]) => void
  screenName: string
  fwaData: boolean
  resetUserView: () => void
  showRefresh: boolean
  selectedDefaultMarkets: number[]
}

const getKpiNames = (value: string[] | { kpis?: string[]; kpisFwa?: string[] } | undefined) =>
  Array.isArray(value) ? value : value?.kpisFwa ?? value?.kpis ?? []

// Icon factory for FlexLayout tabs
function iconFactory(node: TabNode) {
  const icons: Record<string, string> = {
    unified_filters: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAAA+0lEQVRIie2TPQrCQBSEP38q0VI7j2AhnsJC8B5aeIKYWguvIVp4BDsLCR5BMDeIpQqxyARiMHFXk86BJby3M9/bDSz89UGVVB0Wza0WBLTSjugmW4vMVpmdibkLXBUYGfiH8l6VNdJMoQvQzPE1gLO8M1M4QA3wFFzk+JbyeMpYaQA8gDvQf7PfA27yDGzhsVY64TF1wipw0N7qWzhAC/AFmiT6U/V8eX7SWLAg0QvUG/8KjxXy+srTdaZKf8llDXCAE9AxDdj8ogaw1/6p6AGu4G19nSIHuIn+nugmxgrfrHUGPFRtpTR8A9Qz4HNbeJ5KhVM2PDkgE/4Ej6NcYHjvNJIAAAAASUVORK5CYII=',
    '4g_kpi_selection': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAAATklEQVRYhWNgGAWjYKQDRjT+fzLM+MnAwMBBon64vUxkWEhVwIJDHD1kYOA/AXli9cPBgIfAqANGHTDqgFEHjDpg1AGjDhhtEY2CUTAKACE/CCpeabtjAAAAAElFTkSuQmCC',
    '5g_kpi_selection': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAAATklEQVRYhWNgGAWjYKQDRjT+fzLM+MnAwMBBon64vUxkWEhVwIJDHD1kYOA/AXli9cPBgIfAqANGHTDqgFEHjDpg1AGjDhhtEY2CUTAKACE/CCpeabtjAAAAAElFTkSuQmCC',
    'userviews': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAAA2UlEQVRIie2VTQ6CMBBGH8YzVD2HpyBewmN4PsEVnEI4hK5w0wl1aAu2JGx8ySSdMszMl/7Bnx+5AD0wJFoHlLECXUZysWesgASlMvl/l5FsEftIJ6uwmYIiMd9E+WYKBOmoUL4mqHiuwBLezvgEXGPBuedgwlprYIAaaOw4iFYQ8g/WfxC+MqrUAi/P98F236i52UXWu8P1TSRu8MR4O47RMnauESWNXuReFfLZcUHx4LkomX8TbjbWEFYs8yb1znETCa3t/OzM5eanIqz0npvcxTBu06+d8wEAqHKxw3+GLQAAAABJRU5ErkJggg==',
  }

  const id = node.getId()
  if (icons[id]) {
    return (
      <span>
        <img 
          alt={`${id}Icon`} 
          style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }} 
          src={icons[id]} 
        />
      </span>
    )
  }
  return null
}

const REMOVED_TAB_IDS = new Set(['chart_config'])

const collectTabComponents = (node: any, acc: string[] = []): string[] => {
  if (Array.isArray(node)) {
    node.forEach((child) => collectTabComponents(child, acc))
  } else if (node && typeof node === 'object') {
    if (node.type === 'tab' && node.component) acc.push(node.component)
    collectTabComponents(node.children, acc)
  }
  return acc
}

const UNIFIED_TAB_COMPONENTS = new Set(collectTabComponents([json.layout, json.borders]))

const removeDeprecatedTabs = (node: any): any => {
  if (!node || typeof node !== 'object' || !Array.isArray(node.children)) return node
  return { ...node, children: node.children.filter((child: any) => !REMOVED_TAB_IDS.has(child?.id)).map(removeDeprecatedTabs) }
}

// Legacy Statistics layouts reference old tab components, so only restore layouts built from unified-screen tabs.
// Older saves could merge the legacy layout into the unified one, so the isNewStatisticsBeta flag alone isn't enough.
const createModel = (view?: StatView) => {
  const layout = view?.layout
  if (view?.isNewStatisticsBeta && layout?.layout) {
    try {
      const cleanedLayout = removeDeprecatedTabs(layout.layout)
      const cleanedBorders = (layout.borders ?? []).map((border: any) => {
        if (!Array.isArray(border?.children)) return border
        const selectedId = border.children[border.selected]?.id
        const children = border.children.filter((tab: any) => !REMOVED_TAB_IDS.has(tab?.id))
        return { ...border, children, selected: children.findIndex((tab: any) => tab?.id === selectedId) }
      })
      const components = collectTabComponents([cleanedLayout, cleanedBorders])
      if (!components.length || components.some((component) => !UNIFIED_TAB_COMPONENTS.has(component))) {
        return Model.fromJson(json)
      }
      const model = Model.fromJson({ ...layout, layout: cleanedLayout, borders: cleanedBorders })
      // Saved layouts may have the Filters border collapsed; selectTab toggles, so only select when hidden
      const filtersBorder = model.getNodeById('unified_filters')?.getParent() as any
      if (filtersBorder?.getSelectedNode?.()?.getId() !== 'unified_filters') {
        model.doAction(Actions.selectTab('unified_filters'))
      }
      return model
    } catch (e) {
      console.error('Invalid saved layout, falling back to default:', e)
    }
  }
  return Model.fromJson(json)
}

const UnifiedStatDataScreen: React.FC<UnifiedStatDataScreenProps> = ({
  region,
  vendor,
  saveView,
  currentView,
  isViewLoaded,
  userViews,
  updateView,
  updateViews,
  screenName,
  fwaData,
  resetUserView,
  showRefresh,
  technology,
  setTechnology,
  selectedDefaultMarkets
}) => {
  const dispatch = useDispatch()
  const location = useLocation()
  const incomingNavProcessedRef = useRef(false)
  const lastIncomingNavSignatureRef = useRef('')
  const layoutRef = useRef<any>(null)
  const [model, setModel] = useState(() => createModel(currentView?.view))
  const [isMaximized, setIsMaximized] = useState(false)
  const [maximizedIndex, setMaximizedIndex] = useState(0)
  
  // Use refs for modal state to prevent unnecessary re-renders
  const [showKpiModal, setShowKpiModal] = useState(false)
  const [selectedKpiTechnology, setSelectedKpiTechnology] = useState<'4G' | '5G'>('4G')
  const modalStateRef = useRef({ showKpiModal: false, selectedKpiTechnology: '4G' as '4G' | '5G' })
  const noopSetShowChartWarning = useCallback(() => {
    // Unified view does not show chart warning banners.
  }, [])
  
  // Track previous vendor to detect changes and reset UI state
  const prevVendorRef = useRef<Vendor>(vendor)
  const prevRegionRef = useRef(region)
  const prevTechnologyRef = useRef(technology)
  const showAtoll = useSelector((state: IRootState) => state.StatReducer.showAtoll)

  // Update ref when state changes
  useEffect(() => {
    modalStateRef.current = { showKpiModal, selectedKpiTechnology }
  }, [showKpiModal, selectedKpiTechnology])

  // Stable callback function for modal operations
  const closeKpiModal = useCallback(() => {
    setShowKpiModal(false)
  }, [])

  const { showPopup } = useSelector((state: IRootState) => state.UserReducer)
  const timezone = region_config[region]?.timeZone
  const username = getCookie('usernameHeader')

  // Initialize unified data hook
  const {
    filterState,
    updateFilterState,
    validationMessages,
    statGridData4G,
    isStatGridDataLoading4G,
    isStatGridDataError4G,
    statGridData5G,
    isStatGridDataLoading5G,
    isStatGridDataError5G,
    handleSubmit,
    handleClear
  } = useUnifiedStatData({ vendor, region, timezone, username })

  // Fetch KPI names for both technologies
  const { statKPINames: statKPINames4G, isStatKPINamesLoading: isLoading4GKPIs } = useFetchStatKPINames({ 
    vendor, 
    network: '4G', 
    region, 
    timezone, 
    username, 
    fwa: filterState.common.fwaData 
  })
  
  const { statKPINames: statKPINames5G, isStatKPINamesLoading: isLoading5GKPIs } = useFetchStatKPINames({ 
    vendor, 
    network: '5G', 
    region, 
    timezone, 
    username, 
    fwa: filterState.common.fwaData 
  })

  const statKPINames4GList = useMemo(() => getKpiNames(statKPINames4G), [statKPINames4G])
  const statKPINames5GList = useMemo(() => getKpiNames(statKPINames5G), [statKPINames5G])

  // No auto-initialization of chart KPIs - users must select them manually

  useDidCache(() => {
    if (currentView.refresh !== 'norefresh') {
      dropByCacheKey('/Statistics')
    }
  })

  // Auto-refresh logic using useInterval hook (same pattern as Statistics screen)
  let delay: number | null = null
  if (currentView.refresh === 'twomin') {
    delay = 120000
  } else if (currentView.refresh === '5min') {
    delay = 300000
  }

  // Cumulative minutes added to startDate across auto-refresh ticks
  const refreshOffsetMinutesRef = useRef(0)

  useEffect(() => {
    if (currentView.refresh === 'norefresh') {
      refreshOffsetMinutesRef.current = 0
    }
  }, [currentView.refresh])

  useInterval(() => {
    if (delay === null) return
    refreshOffsetMinutesRef.current += delay / 60000
    handleSubmit({ refreshOffsetMinutes: refreshOffsetMinutesRef.current })
  }, delay)

  // Home chart Go To keys are consumed via route state here; leaving them would leak into Query/Map/GenericGraphing later
  useEffect(() => {
    window.localStorage.removeItem('chartGotoNetwork')
    window.localStorage.removeItem('chartGotoMarket')
    window.localStorage.removeItem('kpiQueryDrillDown')
    window.localStorage.removeItem('kpiQueryDrillDownMkt')
    window.localStorage.removeItem('chartGotoTimestamp')
  }, [location.key])

  useEffect(() => {
    if (prevVendorRef.current !== vendor) {
      setShowKpiModal(false)
      setSelectedKpiTechnology('4G')
      modalStateRef.current = { showKpiModal: false, selectedKpiTechnology: '4G' }
      setIsMaximized(false)
      setMaximizedIndex(0)
      setModel(Model.fromJson(json))
      prevVendorRef.current = vendor
    }
  }, [vendor])

  // Rebuild only on view switch; rebuilding on every layout update would reset tab state while editing
  const appliedViewNameRef = useRef(currentView?.viewname)
  useEffect(() => {
    if (!isViewLoaded || currentView?.viewname === appliedViewNameRef.current) return
    appliedViewNameRef.current = currentView?.viewname
    setIsMaximized(false)
    setMaximizedIndex(0)
    setModel(createModel(currentView?.view))
  }, [isViewLoaded, currentView?.viewname, currentView?.view?.layout])

  useEffect(() => {
    const hasRegionOrNetworkChanged = prevRegionRef.current !== region || prevTechnologyRef.current !== technology
    const isCurrentRegionMni = region.toUpperCase().endsWith('MNI')
    const wasPrevRegionMni = prevRegionRef.current.toUpperCase().endsWith('MNI')

    if (hasRegionOrNetworkChanged && vendor === 'MNI' && (!isCurrentRegionMni || (!wasPrevRegionMni && isCurrentRegionMni))) {
      updateFilterState((prev) => ({
        ...prev,
        '4G': { ...prev['4G'], clientSelectedKPIs: [], selectedChartKPIs: [] },
        '5G': { ...prev['5G'], clientSelectedKPIs: [], selectedChartKPIs: [] }
      }))
      updateView('clientSelectedKPIs4G', [])
      updateView('clientSelectedKPIs5G', [])
      updateView('selectedChartKPIs4G', [])
      updateView('selectedChartKPIs5G', [])
    }

    prevRegionRef.current = region
    prevTechnologyRef.current = technology
  }, [region, technology, vendor, filterState, updateFilterState, updateView])

  // Handle maximized layout state
  useEffect(() => {
    if (showPopup && isMaximized && layoutRef.current) {
      const data =
        layoutRef.current.currentDocument?.getElementsByClassName?.('flexlayout__tab') ||
        layoutRef.current.domRoot?.getElementsByClassName?.('flexlayout__tab')
      if (data) {
        for (let i = 0; i < data.length; i++) {
          const el = data[i] as HTMLElement
          if (el?.style?.zIndex && maximizedIndex !== i) {
            setMaximizedIndex(i)
            el.style.zIndex = 'unset'
          }
        }
      }
    } else if (maximizedIndex > 0 && layoutRef.current) {
      const tabs =
        layoutRef.current.currentDocument?.getElementsByClassName?.('flexlayout__tab') ||
        layoutRef.current.domRoot?.getElementsByClassName?.('flexlayout__tab')
      const tab = tabs?.[maximizedIndex] as HTMLElement
      if (tab?.style) {
        tab.style.zIndex = '1000'
        setMaximizedIndex(0)
      }
    }
  }, [isMaximized, maximizedIndex, showPopup])

  // Sync the local 'fwa' state whenever the source data changes
  useEffect(() => {
    const newValue = currentView?.view?.fwaData || false
    // Only update if the value has actually changed to prevent unnecessary re-renders
    if (filterState.common.fwaData !== newValue) {
      updateFilterState((prev) => ({
        ...prev,
        common: {
          ...prev.common,
          fwaData: newValue
        }
      }))
    }
  }, [currentView?.view?.fwaData])

  // Track when fwaData changes so we can filter KPIs once new KPI list arrives
  const prevFwaDataRef = useRef<boolean>(filterState.common.fwaData)
  const pendingFwaKpiFilterRef = useRef<boolean>(false)

  useEffect(() => {
    if (prevFwaDataRef.current !== filterState.common.fwaData) {
      prevFwaDataRef.current = filterState.common.fwaData
      pendingFwaKpiFilterRef.current = true
    }
  }, [filterState.common.fwaData])

  // When KPI names update after a fwaData toggle, filter selected KPIs to match the new list
  useEffect(() => {
    if (!pendingFwaKpiFilterRef.current) return
    // Only proceed once at least one KPI list has loaded
    if (!statKPINames4G && !statKPINames5G) return

    pendingFwaKpiFilterRef.current = false

    const kpiList4G = statKPINames4GList
    const kpiList5G = statKPINames5GList

    const filtered4G = kpiList4G.length > 0
      ? filterState['4G'].clientSelectedKPIs.filter(kpi => kpiList4G.includes(kpi))
      : []
    const filtered5G = kpiList5G.length > 0
      ? filterState['5G'].clientSelectedKPIs.filter(kpi => kpiList5G.includes(kpi))
      : []

    const filteredChartKPIs4G = filterState['4G'].selectedChartKPIs.filter(kpi => filtered4G.includes(kpi))
    const filteredChartKPIs5G = filterState['5G'].selectedChartKPIs.filter(kpi => filtered5G.includes(kpi))

    updateFilterState((prev) => ({
      ...prev,
      '4G': { ...prev['4G'], clientSelectedKPIs: filtered4G, selectedChartKPIs: filteredChartKPIs4G },
      '5G': { ...prev['5G'], clientSelectedKPIs: filtered5G, selectedChartKPIs: filteredChartKPIs5G }
    }))

    // Keep view in sync
    updateView('clientSelectedKPIs4G', filtered4G)
    updateView('clientSelectedKPIs5G', filtered5G)
    updateView('selectedChartKPIs4G', filteredChartKPIs4G)
    updateView('selectedChartKPIs5G', filteredChartKPIs5G)
  }, [statKPINames4G, statKPINames5G])

  // Callback to open KPI selection modal from UnifiedFilters
  const handleOpenKpiSelection = useCallback((technology: '4G' | '5G') => {
    setSelectedKpiTechnology(technology)
    setShowKpiModal(true)
  }, [])

  // Layout action handler
  const onLayoutAction = useCallback((action: Action) => {
    if (action.type === 'FlexLayout_SelectTab') {
      if (action.data.tabNode === '4g_kpi_selection') {
        setSelectedKpiTechnology('4G')
        setShowKpiModal(true)
        // Prevent the tab from actually being selected, keep unified_filters selected
        return { type: 'FlexLayout_SelectTab', data: { tabNode: 'unified_filters' } }
      }
      if (action.data.tabNode === '5g_kpi_selection') {
        setSelectedKpiTechnology('5G')
        setShowKpiModal(true)
        // Prevent the tab from actually being selected, keep unified_filters selected
        return { type: 'FlexLayout_SelectTab', data: { tabNode: 'unified_filters' } }
      }
    }
    return action
  }, [])

  // Create stable references for chart rendering to prevent unnecessary re-renders
  const chartDataRef = useRef({
    statGridData4G,
    statGridData5G,
    selectedChartKPIs4G: filterState['4G'].selectedChartKPIs,
    selectedChartKPIs5G: filterState['5G'].selectedChartKPIs,
    chartType: currentView.view.chartType ?? 'allKpis',
    currentView,
    region
  })

  // Only update chart data when actual data changes (not on tab switches)
  const selectedChartKPIs4G = filterState['4G'].selectedChartKPIs
  const selectedChartKPIs5G = filterState['5G'].selectedChartKPIs
  const chartType = currentView.view.chartType ?? 'allKpis'
  const chartViewState = useMemo(
    () => ({
      view: {
        selectedChartKPIs4G,
        selectedChartKPIs5G,
        selectedChartKPIs: currentView?.view?.selectedChartKPIs || []
      }
    }),
    [selectedChartKPIs4G, selectedChartKPIs5G, currentView?.view?.selectedChartKPIs]
  )

  const handleGetData = useCallback(async () => {
    await handleSubmit()

    model.doAction(Actions.selectTab('#4g_grid'))
    model.doAction(Actions.selectTab('#5g_grid'))
  }, [handleSubmit, model])
  
  useEffect(() => {
    chartDataRef.current = {
      statGridData4G,
      statGridData5G,
      selectedChartKPIs4G,
      selectedChartKPIs5G,
      chartType,
      currentView,
      region
    }
  }, [
    statGridData4G,
    statGridData5G,
    selectedChartKPIs4G,
    selectedChartKPIs5G,
    chartType,
    currentView,
    region
  ])

  // Stable chart component factories
  const Chart4GComponent = useCallback(() => (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
      <StatChartJS
        key={`4G-chart-${region}-${selectedChartKPIs4G.join(',')}-${statGridData4G ? 'data' : 'nodata'}`}
        statGridData={statGridData4G}
        chartType={chartType}
        currentView={chartViewState}
        chartKPIs={selectedChartKPIs4G}
        setShowChartWarning={noopSetShowChartWarning}
        highlightedRowIndex={null}
      />
    </ErrorBoundary>
  ), [resetUserView, statGridData4G, selectedChartKPIs4G, chartType, chartViewState, noopSetShowChartWarning, region])

  const Chart5GComponent = useCallback(() => (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
      <StatChartJS
        key={`5G-chart-${region}-${selectedChartKPIs5G.join(',')}-${statGridData5G ? 'data' : 'nodata'}`}
        statGridData={statGridData5G}
        chartType={chartType}
        currentView={chartViewState}
        chartKPIs={selectedChartKPIs5G}
        setShowChartWarning={noopSetShowChartWarning}
        highlightedRowIndex={null}
      />
    </ErrorBoundary>
  ), [resetUserView, statGridData5G, selectedChartKPIs5G, chartType, chartViewState, noopSetShowChartWarning, region])
  const closeSidePanel = useCallback(() => {
    const config = model.toJson()
    if (config.borders?.[0]) {
      config.borders[0].selected = -1
      setModel(Model.fromJson(config))
    }
  }, [model])

  // Get layout for saving views
  const getLayout = useCallback(() => {
    const config = model.toJson()
    if (config.borders?.[0]) {
      config.borders[0].selected = -1
    }
    return config
  }, [model])

  // Create refs for values that shouldn't trigger factory re-renders
  const latestValuesRef = useRef({
    filterState,
    currentView,
    isViewLoaded,
    validationMessages
  })

  // Assigned during render so the FlexLayout factory never reads the previous render's view/filters
  latestValuesRef.current = {
    filterState,
    currentView,
    isViewLoaded,
    validationMessages
  }

  const handleHideModal = () => {
      dispatch({ type: SETSHOWATOLL, payload: false })
  }
  // Component factory for FlexLayout - optimized to prevent chart re-renders
  const factory = useCallback(
    (node: TabNode) => {
      const component = node.getComponent()
      const maximized = !!node.getModel().getMaximizedTabset()
      
      // Schedule state update to avoid setState during render
      if (maximized !== isMaximized) {
        requestAnimationFrame(() => {
          try {
            setIsMaximized(maximized)
          } catch (error) {
            // Ignore error
          }
        })
      }

      switch (component) {
        case 'unified_filters':
          return (
            <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
              <UnifiedFilters
                filterState={latestValuesRef.current.filterState}
                onFilterChange={updateFilterState}
                onSubmit={handleGetData}
                onClear={handleClear}
                currentView={latestValuesRef.current.currentView}
                updateView={updateView}
                isViewLoaded={latestValuesRef.current.isViewLoaded}
                onOpenKpiSelection={handleOpenKpiSelection}
                selectedDefaultMarkets={selectedDefaultMarkets}
                region={region}
              />
            </ErrorBoundary>
          )

        case '4G_Grid':
          return (
            <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
              <StatDataGrid
                key={`4G-${region}-${latestValuesRef.current.currentView.viewname || ''}-${String(latestValuesRef.current.isViewLoaded)}`}
                isStatGridDataError={isStatGridDataError4G}
                vendor={vendor}
                network="4G"
                viewComponentName="statScreenProfile4G"
                statGridData={statGridData4G || undefined}
                isStatGridDataLoading={isStatGridDataLoading4G}
                groupENBsBy={latestValuesRef.current.filterState['4G'].groupENBsBy}
                refreshFormat={currentView.refresh}
                updateView={updateView as any}
                currentView={currentView}
                setTechnology={setTechnology}
                onNavigate={(technology: string, carrierKey: string) => {
                  // Pass navigation event up to parent so it can handle routing
                  // with proper technology context
                  if (window.sessionStorage) {
                    window.sessionStorage.setItem('StatNetworkDetails', technology)
                  }
                }}
              />
            </ErrorBoundary>
          )

        case '5G_Grid':
          return (
            <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
              <StatDataGrid
                key={`5G-${region}-${latestValuesRef.current.currentView.viewname || ''}-${String(latestValuesRef.current.isViewLoaded)}`}
                isStatGridDataError={isStatGridDataError5G}
                vendor={vendor}
                network="5G"
                viewComponentName="statScreenProfile5G"
                statGridData={statGridData5G || undefined}
                isStatGridDataLoading={isStatGridDataLoading5G}
                groupENBsBy={latestValuesRef.current.filterState['5G'].groupGNBsBy}
                refreshFormat={currentView.refresh}
                updateView={updateView as any}
                currentView={currentView}
                setTechnology={setTechnology}
                onNavigate={(technology: string, carrierKey: string) => {
                  // Pass navigation event up to parent so it can handle routing
                  // with proper technology context
                  if (window.sessionStorage) {
                    window.sessionStorage.setItem('StatNetworkDetails', technology)
                  }
                }}
              />
            </ErrorBoundary>
          )

        case '4G_Charts':
          return Chart4GComponent()

        case '5G_Charts':
          return Chart5GComponent()

        case '4g_kpi_selection':
          return (
            <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
              <div className="p-4 h-full">
                <div className="border rounded-lg p-4 bg-blue-50 border-blue-200">
                  <h3 className="text-lg font-semibold text-blue-600 mb-4">4G KPI Selection</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    KPIs Selected: {latestValuesRef.current.filterState['4G'].clientSelectedKPIs.length}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    Available KPIs: {isLoading4GKPIs ? 'Loading...' : statKPINames4GList.length}
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    {isLoading4GKPIs 
                      ? 'Loading 4G KPIs...' 
                      : statKPINames4GList.length === 0
                        ? 'No 4G KPIs available'
                        : 'Click the button below to open the KPI selection modal.'
                    }
                  </p>
                  
                  {/* Manual modal trigger button */}
                  <button
                    onClick={() => {
                      setSelectedKpiTechnology('4G')
                      setShowKpiModal(true)
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mr-2"
                    disabled={isLoading4GKPIs}
                  >
                    {isLoading4GKPIs ? 'Loading...' : 'Open 4G KPI Selection'}
                  </button>
                </div>
              </div>
            </ErrorBoundary>
          )

        case '5g_kpi_selection':
          return (
            <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
              <div className="p-4 h-full">
                <div className="border rounded-lg p-4 bg-green-50 border-green-200">
                  <h3 className="text-lg font-semibold text-green-600 mb-4">5G KPI Selection</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    KPIs Selected: {latestValuesRef.current.filterState['5G'].clientSelectedKPIs.length}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    Available KPIs: {isLoading5GKPIs ? 'Loading...' : statKPINames5GList.length}
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    {isLoading5GKPIs 
                      ? 'Loading 5G KPIs...' 
                      : statKPINames5GList.length === 0
                        ? 'No 5G KPIs available'
                        : 'Click the button below to open the KPI selection modal.'
                    }
                  </p>
                  
                  {/* Manual modal trigger button */}
                  <button
                    onClick={() => {
                      setSelectedKpiTechnology('5G')
                      setShowKpiModal(true)
                    }}
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 mr-2"
                    disabled={isLoading5GKPIs}
                  >
                    {isLoading5GKPIs ? 'Loading...' : 'Open 5G KPI Selection'}
                  </button>

                </div>
              </div>
            </ErrorBoundary>
          )

        case 'userviews':
          return (
            <ErrorBoundary FallbackComponent={ErrorFallback} onReset={resetUserView}>
              <div style={{ height: '100%', textAlign: 'center', padding: '5px', overflowY: 'auto' }}>
                <SaveView
                  setTechnology={() => {
                    // No-op for unified view
                  }}
                  screen={screenName}
                  region={region}
                  technology={technology} // changing this to technology prop to ensure it reflects the correct network if we navigate to other screens
                  showRefresh={showRefresh}
                  refreshOptions={[
                    { label: '2 min', value: 'twomin', disabled: false },
                    { label: '5 min', value: '5min', disabled: false },
                    { label: 'no refresh', value: 'norefresh', disabled: false }
                  ]}
                  getLayout={getLayout}
                  updateView={updateView}
                  saveView={saveView}
                  updateViews={updateViews}
                  vendor={vendor}
                  currentView={latestValuesRef.current.currentView}
                  closeSidePanel={closeSidePanel}
                  viewsList={userViews}
                  originalLayout={json}
                  fwaData={fwaData}
                  isStatsScreen={false}
                />
                <LoadView
                  parentProps={{
                    viewComponentName: 'viewListTable',
                    updateView: updateView,
                    userView: latestValuesRef.current.currentView?.view?.viewListTable
                  }}
                  currentView={latestValuesRef.current.currentView}
                  screen={screenName}
                  region={region}
                  technology={technology}
                  loadView={saveView}
                  vendor={vendor}
                  userViews={userViews}
                  updateViews={updateViews}
                  screenName="home"
                  closeSidePanel={closeSidePanel}
                  isStatScreenView={true}
                  isStatsScreen={false}
                />
              </div>
            </ErrorBoundary>
          )

        default:
          return null
      }
    },
    [
      // Only include dependencies that are essential and don't change on tab switches
      isMaximized,
      // Grid dependencies (only affect grids, not charts)
      statGridData4G,
      statGridData5G,
      isStatGridDataLoading4G,
      isStatGridDataLoading5G,
      isStatGridDataError4G,
      isStatGridDataError5G,
      isLoading4GKPIs,
      isLoading5GKPIs,
      // Stable functions
      updateFilterState,
      handleGetData,
      handleClear,
      resetUserView,
      updateView,
      getLayout,
      saveView,
      updateViews,
      closeSidePanel,
      handleOpenKpiSelection,
      // Chart components (stable)
      Chart4GComponent,
      Chart5GComponent,
      // Basic props that rarely change
      region,
      vendor,
      screenName,
      showRefresh,
      userViews,
      fwaData,
      // Static data
      statKPINames4G,
      statKPINames5G,
      currentView,
    ]
  )

  // Synchronize view state with filter state when views are loaded
  // Handle incoming navigation parameters from other screens (Query, Map, etc.)
  // These parameters should populate the appropriate technology's carrier filter
  useEffect(() => {
    const state = (location.state as any) ?? null
    const chartGotoCarrier = (() => {
      const raw = window.localStorage.getItem('chartGotoMarket')
      if (!raw) return { mktEnbSectorCarrier: '', mktGnbDUSectorCarrier: '' }
      try {
        const parsed = JSON.parse(raw)
        if (parsed && typeof parsed === 'object') {
          return {
            mktEnbSectorCarrier: parsed.mktEnbSectorCarrier || '',
            mktGnbDUSectorCarrier: parsed.mktGnbDUSectorCarrier || parsed.mktGnbDuSectorCarrier || ''
          }
        }
      } catch (error) {
        return { mktEnbSectorCarrier: '', mktGnbDUSectorCarrier: '' }
      }
      return { mktEnbSectorCarrier: '', mktGnbDUSectorCarrier: '' }
    })()
    const parseSectorCarrier = (rawSectorDetails: unknown): string => {
      if (!rawSectorDetails) return ''
      if (typeof rawSectorDetails === 'string') {
        try {
          const parsed = JSON.parse(rawSectorDetails)
          if (parsed && typeof parsed === 'object') {
            return typeof parsed.carrier_key === 'string' ? parsed.carrier_key : ''
          }
        } catch (error) {
          return rawSectorDetails
        }
        return rawSectorDetails
      }
      if (typeof rawSectorDetails === 'object' && typeof (rawSectorDetails as any).carrier_key === 'string') {
        return (rawSectorDetails as any).carrier_key
      }
      return ''
    }
    const sectorCarrierFromState =
      parseSectorCarrier(state?.STATSECTORDETAILS) || parseSectorCarrier(state?.StatSectorDetails) || ''
    const isFivePartCarrier = sectorCarrierFromState.split('.').length === 5
    const routeValues = {
      mktEnbSectorCarrier:
        state?.mktEnbSectorCarrier ||
        (isFivePartCarrier ? '' : sectorCarrierFromState) ||
        chartGotoCarrier.mktEnbSectorCarrier ||
        '',
      mktGnbDUSectorCarrier:
        state?.mktGnbDUSectorCarrier ||
        state?.mktGnbDuSectorCarrier ||
        (typeof state?.STATSECTORDETAILS === 'object' && state?.STATSECTORDETAILS?.mktGnbDUSectorCarrier
          ? state.STATSECTORDETAILS.mktGnbDUSectorCarrier
          : '') ||
        (typeof state?.StatSectorDetails === 'object' && state?.StatSectorDetails?.mktGnbDUSectorCarrier
          ? state.StatSectorDetails.mktGnbDUSectorCarrier
          : '') ||
        (isFivePartCarrier ? sectorCarrierFromState : '') ||
        chartGotoCarrier.mktGnbDUSectorCarrier ||
        ''
    }

    const incomingNavSignature = JSON.stringify(routeValues)

    if (incomingNavSignature && incomingNavSignature !== lastIncomingNavSignatureRef.current) {
      lastIncomingNavSignatureRef.current = incomingNavSignature
      incomingNavProcessedRef.current = false
    }

    if (!routeValues.mktEnbSectorCarrier && !routeValues.mktGnbDUSectorCarrier) {
      lastIncomingNavSignatureRef.current = ''
      incomingNavProcessedRef.current = false
      return
    }

    if (!incomingNavProcessedRef.current) {
      const newFilterState = { ...filterState }
      let hasUpdate = false

      if (routeValues.mktEnbSectorCarrier) {
        newFilterState['4G'] = {
          ...newFilterState['4G'],
          mktEnbSectorCarrier: routeValues.mktEnbSectorCarrier
        }
        hasUpdate = true
      }

      if (routeValues.mktGnbDUSectorCarrier) {
        newFilterState['5G'] = {
          ...newFilterState['5G'],
          mktGnbDUSectorCarrier: routeValues.mktGnbDUSectorCarrier
        }
        hasUpdate = true
      }

      if (hasUpdate) {
        updateFilterState(newFilterState)
        incomingNavProcessedRef.current = true
      }
    }
  }, [location.state, filterState, updateFilterState])

  useEffect(() => {
    if (isViewLoaded && currentView.view) {
      const chartKPIs4G = currentView.view.selectedChartKPIs4G
      const chartKPIs5G = currentView.view.selectedChartKPIs5G
      const sync4G = chartKPIs4G && JSON.stringify(chartKPIs4G) !== JSON.stringify(filterState['4G'].selectedChartKPIs)
      const sync5G = chartKPIs5G && JSON.stringify(chartKPIs5G) !== JSON.stringify(filterState['5G'].selectedChartKPIs)

      if (sync4G || sync5G) {
        // Merge onto latest state so a concurrent view load (e.g. markets) isn't overwritten
        updateFilterState((prev) => ({
          ...prev,
          '4G': sync4G ? { ...prev['4G'], selectedChartKPIs: [...chartKPIs4G!] } : prev['4G'],
          '5G': sync5G ? { ...prev['5G'], selectedChartKPIs: [...chartKPIs5G!] } : prev['5G']
        }))
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isViewLoaded, currentView.view?.selectedChartKPIs4G, currentView.view?.selectedChartKPIs5G])

  return (
    <>
      <DialogRoot open={showAtoll} onOpenChange={handleHideModal} modal>
        <DialogPortal>
          <Overlay />
          <DialogContent>
            <DialogTitle>Site Info</DialogTitle>
            <div className='row' style={{ height: '200px', width: '100%', margin: 0 }}>
              <StatAtollDataGrid network={selectedKpiTechnology} />
            </div>
            <DialogCloseButton />
          </DialogContent>
        </DialogPortal>
      </DialogRoot>
      <Layout
        model={model}
        factory={factory}
        font={{ size: '12px' }}
        popoutURL="/popout.html"
        iconFactory={iconFactory}
        onAction={onLayoutAction}
        ref={layoutRef}
      />

      {/* KPI Selection Modal */}
      <AdditionalColumns
        isOpen={showKpiModal}
        handleClick={closeKpiModal}
        title={`${selectedKpiTechnology} KPI Selection`}
        color={selectedKpiTechnology === '4G' ? 'blue' : 'green'}
        vendor={vendor}
        columnsOptions={
          selectedKpiTechnology === '4G' 
            ? statKPINames4GList
            : statKPINames5GList
        }
        selectedColumns={
          selectedKpiTechnology === '4G'
            ? (Array.isArray(latestValuesRef.current.filterState['4G'].clientSelectedKPIs) ? latestValuesRef.current.filterState['4G'].clientSelectedKPIs : [])
            : (Array.isArray(latestValuesRef.current.filterState['5G'].clientSelectedKPIs) ? latestValuesRef.current.filterState['5G'].clientSelectedKPIs : [])
        }
        handleColumnsChange={(kpis) => {
          if (selectedKpiTechnology === '4G') {
            updateFilterState((prev) => ({
              ...prev,
              '4G': { ...prev['4G'], clientSelectedKPIs: kpis, selectedChartKPIs: kpis }
            }))
            // Update view to persist changes
            updateView('isNewStatisticsBeta', true)
            updateView('clientSelectedKPIs4G', kpis)
            updateView('selectedChartKPIs4G', kpis)
          } else {
            updateFilterState((prev) => ({
              ...prev,
              '5G': { ...prev['5G'], clientSelectedKPIs: kpis, selectedChartKPIs: kpis }
            }))
            // Update view to persist changes
            updateView('isNewStatisticsBeta', true)
            updateView('clientSelectedKPIs5G', kpis )
            updateView('selectedChartKPIs5G', kpis)
          }
        }}
        totalCount={
          selectedKpiTechnology === '4G' 
            ? statKPINames4GList.length
            : statKPINames5GList.length
        }
      />
    </>
  )
}

export default UnifiedStatDataScreen
