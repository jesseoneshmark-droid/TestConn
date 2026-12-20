import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import RegionSummaryTable from './RegionSummaryTable'
import AlarmedCarrierTable from './AlarmedCarrierTable'
import NotesGridTableNew from './NotesGridTableNew'
import HistoricalNotesGridTable from './HistoricalNotesGridTable'
import { Select } from 'components/ui/Select'
import { getCorrectedLayouts } from '../../Utils/CompareLayouts.js'
import ENBCharts from './ENBCharts'
import KPICharts from './KPICharts'
import SaveView from '../UserView/SaveView2'
import LoadView from '../UserView/LoadView2'
import { Grid } from 'semantic-ui-react'
import {
  activateKPI,
  activateMarketKPI,
  activateMarket,
  setChartFilterFlag,
  setNotesAtollFlag,
  setTotalMarkets,
  setTotaleNBKPIs,
  setTotalMarketKPIs,
  setNetwork,
  setHomeViewData,
  clearHomeData,
  setRefreshInterval
} from '../../store/actions/HomeActions'
import { Actions, Model, Layout } from 'flexlayout-react'
import 'flexlayout-react/style/light.css'
import '../../css/HomeScreen.css'
import {
  fetchHomeChartData,
  fetchStatTableData,
  fetchMarketData,
  fetchDmcKpiList,
  fetchDmcKpiMarketTrendList
} from '../../api/actions'
import { API_Config } from '../../config/APIConfig'
import { setViewData, setNewViewLoaded, setScreenName } from '../../store/actions/UserActions'
import { setConfigurationApplied } from '../../store/actions/MapActions'
import { gotoConstants } from '../../Constants'
import '../../App.css'
import { isEcdsHomeRoute } from '../../Utils/ScreenRouteUtils'
import KillerUETriangleGrid from './KillerUETriangleGrid'
import ChartUtil from '../../components/ChartUtil'
import { Toggle300_Label } from '../../Constants'
import { dropByCacheKey } from 'react-router-cache-route'
import { Button } from 'components/ui/Button'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { Label } from 'components/ui/Label'
import { Asterisk } from 'components/ui/Asterisk'
import { json } from './layout'
import { ErrorBoundary } from 'components/ErrorBoundary/ErrorBoundary'
import { ErrorFallback } from 'components/ErrorBoundary/ErrorFallback'
import { withRouter } from 'react-router-dom'
import { fetchUserView } from '../../api/actions.js'
import MiniAccordion from 'components/ui/MiniAccordion'
import AlarmConfigurationTable from 'components/AlarmConfigurationTable'
import { getCookie } from 'Utils/http_utils'
import { REFRESH_OPTIONS_2MIN, REFRESH_INTERVAL_MS } from '../../constantsRefreshOptions'
import ProgressLoader from '../../components/Header/NewProgressLoader'
import { toast } from 'react-toastify'
import {
  setGroupByCellNameHome,
  setReduxCellName,
  setReduxSkipUngroupOnUncheck,
  setSkipUngroupHome
} from '../../store/actions/TableSyncActions.js'

const _collapsibleWithTabsJSON = [
  {
    id: '',
    name: 'KPIs',
    isActive: true,
    isDisabled: false
  }
  // {
  //     id: "Markets",
  //     name: "Markets",
  //     isActive: false,
  //     isDisabled: false
  // }
]

class HomeScreenLayout extends Component {
  constructor(props) {
    super(props)
    this.state = {
      model: Model.fromJson(getCorrectedLayouts(json, this.props.currentView.view.layout) || json),
      marketTrendOffset: this.props?.currentView?.view?.offset ?? '',
      // activeKPIs: [],
      // activeMarketKPIs: [],
      // plottedMarkets: [],
      collapsibleWithTabsJSON: _collapsibleWithTabsJSON,
      collapsibleActiveTabId: 'KPIs',
      KPIOptions: [],
      MarketOptions: [],
      MarketKPIOptions: [],
      buttonClicked: false,
      notesButtonClicked: false,
      carrierWithNotes: [],
      deletedCarrierNotes: [],
      // defaultswitch: false,
      disableSwitchRegion: false,
      disableSwitchAlarm: false,
      selectedRowKey: '',
      includeSelectedArray: props.mapToHomeFilters ? props.mapToHomeFilters.includeFilters : [],
      excludeSelectedArray: props.mapToHomeFilters ? props.mapToHomeFilters.excludeFilters : [],
      selectedIncludeExcludeObj: props.mapToHomeFilters
        ? {
            action: props.mapToHomeFilters.includeFilters.length > 0 ? 'Include' : 'Exclude',
            selectedRowsIE:
              props.mapToHomeFilters.includeFilters.length > 0
                ? props.mapToHomeFilters.includeFilters
                : props.mapToHomeFilters.excludeFilters
          }
        : {},
      killerUEHomeTriangleData: {},
      selectedNotesCKArray: [],
      removeNotesCKArray: [],
      removedCarriersFromAlarmGrid: [],
      historicalFlag: false,
      selectedAlarmNotesLinkObj: {},
      marketTrendOffset: this.props?.currentView?.view?.offset ?? '',
      alarmProfileSelected: null,
      refreshAlarmConfFlag: false,
      profileIdForOlderView: '',
      markets300Enabled: this.props.currentView.view?.GroupBy_300_Markets || false,
      refreshResetKey: 0,
      kpiChartRefreshTrigger: 0,
      enbChartRefreshTrigger: 0
    }
    this.state.model.setOnAllowDrop(this.allowDrop)
    this.layoutRef = React.createRef()
    this.pendingGotoMarket = null
  }
  isMaximized = false
  maximisedIndex = 0
  // refreshOptions = [
  //   {
  //     label: '2 min',
  //     value: 'twomin',
  //     disabled: false
  //   },
  //   {
  //     label: '5 min',
  //     value: '5min',
  //     disabled: false
  //   },
  //   {
  //     label: 'no refresh',
  //     value: 'norefresh',
  //     disabled: false
  //   }
  // ]
  allowDrop(dragNode, dropInfo) {
    const dropNode = dropInfo.node

    // prevent non-border tabs dropping into borders
    // if (
    //   dropNode.getType() === 'border' &&
    //   (dragNode.getParent() === null || dragNode.getParent().getType() !== 'border')
    // )
    //   return false

    // // prevent border tabs dropping into main layout
    // if (dropNode.getType() !== 'border' && dragNode.getParent() !== null && dragNode.getParent().getType() === 'border')
    //   return false

    return true
  }
  onClickToggle300 = (flag) => {
    this.setState({ markets300Enabled: flag })
  }
  setHistoricalFlag = (flag) => {
    this.setState({ historicalFlag: flag })
  }

  onRowSelection = (selectedRowKey) => {
    selectedRowKey && this.setState({ selectedRowKey })
  }

  setButtonClicked = (flag) => {
    this.setState({ buttonClicked: flag })
  }

  setNotesButtonClicked = (flag) => {
    this.setState({ notesButtonClicked: flag })
  }

  getAlarmNotesLinkObj = (selectedObjFromChart) => {
    this.setState({ selectedAlarmNotesLinkObj: selectedObjFromChart })
  }

  getIncludeExcludeArray = (data) => {
    this.setState({ selectedIncludeExcludeObj: data })
  }

  setIncludeSelectedArray = (data) => {
    this.setState({ includeSelectedArray: data })
  }

  setExcludeSelectedArray = (data) => {
    this.setState({ excludeSelectedArray: data })
  }

  setKillerUETriangleData = (data) => {
    this.setState({ killerUEHomeTriangleData: data })
  }

  getNotesCKArray = (data) => {
    this.setState({ selectedNotesCKArray: data })
  }
  removeNotesCKArray = (data) => {
    this.setState({ removeNotesCKArray: data })
  }
  resetEnbChartLinkInGrid = (data) => {
    this.setState({ resetEnbInGrid: data })
  }
  setCarrierWithNotes = (data) => {
    this.setState({ carrierWithNotes: data })
  }
  setCarrierWithNMCTickets = (data) => {
    this.setState({ carrierWithNMCTickets: data })
  }
  setDeletedCarrierNotes = (data) => {
    this.setState({ deletedCarrierNotes: data })
  }
  setRemovedCarriersFromAlarmGrid = (data) => {
    this.setState({ removedCarriersFromAlarmGrid: data })
  }

  setRefreshAlarmConfFlag = (data) => {
    this.setState({ refreshAlarmConfFlag: data })
  }

  setAlarmProfileSelected = (data) => {
    this.setState({ alarmProfileSelected: data })
  }

  setProfileID = (data) => {
    this.setState({ profileIdForOlderView: data })
  }

  componentDidMount() {
    // if (!this.props.region) {
    // window.location.href = '/DefaultScreen'
    // }

    window.addEventListener('kpi-user-config-saved', this.handleUserConfigSaved)
    if (
      this.props.selectedDefaultMarkets &&
      this.props.currentView?.viewname === '' &&
      this.props.region === getCookie('defaultRegion') &&
      !localStorage.getItem(gotoConstants.HOMESECTORDETAILS) &&
      !this.props.location?.state?.dontLoadDefaultView
    ) {
      const chartview = this.props.currentView?.view?.chartview
      const update = { ...chartview, markets: this.props.selectedDefaultMarkets }
      this.props.updateView('chartview', update)
    }

    const { location, history } = this.props
    if (location?.state?.fromMap) {
      const { loadedViewState } = location.state
      if (loadedViewState?.isLoaded && loadedViewState?.viewName) {
        this.getViewDetails(loadedViewState.viewName)
      } else {
        if (this.props.technology) {
          this.props.setNetwork(this.props.technology)
        }
        if (this.props.currentView.viewname !== '' && localStorage.getItem(gotoConstants.HOMENETWORKDETAILS) === null) {
          if (this.props.currentView?.view?.layout) {
            const flag = this?.props?.currentView?.view?.layout?.borders[0].children.some(
              (child) => child.id === 'historicalnotes'
            )
            const temp = this.props.currentView?.view?.layout
            if (!flag) {
              temp?.borders[0]?.children?.push({
                type: 'tab',
                id: 'historicalnotes',
                name: 'Historical Notes',
                component: 'historicalnotes',
                enableClose: false
              })
            }
            if (this.props.currentView?.view?.layout?.global) {
              const model = Model.fromJson(temp)
              model.setOnAllowDrop(this.allowDrop)
              this.setState({ model: model })
            }
          }

          if (this.props.currentView?.refresh) {
            this.props.setRefreshInterval(this.props.currentView?.refresh)
          }

          this.setConfiguration()
        }
      }
    } else {
      if (this.props.technology) {
        this.props.setNetwork(this.props.technology)
      }
      if (this.props.currentView.viewname !== '' && localStorage.getItem(gotoConstants.HOMENETWORKDETAILS) === null) {
        if (this.props.currentView?.view?.layout) {
          const flag = this?.props?.currentView?.view?.layout?.borders[0].children.some(
            (child) => child.id === 'historicalnotes'
          )
          const temp = this.props.currentView?.view?.layout
          if (!flag) {
            temp?.borders[0]?.children?.push({
              type: 'tab',
              id: 'historicalnotes',
              name: 'Historical Notes',
              component: 'historicalnotes',
              enableClose: false
            })
          }
          if (this.props.currentView?.view?.layout?.global) {
            const model = Model.fromJson(temp)
            model.setOnAllowDrop(this.allowDrop)
            this.setState({ model: model })
          }
        }
        if (this.props.currentView?.refresh) {
          this.props.setRefreshInterval(this.props.currentView?.refresh)
        }
        this.setConfiguration()
      }
    }
    if (localStorage.getItem('IncludedSectors')) {
      const includedSectorsData = localStorage.getItem('IncludedSectors')
      const includedArray = includedSectorsData.split(',')
      const arrlist = includedArray.map((e) => e.split('.')[0])
      const selectedIncludedMarket = arrlist
        .map((e) => e.split('.')[0])
        .filter((item, index) => arrlist.indexOf(item) === index)
      this.props.updateView('chartview', { markets: [parseInt(selectedIncludedMarket)] || [] })
    }
    if (localStorage.getItem('ExcludedSectors')) {
      const excludedSectorsData = localStorage.getItem('ExcludedSectors')
      const excludedArray = excludedSectorsData.split(',')
      const arrlist = excludedArray.map((e) => e.split('.')[0])
      const selectedExcludedMarket = arrlist
        .map((e) => e.split('.')[0])
        .filter((item, index) => arrlist.indexOf(item) === index)
      this.props.updateView('chartview', { markets: [parseInt(selectedExcludedMarket)] || [] })
    }
    this.props.setScreenName('home')
    if (localStorage.getItem(gotoConstants.HOMENETWORKDETAILS)) {
      const toggleVal = localStorage.getItem(gotoConstants.HOMENETWORKDETAILS)
      this.props.setNetwork(toggleVal)
      this.props.setTechnology(toggleVal)
      this.setRegionValue(toggleVal === gotoConstants.FIVEG)
    }

    if (localStorage.getItem(gotoConstants.HOMESECTORDETAILS)) {
      const inputCondition = localStorage.getItem(gotoConstants.HOMESECTORDETAILS).split('.')[0]
      if (this.props.technology === '4G') {
        this.setState({ selectedRowKey: localStorage.getItem(gotoConstants.HOMESECTORDETAILS) })
      } else {
        const carrier5G = localStorage.getItem(gotoConstants.HOMESECTORDETAILS)
        const parts = carrier5G.split('.')
        parts[1] = parts[1].padStart(4, '0')
        parts[2] = parts[2].padStart(4, '0')
        const carrierKey5G = parts.join('.')
        this.setState({ selectedRowKey: carrierKey5G })
      }
      // Store the market in an instance variable to survive the UserViews wipe
      const parsedGotoMarket = parseInt(inputCondition)
      this.pendingGotoMarket = Number.isNaN(parsedGotoMarket) ? null : parsedGotoMarket
      // Clean up local storage immediately
      localStorage.removeItem(gotoConstants.HOMESECTORDETAILS)
      localStorage.removeItem(gotoConstants.HOMENETWORKDETAILS)
    }
    this.props.screenHeading('Home')
    document.title = 'Home'

    this.getKpiList().then((res) => {
      const KPIOptions = []
      res?.data?.forEach((kpi) => {
        KPIOptions.push({ id: kpi, value: kpi, label: kpi })
      })
      this.setState({ KPIOptions: KPIOptions })
      this.props.setTotaleNBKPIs(res.data)
    })
    this.getMarketKpiList().then((res) => {
      const MarketKPIOptions = []
      res.forEach((kpi) => {
        MarketKPIOptions.push({ id: kpi, value: kpi, label: kpi })
      })
      this.setState({ MarketKPIOptions: MarketKPIOptions })
      this.props.setTotalMarketKPIs(res)
    })

    this.getMarkets().then((res) => {
      // Generate market options based on Markets_300 toggle state
      const MarketOptions = this.generateMarketOptions(res, this.state.markets300Enabled)
      this.setState({ MarketOptions: MarketOptions })
      this.props.setTotalMarkets(res)
    })

    this.props.activateKPI(this.props.currentView?.view?.chartview?.enb_kpis ?? [])
    this.props.activateMarketKPI(this.props.currentView?.view?.chartview?.market_kpis ?? [])
    this.props.activateMarket(this.props.currentView.view?.chartview?.markets ?? [])

    if (this.props?.currentView && this.props?.currentView?.view?.chartview?.markets?.length > 0) {
      setTimeout(() => {
        this.props.setChartFilterFlag(false)
        this.setConfiguration()
        this.closeSidePanel()
        this.setButtonClicked(true)
        this.setNotesButtonClicked(true)
      }, 1000)
    }
  }

  extractMarketsFromFilters = (includeFilters) => {
    if (!includeFilters?.length) return []
    return [
      ...new Set(
        includeFilters
          .map((filter) => filter.split('.')[0])
          .map((marketStr) => Number(marketStr))
          .filter((num) => !isNaN(num))
      )
    ]
  }

  // Helper function to map selected markets to display values
  getSelectedMarketOptions = (selectedMarkets) => {
    if (!selectedMarkets || selectedMarkets.length === 0) return []

    const selectedValues = []
    // Normalize to strings to prevent strict equality (Number vs String) failures
    const normalizedSelected = selectedMarkets.map(String)
    this.state.MarketOptions.forEach((option) => {
      if (Array.isArray(option.value)) {
        // For grouped markets (ECDS vendor only)
        const allSelected = option.value.every((market) => normalizedSelected.includes(String(market)))
        if (allSelected) {
          selectedValues.push({ value: option.value })
        }
      } else {
        // Single market option (both ECDS and non-ECDS)
        if (normalizedSelected.includes(String(option.value))) {
          selectedValues.push({ value: option.value })
        }
      }
    })

    return selectedValues
  }

  // Group markets by their base number (e.g., 154, 454, 754 -> base 54)
  groupMarketsByBase = (markets) => {
    // Apply 300-base grouping only for ECDS vendor
    if (this.props.vendor === 'ECDS' && this.props.technology === '4G') {
      const groupMap = new Map()
      const processed = new Set()

      markets.forEach((market) => {
        if (processed.has(market)) return

        const marketStr = market.toString()

        if (marketStr.length <= 3 && market >= 0) {
          // For 3-digit markets, find all markets that differ by 300
          const relatedMarkets = [market]
          processed.add(market)

          // Find markets that are +300, +600, etc. from this market (only 3-digit markets >= 100)
          let currentBase = market
          while (true) {
            const nextMarket = currentBase + 300
            const nextMarketStr = nextMarket.toString()
            if (
              markets.includes(nextMarket) &&
              nextMarketStr.length === 3 &&
              nextMarket >= 100 &&
              !processed.has(nextMarket)
            ) {
              relatedMarkets.push(nextMarket)
              processed.add(nextMarket)
              currentBase = nextMarket
            } else {
              break
            }
          }

          // Find markets that are -300, -600, etc. from the original market (only 3-digit markets >= 100)
          currentBase = market
          while (true) {
            const prevMarket = currentBase - 300
            const prevMarketStr = prevMarket.toString()
            if (
              markets.includes(prevMarket) &&
              prevMarketStr.length === 3 &&
              prevMarket >= 100 &&
              !processed.has(prevMarket)
            ) {
              relatedMarkets.unshift(prevMarket) // Add to beginning to maintain order
              processed.add(prevMarket)
              currentBase = prevMarket
            } else {
              break
            }
          }

          // Use the smallest market number as the base
          const baseMarket = Math.min(...relatedMarkets)
          const lastTwoDigits = baseMarket.toString().slice(-2)

          groupMap.set(baseMarket, {
            base: lastTwoDigits,
            markets: relatedMarkets.sort((a, b) => a - b)
          })
        } else {
          // Non-3-digit markets remain individual
          const base = `single_${market}`
          groupMap.set(base, {
            base: base,
            markets: [market]
          })
          processed.add(market)
        }
      })

      // Return sorted groups
      return Array.from(groupMap.values()).sort((a, b) => {
        return a.markets[0] - b.markets[0]
      })
    } else {
      // Original logic for non-ECDS vendors - no grouping, each market individual
      return markets
        .map((market) => ({
          base: market.toString(),
          markets: [market]
        }))
        .sort((a, b) => {
          return a.markets[0] - b.markets[0]
        })
    }
  }

  // Generate market options based on Markets_300 toggle state
  generateMarketOptions = (markets, show300Markets = false) => {
    const MarketOptions = []
    if (!markets || !markets.Market) return MarketOptions

    const groupedMarkets = this.groupMarketsByBase(markets.Market)

    groupedMarkets.forEach((group) => {
      if (show300Markets) {
        // When Markets_300 is enabled, only show grouped markets (300+ markets)
        if (group.markets.length > 1) {
          const combinedLabel = group.markets.join('/')
          const combinedValue = group.markets
          MarketOptions.push({
            id: group.base,
            value: combinedValue,
            label: combinedLabel
          })
        }
      } else {
        // When Markets_300 is disabled, show all individual markets
        group.markets.forEach((market) => {
          MarketOptions.push({
            id: market,
            value: market,
            label: market.toString()
          })
        })
      }
    })

    return MarketOptions.sort((a, b) => {
      const aVal = Array.isArray(a.value) ? a.value[0] : a.value
      const bVal = Array.isArray(b.value) ? b.value[0] : b.value
      return aVal - bVal
    })
  }

  getViewDetails = async (viewName) => {
    const requestBody = {
      screenName: 'home',
      viewName: viewName
    }

    const response = await fetchUserView(requestBody, API_Config[this.props.vendor].getViewDataUrl2)

    if (response.data) {
      const extractedMarkets = this.extractMarketsFromFilters(this.state.includeSelectedArray)
      response.data.view = {
        ...response.data.view,
        chartview: {
          ...(response.data.view.chartview || {}),
          markets: extractedMarkets
        }
      }
      this.props.saveView(response.data)
    }
  }

  getMarkets = async () => {
    const response = await fetchMarketData(
      {},
      API_Config[this.props.technology || '4G'].marketsUrl,
      '_' + this.props.technology
    )
    return response[0] ? response[0].resultData[0] : ''
  }
  getKpiList = async () => {
    let responseData = []
    const requestBody = {
      network: this.props.technology
    }
    if (!this.props.region.includes('_MNI') && this.props.vendor === 'MNI') {
      const response = await fetchDmcKpiList(
        'dmc_enb_trend_chart',
        API_Config[this.props.vendor].dmcKpisListUrl,
        '_' + this.props.technology
      )
      responseData = response
      return responseData
    } else {
      const response = await fetchStatTableData(
        requestBody,
        API_Config[this.props.vendor].homeKpiUrl,
        '_' + this.props.technology
      )
      responseData = response
      return responseData
    }
  }
  getMarketKpiList = async () => {
    let responseData = []
    const requestBody = {
      network: this.props.technology
    }
    if (!this.props.region.includes('_MNI') && this.props.vendor === 'MNI') {
      const response = await fetchDmcKpiMarketTrendList(
        'dmc_market_trend_chart',
        API_Config[this.props.vendor].dmcKpisListUrl,
        '_' + this.props.technology
      )
      responseData = response
      return responseData
    } else {
      const response = await fetchHomeChartData(
        requestBody,
        API_Config[this.props.vendor].marketKpiUrl,
        '_' + this.props.technology
      )
      responseData = response
      return responseData
    }
  }

  componentWillUnmount() {
    window.removeEventListener('kpi-user-config-saved', this.handleUserConfigSaved)
    if (this.pendingGotoMarketTimeoutId) {
      clearTimeout(this.pendingGotoMarketTimeoutId)
    }
    if (this.homeNetworkDetailsTimeoutId) {
      clearTimeout(this.homeNetworkDetailsTimeoutId)
    }
  }

  handleUserConfigSaved = (event) => {
    const pathname = event?.detail?.pathname ?? window.location.pathname
    if (!pathname.includes('/HomeBeta')) return

    const selectedMarkets = this.props.currentView?.view?.chartview?.markets ?? this.props.selectedDefaultMarkets ?? []
    if (!selectedMarkets || selectedMarkets.length === 0) return

    this.setButtonClicked(false)
    setTimeout(() => {
      this.setButtonClicked(true)
    }, 0)
  }

  componentDidUpdate = async (prevProps, prevState) => {
    // --- APPLY DEFERRED GO-TO MARKET ---
    // Wait until the technology has successfully swapped and UserViews has passed down the clean view
    if (
      this.pendingGotoMarket !== null &&
      this.pendingGotoMarket !== undefined &&
      this.props.currentView?.technology === this.props.technology
    ) {
      // Grab the value and clear the pending variable BEFORE updating the view to prevent infinite loops
      const marketToApply = this.pendingGotoMarket
      this.pendingGotoMarket = null

      // Apply the market to the freshly wiped view
      this.props.updateView('chartview', { markets: [marketToApply] || [] })

      // Safely trigger the configuration apply
      this.pendingGotoMarketTimeoutId = setTimeout(() => {
        this.props.setChartFilterFlag(false)
        this.setConfiguration()
        this.closeSidePanel()
        this.setButtonClicked(true)
        this.setNotesButtonClicked(true)
      }, 500)
    }
    // Reset progress bar when buttonClicked completes cycle (true → false)
    if (prevState.buttonClicked === true && this.state.buttonClicked === false) {
      const refreshVal = this.props.currentView?.refresh
      if (refreshVal && refreshVal !== 'norefresh') {
        this.resetProgressBar()
      }
    }

    // we changed tabs
    if (
      prevProps?.location?.pathname !== this.props?.location?.pathname &&
      isEcdsHomeRoute(this.props.location.pathname)
    ) {
      if (this.props?.currentView?.view?.chartview?.markets?.length > 0) {
        this.setButtonClicked(true)
        this.setNotesButtonClicked(true)
      }
    }
    if (
      this.props?.currentView &&
      this.props?.currentView?.view?.chartview?.markets?.length > 0 &&
      localStorage.getItem('HomeNetworkDetails')
    ) {
      localStorage.removeItem('HomeNetworkDetails')
      this.homeNetworkDetailsTimeoutId = setTimeout(() => {
        this.props.setChartFilterFlag(false)
        this.setConfiguration()
        this.closeSidePanel()
        this.setButtonClicked(true)
        this.setNotesButtonClicked(true)
      }, 1000)
    }
    // if (this.props.currentView.refresh !== 'norefresh') {
    //   dropByCacheKey('/Home')
    // }

    if (
      prevProps.selectedDefaultMarkets !== this.props.selectedDefaultMarkets &&
      this.props.currentView?.viewname === '' &&
      prevProps.region === this.props.region &&
      this.pendingGotoMarket === null &&
      !this.props.location?.state?.dontLoadDefaultView
      //If user already has selected market, if they change their defaults, chartview.markets.length will be over 0, so this is blocking selected market for auto updating markets dropdown
      //(!this.props.currentView?.view?.chartview?.markets || this.props.currentView.view.chartview.markets.length === 0)
    ) {
      const chartview = this.props.currentView?.view?.chartview
      const update = { ...chartview, markets: this.props.selectedDefaultMarkets }
      this.props.updateView('chartview', update)
    }

    // Update markets300Enabled when any view is selected
    if (prevProps.currentView?.viewname !== this.props.currentView?.viewname && this.props.currentView?.viewname) {
      this.setState({ markets300Enabled: this.props.currentView.view?.GroupBy_300_Markets || false })
    }
    if (prevProps.selectedRowKey !== this.props.selectedRowKey) {
      this.setState({ selectedRowKey: this.props.selectedRowKey })
    }
    if(prevProps.technology !== this.props.technology || prevProps.vendor !== this.props.vendor) {
      this.props.dispatch(setReduxSkipUngroupOnUncheck(true))
      this.props.dispatch(setSkipUngroupHome(true))
      this.props.dispatch(setReduxCellName(false))
      this.props.dispatch(setGroupByCellNameHome(false))
    }
    if (prevProps.technology !== this.props.technology) {
      this.clearData()
      this.props.setNetwork(this.props.technology)
      this.setMarketTrendOffset('')
    }

    if (prevProps.region !== this.props.region) {
      // const network = '4G'
      this.clearData()
      const chartview = this.props.currentView?.view?.chartview
      const update = { ...chartview, markets: [] }
      this.props.updateView('chartview', update)
    }

    if (this.props.homeRefreshInterval !== this.props.currentView?.refresh) {
      this.props.setRefreshInterval(this.props.currentView?.refresh)
    }

    if (prevProps.region !== this.props.region || prevProps.technology !== this.props.technology) {
      this.props.setRefreshInterval('norefresh')
      this.getKpiList().then((res) => {
        const KPIOptions = []
        res?.data?.forEach((kpi) => {
          KPIOptions.push({ id: kpi, value: kpi, label: kpi })
        })
        this.setState({ KPIOptions: KPIOptions })
        this.props.setTotaleNBKPIs(res.data)
      })
      this.getMarketKpiList().then((res) => {
        const MarketKPIOptions = []
        res.forEach((kpi) => {
          MarketKPIOptions.push({ id: kpi, value: kpi, label: kpi })
        })
        this.setState({ MarketKPIOptions: MarketKPIOptions })
        this.props.setTotalMarketKPIs(res)
      })

      this.getMarkets().then((res) => {
        // Generate market options based on Markets_300 toggle state
        const MarketOptions = this.generateMarketOptions(res, this.state.markets300Enabled)

        if (!this.props.currentView?.viewname || this.props.currentView.viewname === '') {
          this.setState({ MarketOptions: MarketOptions })
        } else {
          this.setState({ MarketOptions: MarketOptions })
        }

        // Set the default markets when technology changes
        if (
          this.props.currentView?.viewname === '' &&
          this.props.technology === getCookie('defaultTechnology') &&
          // prevProps.region === this.props.region &&
          this.props.region === getCookie('defaultRegion') &&
          !localStorage.getItem(gotoConstants.HOMESECTORDETAILS) &&
          !this.props.location?.state?.dontLoadDefaultView
        ) {
          const chartview = this.props.currentView?.view?.chartview
          const update = { ...chartview, markets: this.props.selectedDefaultMarkets }
          this.props.updateView('chartview', update, false, false)
        }
        this.props.setTotalMarkets(res)
      })
    }
    if (
      prevProps.homeScreenLayout !== this.props.homeScreenLayout &&
      Object.keys(this.props.homeScreenLayout).length > 0
    ) {
      //check if grid 3 is available if not load the defaultview with grid 3
      // const grid3Obj = JSON.stringify(this.props.homeScreenLayout.layout.children[0].children).indexOf('#25')
      // if (grid3Obj === -1) {
      //   this.props.homeScreenLayout.layout.children[0].children = json.layout.children[0].children
      // }
      // const model = Model.fromJson(this.props.homeScreenLayout)
      // model.setOnAllowDrop(this.allowDrop)
      // this.setState({ model: model })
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

    if (prevProps?.currentView?.view?.layout !== this?.props?.currentView?.view?.layout) {
      const flag = this?.props?.currentView?.view?.layout?.borders[0].children.some(
        (child) => child.id === 'historicalnotes'
      )
      const temp = this.props.currentView?.view?.layout
      if (!flag) {
        temp?.borders[0]?.children?.push({
          type: 'tab',
          id: 'historicalnotes',
          name: 'Historical Notes',
          component: 'historicalnotes',
          enableClose: false
        })
      }

      if (this.props.currentView?.view?.layout?.global) {
        const model = Model.fromJson(temp)
        model.setOnAllowDrop(this.allowDrop)
        this.setState({ model: model }, () => {
          this.setConfiguration()
        })
      }
    }
    // Regenerate market options when the view changes (which includes Markets_300 toggle)
    if (prevState?.markets300Enabled !== this.state.markets300Enabled) {
      this.getMarkets().then((res) => {
        const MarketOptions = this.generateMarketOptions(res, this.state.markets300Enabled)
        this.setState({ MarketOptions: MarketOptions })
      })
    }
  }
  UNSAFE_componentWillMount() {
    const tabsData = this.state.collapsibleWithTabsJSON
    tabsData[0].isActive = true
    //tabsData[1].isActive = false;

    this.setState({
      collapsibleWithTabsJSON: tabsData
    })
  }
  setRegionValue = async (value) => {
    let network = ''
    if (value) {
      network = '5G'
      // this.setState({
      //   network: '5G',
      //   defaultswitch: true
      // })
    } else {
      network = '4G'
      // this.setState({
      //   network: '4G',
      //   defaultswitch: false
      // })
    }
    this.props.clearHomeData()
    await this.props.setNetwork(network)
    // this.getDefaultView()
  }
  setAlarmCarrierData = (data) => {
    this.setState({ alarmGridData: data })
  }
  onAtollRefresh = () => {
    this.setState({
      includeSelectedArray: [],
      excludeSelectedArray: [],
      selectedIncludeExcludeObj: { selectedRowsIE: [], action: 'Reset' }
    })
  }
  setLayoutModel = (model) => {
    model.setOnAllowDrop(this.allowDrop)
    this.setState({ model: model })
  }
  closeSidePanel = () => {
    const config = this.state.model.toJson()
    config.borders[0].selected = -1
    this.setLayoutModel(Model.fromJson(config))
  }

  clearData = () => {
    this.props.clearHomeData()
    // this.setState({ plottedMarkets: [], activeKPIs: [], activeMarketKPIs: [] })
  }
  setEnbChart = (bflag) => {
    if (bflag) {
      this.setState((prevState) => ({
        enbChartRefreshTrigger: (prevState.enbChartRefreshTrigger || 0) + 1
      }))
    }
  }
  setKPIChart = (bflag) => {
    if (bflag) {
      this.setState((prevState) => ({
        kpiChartRefreshTrigger: (prevState.kpiChartRefreshTrigger || 0) + 1
      }))
    }
  }

  handleRefreshCallback = () => {
    if (!isEcdsHomeRoute(window.location.pathname)) return

    const markets = this.props.currentView?.view?.chartview?.markets ?? []
    if (markets.length === 0) return

    // This triggers ALL grids and charts via the existing buttonClicked flow
    this.setButtonClicked(true)
  }

  resetProgressBar = () => {
    this.setState((prevState) => ({
      refreshResetKey: prevState.refreshResetKey + 1
    }))
  }

  factory(node) {
    const plottedMarkets = this.props.currentView.view?.chartview?.markets ?? []
    const activeKPIs = this.props.currentView?.view?.chartview?.enb_kpis ?? []
    const activeMarketKPIs = this.props.currentView?.view?.chartview?.market_kpis ?? []

    // save state in flexlayout node tree
    const component = node.getComponent()
    this.isMaximized = node._model._maximizedTabSet ? true : false
    if (component === 'region_summary') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <RegionSummaryTable
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            region={this.props.region}
            vendor={this.props.vendor}
            updateView={this.props.updateView}
            viewComponentName={'regionGridConfig'}
            currentView={this.props.currentView}
            network={this.props.technology}
            setTechnology={this.props.setTechnology}
            userView={this.props.currentView?.view?.regionGridConfig}
            disableButtonRegion={this.disableSwitchesRegion}
            isViewLoaded={this.props.isViewLoaded}
            setButtonClicked={this.setButtonClicked}
            buttonClicked={this.state.buttonClicked}
          />
        </ErrorBoundary>
      )
    } else if (component === 'alarmed_carrier') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <AlarmedCarrierTable
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.alarmGridConfig}
            updateView={this.props.updateView}
            viewComponentName={'alarmGridConfig'}
            currentView={this.props.currentView}
            selectedRowKey={this.state.selectedRowKey}
            onRowSelection={this.onRowSelection}
            disableButtonAlarm={this.disableSwitchesAlarm}
            selectedIncludeExcludeObj={this.state.selectedIncludeExcludeObj}
            includeSelectedArray={this.state.includeSelectedArray}
            excludeSelectedArray={this.state.excludeSelectedArray}
            setKillerUETriangleData={this.setKillerUETriangleData}
            setAlarmCarrierData={this.setAlarmCarrierData}
            getSavedNotesFromNotesGrid={this.state.selectedNotesCKArray}
            getDeletedNotesFromNotesGrid={this.state.removeNotesCKArray}
            isViewLoaded={this.props.isViewLoaded}
            region={this.props.region}
            vendor={this.props.vendor}
            network={this.props.technology}
            setTechnology={this.props.setTechnology}
            enbgnbChartLink={this.state.selectedAlarmNotesLinkObj}
            currentViewFromViewLoad={this.props.currentView}
            resetEnbDataAlarmGrid={this.state.resetEnbInGrid}
            setEnbChart={this.setEnbChart}
            setKPIChart={this.setKPIChart}
            setButtonClicked={this.setButtonClicked}
            buttonClicked={this.state.buttonClicked}
            setCarrierWithNotes={this.setCarrierWithNotes}
            carrierWithNotes={this.state.carrierWithNotes}
            setCarrierWithNMCTickets={this.setCarrierWithNMCTickets}
            carrierWithNMCTickets={this.state.carrierWithNMCTickets}
            setDeletedCarrierNotes={this.setDeletedCarrierNotes}
            deletedCarrierNotes={this.state.deletedCarrierNotes}
            refreshAlarmConfFlag={this.state.refreshAlarmConfFlag}
            alarmProfileSelected={this.state.alarmProfileSelected}
            setRefreshAlarmConfFlag={this.setRefreshAlarmConfFlag}
            profileIdForOlderView={this.state.profileIdForOlderView}
            setRemovedCarriersFromAlarmGrid={this.setRemovedCarriersFromAlarmGrid}
          />
        </ErrorBoundary>
      )
    } else if (component === 'killerue_triangle') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <KillerUETriangleGrid
            key={this.props.region + this.props.technology + this.props.currentView?.viewname || ''}
            userView={this.props.currentView?.view?.killerUETriangleConfig}
            updateView={this.props.updateView}
            viewComponentName={'killerUETriangleConfig'}
            killerUEHomeTriangleData={this.state.killerUEHomeTriangleData}
            network={this.props.technology}
            setTechnology={this.props.setTechnology}
            region={this.props.region}
          />
        </ErrorBoundary>
      )
    } else if (component === 'eNB_chart') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <ENBCharts
            key={`home-${this.props.region}-${this.props.technology}`}
            view={this.props.currentView?.viewname}
            refreshFormat={this.props.homeRefreshInterval}
            network={this.props.technology}
            region={this.props.region}
            vendor={this.props.vendor}
            Zoom_ENB={this.props.currentView?.view?.Zoom_ENB ?? true}
            getAlarmNotesLinkObj={this.getAlarmNotesLinkObj}
            resetEnbChartLinkInGrid={this.resetEnbChartLinkInGrid}
            btriggerAPI={this.state.enbChartRefreshTrigger}
            setEnbChart={this.setEnbChart}
            markets300Enabled={this.state.markets300Enabled}
            MarketOptions={this.state.MarketOptions}
            buttonClicked={this.state.buttonClicked}
            setButtonClicked={this.setButtonClicked}
          />
        </ErrorBoundary>
      )
    } else if (component === 'kpi_charts') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <KPICharts
            key={`home-${this.props.region}-${this.props.technology}`}
            newViewLoaded={this.props.currentView?.viewname}
            refreshFormat={this.props.currentView?.refresh || this.props.homeRefreshInterval}
            network={this.props.technology}
            region={this.props.region}
            vendor={this.props.vendor}
            currentView={this.props.currentView}
            Zoom_TREND={this.props.currentView?.view?.Zoom_TREND ?? true}
            btriggerAPI={this.state.kpiChartRefreshTrigger}
            setKPIChart={this.setKPIChart}
            marketTrendOffset={this.state.marketTrendOffset}
            markets300Enabled={this.state.markets300Enabled}
            MarketOptions={this.state.MarketOptions}
            buttonClicked={this.state.buttonClicked}
            setButtonClicked={this.setButtonClicked}
          />
        </ErrorBoundary>
      )
    } else if (component === 'Grid_3') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <NotesGridTableNew
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.userNotesAndAtollGridConfigHome}
            updateView={this.props.updateView}
            viewComponentName={'userNotesAndAtollGridConfigHome'}
            currentView={this.props.currentView}
            alarmGridData={this.state.alarmGridData}
            selectedRowKey={this.state.selectedRowKey}
            onRowSelection={this.onRowSelection}
            getIncludeExcludeArray={this.getIncludeExcludeArray}
            setIncludeSelectedArray={this.setIncludeSelectedArray}
            setExcludeSelectedArray={this.setExcludeSelectedArray}
            includeSelectedArray={this.state.includeSelectedArray}
            excludeSelectedArray={this.state.excludeSelectedArray}
            screenname={'home'}
            network={this.props.technology}
            setTechnology={this.props.setTechnology}
            region={this.props.region}
            vendor={this.props.vendor}
            getNotesCKArray={this.getNotesCKArray}
            removeNotesCKArray={this.removeNotesCKArray}
            onAtollRefresh={this.onAtollRefresh}
            isViewLoaded={this.props.isViewLoaded}
            historicalFlag={this.state.historicalFlag}
            setHistoricalFlag={this.setHistoricalFlag}
            enbgnbChartLink={this.state.selectedAlarmNotesLinkObj}
            currentViewFromViewLoad={this.props.currentView}
            resetEnbDataNotesGrid={this.state.resetEnbInGrid}
            setButtonClicked={this.setNotesButtonClicked}
            buttonClicked={this.state.notesButtonClicked}
            setCarrierWithNotes={this.setCarrierWithNotes}
            carrierWithNotes={this.state.carrierWithNotes}
            setCarrierWithNMCTickets={this.setCarrierWithNMCTickets}
            carrierWithNMCTickets={this.state.carrierWithNMCTickets}
            setDeletedCarrierNotes={this.setDeletedCarrierNotes}
            deletedCarrierNotes={this.state.deletedCarrierNotes}
            removedCarriersFromAlarmGrid={this.state.removedCarriersFromAlarmGrid}
          />
        </ErrorBoundary>
      )
    } else if (component === 'historicalnotes') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <HistoricalNotesGridTable
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.historicalNotesGridConfig}
            updateView={this.props.updateView}
            viewComponentName={'historicalNotesGridConfig'}
            currentView={this.props.currentView}
            network={this.props.technology}
            setTechnology={this.props.setTechnology}
            region={this.props.region}
            vendor={this.props.vendor}
            isViewLoaded={this.props.isViewLoaded}
            historicalFlag={this.state.historicalFlag}
            setHistoricalFlag={this.setHistoricalFlag}
          />
        </ErrorBoundary>
      )
    } else if (component === 'userviews') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <div style={{ height: '100%', textAlign: 'center', padding: '5px', overflowY: 'auto' }}>
            <SaveView
              setTechnology={this.props.setTechnology}
              screen={this.props.screenName}
              region={this.props.region}
              technology={this.props.technology}
              showRefresh={this.props.showRefresh}
              refreshOptions={REFRESH_OPTIONS_2MIN}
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
            />
            <LoadView
              parentProps={{
                viewComponentName: 'viewListTable',
                updateView: this.props.updateView,
                userView: this.props.currentView?.view?.viewListTable
              }}
              currentView={this.props.currentView}
              screen={this.props.screenName}
              region={this.props.region}
              technology={this.props.technology}
              loadView={this.props.saveView}
              vendor={this.props.vendor}
              userViews={this.props.userViews}
              updateViews={this.props.updateViews}
              screenName='home'
              closeSidePanel={this.closeSidePanel}
              clearConfig={this.clearData}
            />
          </div>
        </ErrorBoundary>
      )
    } else if (component === 'chartconfiguration') {
      const isDMCRegion = this.props.vendor === 'MNI' && !this.props.region.includes('_MNI')

      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div
            key={`home-${this.props.region}-${this.props.technology}`}
            className='flex flex-col justify-center gap-2 p-4'
            style={{ maxHeight: '92vh', overflowX: 'auto', overflowY: 'auto' }}
          >
            <div style={{ minHeight: '90vh' }}>
              <MiniAccordion title='Chart Configuration' value='item-1' defaultValue='item-1'>
                <Grid>
                  {this.props.vendor === 'ECDS' && this.props.technology === '4G' && (
                    <Grid.Row columns={2} style={{ marginTop: '0px', paddingBottom: '30px', paddingTop: '0px' }}>
                      <Grid.Column width={7} style={{ textAlign: 'left' }}>
                        <ChartUtil
                          name={Toggle300_Label}
                          chartZoomFlag={this.state.markets300Enabled}
                          updateView={this.props.updateView}
                          onClickZoom={this.onClickToggle300}
                        />
                      </Grid.Column>
                      <Grid.Column width={9} style={{ textAlign: 'center' }}></Grid.Column>
                    </Grid.Row>
                  )}
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>
                        Markets <Asterisk />
                      </Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'center' }}>
                      <CheckboxMultiSelect
                        placeholder='Markets'
                        options={this.state.MarketOptions}
                        value={this.getSelectedMarketOptions(plottedMarkets)}
                        onChange={(values) => this.onChangeMarketDropdown(values.map((e) => e.value))}
                        labelKey='label'
                        valueKey='value'
                        id='chart-markets'
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>{this.props.technology === '4G' ? 'ENB Chart KPIs' : 'GNB Chart KPIs'}</Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'center' }}>
                      <CheckboxMultiSelect
                        options={this.state.KPIOptions}
                        value={activeKPIs.map((value) => ({ value }))}
                        onChange={(values) => this.onChangeKPIDropdown(values.map((e) => e.value))}
                        labelKey='label'
                        valueKey='value'
                        id='chart-kpis'
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>Market Trend Chart KPIs</Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'center' }}>
                      <CheckboxMultiSelect
                        options={this.state.MarketKPIOptions}
                        value={activeMarketKPIs.map((value) => ({ value }))}
                        onChange={(values) => this.onChangeMarketKPIDropdown(values.map((e) => e.value))}
                        labelKey='label'
                        valueKey='value'
                        id='trend-kpis'
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>Offset</Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'left' }}>
                      <Select
                        options={[
                          {
                            label: 'None',
                            value: ''
                          },
                          {
                            label: '1 Min',
                            value: '1'
                          },
                          {
                            label: '2 Min',
                            value: '2'
                          },
                          {
                            label: '3 Min',
                            value: '3'
                          },
                          {
                            label: '4 Min',
                            value: '4'
                          },
                          {
                            label: '5 Min',
                            value: '5'
                          }
                        ]}
                        isDisabled={activeMarketKPIs.length === 0}
                        defaultValue={{ value: '', label: 'None' }}
                        onChange={this.setMarketTrendOffset}
                        value={this.state.marketTrendOffset || ''}
                        menuPortalTarget={document.body}
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row style={{ marginTop: '20px', paddingBottom: '70px' }} md={1}>
                    <Grid.Column style={{ textAlign: 'center' }}>
                      <Button
                        id='fetch-chart'
                        className=' self-center'
                        disabled={plottedMarkets.length > 0 ? false : true}
                        onClick={() => {
                          this.props.setChartFilterFlag(false)
                          this.setConfiguration()
                          this.closeSidePanel()
                          this.setButtonClicked(true)
                          this.setNotesButtonClicked(true)
                          this.setState({ refreshAlarmConfFlag: true })
                        }}
                      >
                        Apply
                      </Button>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </MiniAccordion>
              {!isDMCRegion && (
                <MiniAccordion title='Alarm Profile Configuration' value='item-2'>
                  <AlarmConfigurationTable
                    updateView={this.props.updateView}
                    currentView={this.props.currentView}
                    onProfileSelected={this.setAlarmProfileSelected}
                    profileID={this.setProfileID}
                  />
                </MiniAccordion>
              )}
            </div>
          </div>
        </ErrorBoundary>
      )
    }
  }
  updateCollapsibleTabs = (obj) => {
    const tabsData = this.state.collapsibleWithTabsJSON
    for (let i = 0; i < tabsData.length; i++) {
      if (tabsData[i].id === obj.id) {
        tabsData[i].isOpen = true
      } else {
        tabsData[i].isOpen = false
      }
    }
    this.setState({
      collapsibleActiveTabId: obj.id,
      collapsibleWithTabsJSON: tabsData
    })
  }

  onChangeKPIDropdown = (e) => {
    const chartview = this.props.currentView?.view?.chartview
    const update = { ...chartview, enb_kpis: e }
    this.props.updateView('chartview', update)
  }
  onChangeMarketKPIDropdown = (e) => {
    const chartview = this.props.currentView?.view?.chartview
    const update = { ...chartview, market_kpis: e }
    this.props.updateView('chartview', update)
  }

  onChangeMarketDropdown = (e) => {
    // Flatten the array in case some values are arrays (grouped markets)
    const flattenedMarkets = e.reduce((acc, market) => {
      if (Array.isArray(market)) {
        return acc.concat(market)
      } else {
        return acc.concat([market])
      }
    }, [])

    const chartview = this.props.currentView?.view?.chartview
    const update = { ...chartview, markets: flattenedMarkets }
    this.props.updateView('chartview', update)
    this.setRefreshAlarmConfFlag(false)
  }

  setConfiguration = () => {
    const plottedMarkets = this.props.currentView.view?.chartview?.markets ?? []
    const activeKPIs = this.props.currentView?.view?.chartview?.enb_kpis ?? []
    const activeMarketKPIs = this.props.currentView?.view?.chartview?.market_kpis ?? []
    const offset = this.props.currentView?.view?.offset ?? ''
    this.setState({ marketTrendOffset: offset })
    this.props.activateKPI(activeKPIs)
    this.props.activateMarketKPI(activeMarketKPIs)
    this.props.activateMarket(plottedMarkets) //
    setTimeout(() => {
      this.props.setChartFilterFlag(true)
      this.props.setNotesAtollFlag(true)
    }, 1000)
  }

  iconFactory = (node) => {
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
    if (node.getId() === 'chart') {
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
    if (node.getId() === 'historicalnotes') {
      return (
        <>
          <span>
            <img
              alt='commentIcon'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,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'
            />
          </span>
        </>
      )
    }
    return
  }

  disableSwitchesRegion = (flag) => {
    this.setState({ disableSwitchRegion: flag })
  }
  disableSwitchesAlarm = (flag) => {
    this.setState({ disableSwitchAlarm: flag })
  }
  getLayout = () => {
    const model = this.state.model
    const config = model.toJson()
    config.borders[0].selected = -1
    return config
  }

  setMarketTrendOffset = (value) => {
    this.setState({ marketTrendOffset: value })
    this.props?.updateView('offset', value)
  }

  render() {
    const refreshVal = this.props.currentView?.refresh || 'norefresh'
    const delay = String(REFRESH_INTERVAL_MS[refreshVal] || 0)
    const hasMarkets = (this.props.currentView?.view?.chartview?.markets ?? []).length > 0
    const showProgressLoader = refreshVal !== 'norefresh' && delay !== '0' && hasMarkets
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
        {showProgressLoader && (
          <div style={{ flexShrink: 0, width: '100%' }}>
            <ProgressLoader
              refresh={refreshVal}
              interval={delay}
              callback={this.handleRefreshCallback}
              resetKey={this.state.refreshResetKey}
            />
          </div>
        )}
        <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
          <Layout
            model={this.state.model}
            factory={this.factory.bind(this)}
            font={{ size: '12px' }}
            iconFactory={(e) => this.iconFactory(e)}
            ref={this.layoutRef}
          />
        </div>
      </div>
    )
  }
}

HomeScreenLayout.propTypes = {
  selectedRowKey: PropTypes.string,
  region: PropTypes.string,
  currentView: PropTypes.object,
  updateView: PropTypes.func,
  setRefreshInterval: PropTypes.func,
  screenHeading: PropTypes.func,
  clearHomeData: PropTypes.func,
  setChartFilterFlag: PropTypes.func,
  setNotesAtollFlag: PropTypes.func,
  activateMarket: PropTypes.func,
  activateKPI: PropTypes.func,
  activateMarketKPI: PropTypes.func,
  setNetwork: PropTypes.func,
  homeScreenLayout: PropTypes.object,
  setTotalMarkets: PropTypes.func,
  setTotalMarketKPIs: PropTypes.func,
  vendor: PropTypes.string,
  setTotaleNBKPIs: PropTypes.func,
  setHomeViewData: PropTypes.func,
  setNewViewLoaded: PropTypes.func,
  setViewData: PropTypes.func,
  homeRefreshInterval: PropTypes.string,
  newViewLoaded: PropTypes.bool,
  setScreenName: PropTypes.func,
  showPopup: PropTypes.bool,
  screenName: PropTypes.string,
  showRefresh: PropTypes.bool,
  saveView: PropTypes.func,
  technology: PropTypes.string,
  updateViews: PropTypes.func,
  userViews: PropTypes.array,
  setTechnology: PropTypes.func,
  isViewLoaded: PropTypes.bool,
  resetUserView: PropTypes.func
}

const mapStateToProps = (state) => {
  return {
    kpis: state.HomeReducer.kpis,
    marketKpis: state.HomeReducer.marketKpis,
    // selected_kpis: state.HomeReducer.selected_kpis,
    // selected_market_kpis: state.HomeReducer.selected_market_kpis,
    markets: state.HomeReducer.markets,
    // selected_markets: state.HomeReducer.selected_markets,
    resizeKPIChart: state.HomeReducer.resizeKPIChart,
    resizeENBChart: state.HomeReducer.resizeENBChart,
    // region: state.LoginReducer.region,
    // vendor: state.LoginReducer.vendor,
    // network: state.HomeReducer.network,
    homeScreenLayout: state.HomeReducer.homeScreenLayout,
    newViewLoaded: state.UserReducer.newViewLoaded,
    homeRefreshInterval: state.HomeReducer.refreshInterval,
    showPopup: state.UserReducer.showPopup,
    mapToHomeFilters: state.HomeReducer.mapToHomeFilters
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    activateKPI: (kpis) => dispatch(activateKPI(kpis)),
    activateMarketKPI: (kpis) => dispatch(activateMarketKPI(kpis)),
    activateMarket: (markets) => dispatch(activateMarket(markets)),
    setChartFilterFlag: (flag) => dispatch(setChartFilterFlag(flag)),
    setNotesAtollFlag: (flag) => dispatch(setNotesAtollFlag(flag)),
    setTotalMarkets: (markets) => dispatch(setTotalMarkets(markets)),
    setTotaleNBKPIs: (kpis) => dispatch(setTotaleNBKPIs(kpis)),
    setTotalMarketKPIs: (marketKpis) => dispatch(setTotalMarketKPIs(marketKpis)),
    setNetwork: (payload) => dispatch(setNetwork(payload)),
    setHomeViewData: (payload) => dispatch(setHomeViewData(payload)),
    setViewData: (payload) => dispatch(setViewData(payload)),
    setNewViewLoaded: (payload) => dispatch(setNewViewLoaded(payload)),
    clearHomeData: () => dispatch(clearHomeData()),
    screenHeading: (header) => dispatch({ type: 'SCREENHEADING', payload: header }),
    setRefreshInterval: (payload) => dispatch(setRefreshInterval(payload)),
    setScreenName: (payload) => dispatch(setScreenName(payload)),
    setConfigurationApplied: (payload) => dispatch(setConfigurationApplied(payload)),
    dispatch: (action) => dispatch(action)
  }
}

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(HomeScreenLayout))

