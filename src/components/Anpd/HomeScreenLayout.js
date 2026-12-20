import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import RegionSummaryTable from './RegionSummaryTable'
import AlarmedCarrierTable from './AlarmedCarrierTable'
import NotesGridTable from '../../HomeScreen/NotesGridTable'
import NotesGridTableNew from '../../HomeScreen/NotesGridTableNew'
import HistoricalNotesGridTable from '../../HomeScreen/HistoricalNotesGridTable'
import ENBCharts from './ENBCharts'
import KPICharts from './KPICharts'
import SaveView from '../../UserView/SaveView2'
import LoadView from '../../UserView/LoadView2'
import { Grid } from 'semantic-ui-react'
import {
  activateKPI,
  activateMarketKPI,
  activateMarket,
  setChartFilterFlag,
  setTotalMarkets,
  setTotaleNBKPIs,
  setTotalMarketKPIs,
  setNetwork,
  setHomeViewData,
  clearHomeData,
  setRefreshInterval
} from '../../../store/actions/HomeActions'
import { Actions, Model, Layout } from 'flexlayout-react'
import 'flexlayout-react/style/light.css'
import '../../../css/HomeScreen.css'
import { fetchHomeChartData, fetchStatTableData, fetchMarketData, fetchANPDDropdownVal } from '../../../api/actions'
import { API_Config } from '../../../config/APIConfig'
import { setViewData, setNewViewLoaded, setScreenName } from '../../../store/actions/UserActions'
import { setConfigurationApplied } from '../../../store/actions/MapActions'
import { gotoConstants } from '../../../Constants'
import '../../../App.css'
import KillerUETriangleGrid from './KillerUETriangleGrid'
import { getRegionMarketMapping } from './getRegionMarketMapping'
import { CheckboxMultiSelect } from 'components/ui/CheckboxMultiSelect'
import { Label } from 'components/ui/Label'
import { Asterisk } from 'components/ui/Asterisk'
import { Button } from 'components/ui/Button'
import { json } from './layout'
import { ErrorBoundary } from 'components/ErrorBoundary/ErrorBoundary'
import { ErrorFallback } from 'components/ErrorBoundary/ErrorFallback'
import AlarmConfigurationTable from 'components/AlarmConfigurationTable'
import MiniAccordion from 'components/ui/MiniAccordion'
import ProgressLoader from '../../../components/Header/NewProgressLoader'
import { REFRESH_OPTIONS_2MIN, REFRESH_INTERVAL_MS } from '../../../constantsRefreshOptions'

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
      model: Model.fromJson(json),
      // activeKPIs: [],
      // activeMarketKPIs: [],
      // plottedMarkets: [],
      collapsibleWithTabsJSON: _collapsibleWithTabsJSON,
      collapsibleActiveTabId: 'KPIs',
      KPIOptions: [],
      MarketOptions: [],
      MarketKPIOptions: [],
      // defaultswitch: false,
      disableSwitchRegion: false,
      disableSwitchAlarm: false,
      selectedRowKey: '',
      selectedIncludeExcludeObj: {},
      deletedCarrierNotes: [],
      includeSelectedArray: [],
      excludeSelectedArray: [],
      killerUEHomeTriangleData: {},
      selectedNotesCKArray: [],
      removeNotesCKArray: [],
      historicalFlag: false,
      ANPDRegionList: [],
      clientSelectedRegion: [],
      marketOptionsOnLoad: [],
      marketRegionMappingOnLoad: {},
      marketReginMappingOnApply: {},
      applyButtonClicked: false,
      notesButtonClicked: false,
      selectedAlarmNotesLinkObj: {},
      resetEnbInGrid: '',
      alarmProfileSelected: null,
      refreshAlarmConfFlag: false,
      profileIdForOlderView: '',
      ANPDRegionValueLabelList: [],
      refreshResetKey: 0,
      isHomeDataLoaded: false,
      kpiChartsRefreshTrigger: 0,
      enbChartsRefreshTrigger: 0,
      alarmGridRefreshTrigger: 0,
      regionGridRefreshTrigger: 0
    }
    this.state.model.setOnAllowDrop(this.allowDrop)
    this.layoutRef = React.createRef()
  }
  isMaximized = false
  maximisedIndex = 0
  getANPDRegionNameArr = []
  allowDrop(dragNode, dropInfo) {
    const dropNode = dropInfo.node

    // // prevent non-border tabs dropping into borders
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

  setHistoricalFlag = (flag) => {
    this.setState({ historicalFlag: flag })
  }
  setCarrierWithNotes = (data) => {
    this.setState({ carrierWithNotes: data })
  }
  setDeletedCarrierNotes = (data) => {
    this.setState({ deletedCarrierNotes: data })
  }

  onRowSelection = (selectedRowKey) => {
    selectedRowKey && this.setState({ selectedRowKey })
  }

  getIncludeExcludeArray = (data) => {
    this.setState({ selectedIncludeExcludeObj: data })
  }

  includeSelectedArray = (data) => {
    this.setState({ includeSelectedArray: data })
  }

  excludeSelectedArray = (data) => {
    this.setState({ excludeSelectedArray: data })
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
    console.log('removeNotesCKArray', data)
  }
  setRefreshAlarmConfFlag = (data) => {
    this.setState({ refreshAlarmConfFlag: data })
  }

  setAlarmProfileSelected = (data) => {
    this.setState({ alarmProfileSelected: data })
  }

  getANPDRegionFromDS = async (dataSource) => {
    let responseData = []
    const ddOptions = []
    const requestBody = {
      primarySourceFeed: dataSource,
      role: getCookie('role') ? getCookie('role').toLowerCase() : ''
    }
    const response = await fetchANPDDropdownVal(requestBody, API_Config['ANPD'].getRegionDetailsANPD)
    responseData = response
    responseData.forEach((data) => {
      ddOptions.push({ value: data.value, label: data.region })
    })
    return ddOptions
  }
  getAlarmNotesLinkObj = (selectedObjFromChart) => {
    this.setState({ selectedAlarmNotesLinkObj: selectedObjFromChart })
  }
  resetEnbChartLinkInGrid = (data) => {
    this.setState({ resetEnbInGrid: data })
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

  setNotesButtonClicked = (flag) => {
    this.setState({ notesButtonClicked: flag })
  }

  componentDidMount() {
    // if (!this.props.region) {
    //   window.location.href = '/DefaultScreen'
    //   return
    // }

    if (this.props.technology) {
      this.props.setNetwork(this.props.technology)
    }

    if (this.props.currentView.viewname !== '' && localStorage.getItem(gotoConstants.HOMENETWORKDETAILS) === null) {
      if (this.props.currentView?.view?.layout) {
        const temp = this.props.currentView?.view?.layout

        const model = Model.fromJson(temp)
        model.setOnAllowDrop(this.allowDrop)
        this.setState({ model: model })
      }

      if (this.props.currentView?.refresh) {
        this.props.setRefreshInterval(this.props.currentView?.refresh)
      }

      //this.setConfiguration()
    }

    this.props.setScreenName('home')
    if (localStorage.getItem(gotoConstants.HOMENETWORKDETAILS)) {
      const toggleVal = localStorage.getItem(gotoConstants.HOMENETWORKDETAILS)
      this.props.setNetwork(toggleVal)
      this.props.setTechnology(toggleVal)
      this.setRegionValue(toggleVal === gotoConstants.FIVEG)
    }
    this.props.screenHeading('Home')
    document.title = 'Home'

    //commented below code enable it after KPI's are added fro anpdHome
    // Only fetch KPIs if not already loaded in Redux
    if (this.props.currentView?.viewname === '') {
      this.getKpiList().then((res) => {
        const KPIOptions = []
        res?.data &&
          res?.data?.forEach((kpi) => {
            KPIOptions.push({ id: kpi, value: kpi, label: kpi })
          })
        this.setState({ KPIOptions: KPIOptions })
        this.props.setTotaleNBKPIs(res.data)
      })

      // Only fetch Market KPIs if not already loaded in Redux
      this.getMarketKpiList().then((res) => {
        const MarketKPIOptions = []
        res &&
          res?.forEach((kpi) => {
            MarketKPIOptions.push({ id: kpi, value: kpi, label: kpi })
          })
        this.setState({ MarketKPIOptions: MarketKPIOptions })
        this.props.setTotalMarketKPIs(res)
      })
    } else {
      // If a view is already loaded, restore KPI options from Redux if available
      if (this.props.kpis && this.props.kpis.length > 0) {
        const KPIOptions = this.props.kpis.map((kpi) => ({ id: kpi, value: kpi, label: kpi }))
        this.setState({ KPIOptions })
      }
      if (this.props.marketKpis && this.props.marketKpis.length > 0) {
        const MarketKPIOptions = this.props.marketKpis.map((kpi) => ({ id: kpi, value: kpi, label: kpi }))
        this.setState({ MarketKPIOptions })
      }
    }

    this.getMarkets().then((res) => {
      const MarketOptions = []

      Object.entries([res]).forEach(([key, value]) => {
        Object.entries(value).forEach((mkt) => {
          mkt[1].forEach((det) => {
            MarketOptions.push({ id: det, value: det, label: det })
          })
        })
      })
      // if(marketAnpdOpt.length !=0){
      // setMarketOptionsANPD(marketAnpdOpt)
      // setMarketOptionsANPDALLOnLoad(marketAnpdOpt)
      // }
      // res &&
      //   res.Market.forEach((market) => {
      //     MarketOptions.push({ id: market, value: market, label: market })
      //   })
      //remove duplicates in markets
      const marketOptFiltered = MarketOptions.filter((obj, index) => {
        return index === MarketOptions.findIndex((o) => obj.id === o.id)
      })
      this.setState({ MarketOptions: marketOptFiltered })
      this.setState({ marketOptionsOnLoad: marketOptFiltered })
      this.setState({ marketRegionMappingOnLoad: res })
      this.props.setTotalMarkets(marketOptFiltered)
    })

    this.props.activateKPI(this.props.currentView?.view?.chartview?.enb_kpis ?? [])
    this.props.activateMarketKPI(this.props.currentView?.view?.chartview?.market_kpis ?? [])
    this.props.activateMarket(this.props.currentView.view?.chartview?.markets ?? [])
    this.props.setRefreshInterval('norefresh')

    this.getANPDRegionFromDS('AMF').then((res) => {
      const regionListModified = [...res].map((data) => {
        this.getANPDRegionNameArr.push(data.label)
        return {
          value: data.label,
          label: data.label
        }
      })
      //regionListModified.unshift({ value: '', label: 'No Region' })
      this.setState({ ANPDRegionList: regionListModified })
      this.setState({ ANPDRegionValueLabelList: res })
      const getRegionValFromView = this?.props?.currentView?.view?.clientSelectedRegion
      if (getRegionValFromView != undefined) {
        this.setState({ clientSelectedRegion: getRegionValFromView })
      } else {
        this.setState({ clientSelectedRegion: [] })
      }
      if (this.props.currentView?.refresh) {
        this.props.setRefreshInterval(this.props.currentView?.refresh)
      }
      //ANPDRegionList = regionListModified
      if (
        this.props.currentView.viewname !== '' &&
        localStorage.getItem(gotoConstants.HOMENETWORKDETAILS) === null &&
        window.location.href.match('anpdHome') !== null
      ) {
        this.setState({ applyButtonClicked: false })
        this.setConfiguration()
      }
    })
    if (localStorage.getItem('gotoStoreANPD')) {
      const inputCondition = JSON.parse(localStorage.getItem('gotoStoreANPD'))
      setTimeout(() => {
        const chartview = this.props.currentView?.view?.chartview || {}
        // this.props.updateView('markets', inputCondition.Market_5G)
        const update = { ...chartview, markets: [+inputCondition.mktGnbDuSectorCarrier.split('.')[0]] }
        const gotoSelectedRegion =
          this.state.ANPDRegionValueLabelList.filter(
            (e) => e.value?.toLowerCase() === inputCondition.Region?.toLowerCase()
          )[0]?.label || ''
        this.props.updateView('clientSelectedRegion', [gotoSelectedRegion])
        this.setState({ clientSelectedRegion: [gotoSelectedRegion] })
        this.props.updateView('chartview', update)
        localStorage.removeItem('gotoStoreANPD')
        this.setConfiguration()
      }, 3000)
    }
  }

  getMarkets = async () => {
    const response = await fetchMarketData(
      { vendor: 'ANPD', region: [''] },
      API_Config['ANPD'].marketsUrl,
      '_' + this.props.technology
    )
    return response[0] ? response[0].resultData[0].Market : ''
  }
  getKpiList = async () => {
    let responseData = []
    const requestBody = {
      network: this.props.technology
    }
    const response = await fetchStatTableData(requestBody, API_Config['ANPD'].homeKpiUrl, this.props.technology)
    responseData = response
    return responseData
  }
  getMarketKpiList = async () => {
    let responseData = []
    const requestBody = {
      network: this.props.technology
    }
    const response = await fetchHomeChartData(requestBody, API_Config['ANPD'].marketKpiUrl, this.props.technology)
    responseData = response
    return responseData
  }
  componentDidUpdate = async (prevProps) => {
    if (prevProps.selectedRowKey !== this.props.selectedRowKey) {
      this.setState({ selectedRowKey: this.props.selectedRowKey })
    }
    if (prevProps.technology !== this.props.technology) {
      this.clearData()
      await this.props.setNetwork(this.props.technology)
    }
    if (prevProps.region !== this.props.region) {
      // const network = '4G'
      this.clearData()
      // await this.props.setNetwork(network)
      // this.getDefaultView()
    }

    if (this.props.homeRefreshInterval !== this.props.currentView?.refresh) {
      this.props.setRefreshInterval(this.props.currentView?.refresh)
    }

    if (prevProps.region !== this.props.region || prevProps.technology !== this.props.technology) {
      this.props.setRefreshInterval('norefresh')
      //commented below code enable it after KPI's are added fro anpdHome
      // this.getKpiList().then((res) => {
      //   const KPIOptions = []
      //   res.data.forEach((kpi) => {
      //     KPIOptions.push({ id: kpi, value: kpi, label: kpi })
      //   })
      //   this.setState({ KPIOptions: KPIOptions })
      //   this.props.setTotaleNBKPIs(res.data)
      // })
      // this.getMarketKpiList().then((res) => {
      //   const MarketKPIOptions = []
      //   res.forEach((kpi) => {
      //     MarketKPIOptions.push({ id: kpi, value: kpi, label: kpi })
      //   })
      //   this.setState({ MarketKPIOptions: MarketKPIOptions })
      //   this.props.setTotalMarketKPIs(res)
      // })

      this.getMarkets().then((res) => {
        const MarketOptions = []
        // res &&
        //   res.Market.forEach((market) => {
        //     MarketOptions.push({ id: market, value: market, label: market })
        //   })
        Object.entries([res]).forEach(([key, value]) => {
          Object.entries(value).forEach((mkt) => {
            mkt[1].forEach((det) => {
              MarketOptions.push({ id: det, value: det, label: det })
            })
          })
        })
        //remove duplicates in markets
        const marketOptFiltered = MarketOptions.filter((obj, index) => {
          return index === MarketOptions.findIndex((o) => obj.id === o.id)
        })
        if (!this.props.currentView?.viewname || this.props.currentView.viewname === '') {
          this.setState({ MarketOptions: marketOptFiltered })
        } else {
          this.setState({ MarketOptions: marketOptFiltered })
        }
        this.props.setTotalMarkets(marketOptFiltered)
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

    if (
      this?.props?.currentView?.view?.layout &&
      prevProps?.currentView?.view?.layout !== this?.props?.currentView?.view?.layout
    ) {
      const temp = this.props.currentView?.view?.layout

      const model = Model.fromJson(temp)
      model.setOnAllowDrop(this.allowDrop)
      const getRegionValFromView = this?.props?.currentView?.view?.clientSelectedRegion
      if (getRegionValFromView != undefined) {
        this.setState({ clientSelectedRegion: getRegionValFromView })
      } else {
        this.setState({ clientSelectedRegion: [] })
      }
      this.setState({ model: model }, () => {
        // this.setConfiguration()
      })
    }
    if (
      !localStorage.getItem('gotoStoreANPD') &&
      prevProps?.currentView?.viewname !== this.props.currentView?.viewname &&
      this.state.ANPDRegionList.length > 0 &&
      window.location.href.match('anpdHome') !== null
    ) {
      this.setState({ applyButtonClicked: false })
      this.setConfiguration()
    }
    if (prevProps.currentView?.refresh !== this.props.currentView?.refresh) {
      this.resetProgressBar()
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

  onRegionChange = (regionVal) => {
    const marketAnpdOpt = []
    const selectedMarkets = []
    const getMarketOptionsOnLoad = this.state.marketOptionsOnLoad
    const getMarketRegionMappingOnLoad = this.state.marketRegionMappingOnLoad
    if (regionVal.length > 0) {
      if (regionVal[0] === '') {
        //setMarketOptionsANPD(marketOptionANPDAllOnLoad)
        this.setState({ MarketOptions: getMarketOptionsOnLoad })
      } else {
        Object.entries([getMarketRegionMappingOnLoad]).forEach(([key, value]) => {
          Object.entries(value).forEach((mkt, key) => {
            regionVal.forEach((reg) => {
              if (mkt[0] === reg) {
                if (mkt[key]?.length != 0) {
                  mkt[1].forEach((det) => {
                    marketAnpdOpt.push({ id: det, value: det, label: det })
                    // selectedMarkets.push(det)
                  })
                  const chartview = this.props.currentView?.view?.chartview
                  const update = { ...chartview, markets: selectedMarkets }
                  this.props.updateView('chartview', update)
                }
              }
            })
          })
        })
        //setMarketOptionsANPD(marketAnpdOpt)
        //remove duplicates in markets
        const marketOptFiltered = marketAnpdOpt.filter((obj, index) => {
          return index === marketAnpdOpt.findIndex((o) => obj.id === o.id)
        })
        this.setState({ MarketOptions: marketOptFiltered })
      }
    } else {
      this.setState({ MarketOptions: getMarketOptionsOnLoad })
      const chartview = this.props.currentView?.view?.chartview
      const update = { ...chartview, markets: [] }
      this.props.updateView('chartview', update)
      //setMarketOptionsANPD(marketOptionANPDAllOnLoad)
    }
    this.props.updateView('clientSelectedRegion', regionVal)
    this.setState({ clientSelectedRegion: regionVal })
  }

  resetProgressBar = () => {
    this.setState((prevState) => ({
      refreshResetKey: prevState.refreshResetKey + 1
    }))
  }

  handleRefreshCallback = () => {
    if (this.state.isHomeDataLoaded) {
      this.setState((prev) => ({
        alarmGridRefreshTrigger: prev.alarmGridRefreshTrigger + 1,
        regionGridRefreshTrigger: prev.regionGridRefreshTrigger + 1,
        enbChartsRefreshTrigger: prev.enbChartsRefreshTrigger + 1,
        kpiChartsRefreshTrigger: prev.kpiChartsRefreshTrigger + 1
      }))
      this.resetProgressBar()
    }
  }

  handleHomeDataLoaded = () => {
    this.setState({ isHomeDataLoaded: true })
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
            userView={this.props.currentView?.view?.regionGridConfig}
            disableButtonRegion={this.disableSwitchesRegion}
            isViewLoaded={this.props.isViewLoaded}
            applyClicked={this.state.applyButtonClicked}
            setApplyFlagFalse={this.setApplyFlagFalse}
            marketRegionMappingANPD={this.state.marketReginMappingOnApply}
            refreshTrigger={this.state.regionGridRefreshTrigger}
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
            setCarrierWithNotes={this.setCarrierWithNotes}
            carrierWithNotes={this.state.carrierWithNotes}
            deletedCarrierNotes={this.state.deletedCarrierNotes}
            setDeletedCarrierNotes={this.setDeletedCarrierNotes}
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
            applyClicked={this.state.applyButtonClicked}
            setApplyFlagFalse={this.setApplyFlagFalse}
            marketRegionMappingANPD={this.state.marketReginMappingOnApply}
            enbgnbChartLink={this.state.selectedAlarmNotesLinkObj}
            currentViewFromViewLoad={this.props.currentView}
            resetEnbDataAlarmGrid={this.state.resetEnbInGrid}
            refreshAlarmConfFlag={this.state.refreshAlarmConfFlag}
            alarmProfileSelected={this.state.alarmProfileSelected}
            setRefreshAlarmConfFlag={this.setRefreshAlarmConfFlag}
            profileIdForOlderView={this.state.profileIdForOlderView}
            marketRegionMappingOnLoad={this.state.marketRegionMappingOnLoad}
            ANPDRegionValueLabelList={this.state.ANPDRegionValueLabelList}
            ref={this.alarmedCarrierRef}
            onDataLoaded={this.handleHomeDataLoaded}
            refreshTrigger={this.state.alarmGridRefreshTrigger}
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
            region={this.props.region}
          />
        </ErrorBoundary>
      )
    } else if (component === 'eNB_chart') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <ENBCharts
            view={this.props.currentView?.viewname}
            refreshFormat={this.props.homeRefreshInterval}
            network={this.props.technology}
            region={this.props.region}
            vendor={this.props.vendor}
            getAlarmNotesLinkObj={this.getAlarmNotesLinkObj}
            resetEnbChartLinkInGrid={this.resetEnbChartLinkInGrid}
            buttonClicked={this.state.applyButtonClicked}
            setButtonClicked={this.setApplyFlagFalse}
            refreshTrigger={this.state.enbChartsRefreshTrigger}
          />
        </ErrorBoundary>
      )
    } else if (component === 'kpi_charts') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <KPICharts
            newViewLoaded={this.props.currentView?.viewname}
            network={this.props.technology}
            region={this.props.region}
            vendor={this.props.vendor}
            buttonClicked={this.state.applyButtonClicked}
            setButtonClicked={this.setApplyFlagFalse}
            refreshTrigger={this.state.kpiChartsRefreshTrigger}
          />
        </ErrorBoundary>
      )
    } else if (component === 'Grid_3') {
      return (
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          {/* <NotesGridTable
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.userNotesAndAtollGridConfig}
            currentView={this.props.currentView}
            updateView={this.props.updateView}
            viewComponentName={'userNotesAndAtollGridConfig'}
            alarmGridData={this.state.alarmGridData}
            selectedRowKey={this.state.selectedRowKey}
            onRowSelection={this.onRowSelection}
            getIncludeExcludeArray={this.getIncludeExcludeArray}
            includeSelectedArray={this.includeSelectedArray}
            excludeSelectedArray={this.excludeSelectedArray}
            screenname={'home'}
            network={this.props.technology}
            region={this.props.region}
            vendor={this.props.vendor}
            getNotesCKArray={this.getNotesCKArray}
            removeNotesCKArray={this.removeNotesCKArray}
            onAtollRefresh={this.onAtollRefresh}
            isViewLoaded={this.props.isViewLoaded}
            historicalFlag={this.state.historicalFlag}
            setHistoricalFlag={this.setHistoricalFlag}
            applyClickedANPDHome={this.state.applyButtonClicked}
            setApplyFlagFalse={this.setApplyFlagFalse}
            regionList={this.state.marketReginMappingOnApply}
            regionANPD={this.props.region}
            marketId={plottedMarkets}
            enbgnbChartLink={this.state.selectedAlarmNotesLinkObj}
            currentViewFromViewLoad={this.props.currentView}
            resetEnbDataNotesGrid={this.state.resetEnbInGrid}
            marketRegionMappingOnLoad={this.state.marketRegionMappingOnLoad}
            ANPDRegionValueLabelList={this.state.ANPDRegionValueLabelList}
          /> */}
          <NotesGridTableNew
            key={
              this.props.region + this.props.technology + this.props.currentView?.viewname ||
              '' + this.props.isViewLoaded
            }
            userView={this.props.currentView?.view?.userNotesAndAtollGridConfigHome}
            updateView={this.props.updateView}
            viewComponentName={'userNotesAndAtollGridConfigHome'}
            currentView={this.props.currentView}
            marketId={plottedMarkets}
            marketRegionMappingOnLoad={this.state.marketRegionMappingOnLoad}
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
        <ErrorBoundary FallbackComponent={ErrorFallback} onReset={this.props.resetUserView}>
          <div style={{ height: '100%', textAlign: 'center', padding: '5px', overflowY: 'auto' }}>
            <SaveView
              setTechnology={this.props.setTechnology}
              screen={this.props.screenName}
              region={''}
              technology={this.props.technology}
              showRefresh={this.props.showRefresh}
              refreshOptions={REFRESH_OPTIONS_2MIN}
              getLayout={this.getLayout}
              updateView={this.props.updateView}
              saveView={this.props.saveView}
              updateViews={this.props.updateViews}
              vendor={this.props.vendor}
              currentView={this.props.currentView}
              setNetwork={this.props.setNetwork}
              disableTechnologyToggle={this.state.disableSwitchRegion || this.state.disableSwitchAlarm}
              closeSidePanel={this.closeSidePanel}
              clearConfig={this.clearData}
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
              region={''}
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
      return (
        <div
          key={`home-${this.props.region}-${this.props.technology}`}
          className='flex flex-col justify-center gap-2 p-4'
          style={{ maxHeight: '92vh', overflowX: 'auto', overflowY: 'auto' }}
        >
          <div style={{ minHeight: '90vh' }}>
            <MiniAccordion title='Chart Configuration' value='item-1' defaultValue='item-1'>
              <React.Fragment>
                <Grid>
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>Region</Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'center' }}>
                      <CheckboxMultiSelect
                        id='region-dropdown'
                        options={this.state.ANPDRegionList ?? []}
                        value={this.state.clientSelectedRegion.map((value) => ({ value }))}
                        valueKey='value'
                        labelKey='label'
                        onChange={(value) => {
                          this.onRegionChange(value.map((e) => e.value))
                        }}
                        placeholder='Choose Region'
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>
                        Markets <Asterisk />
                      </Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'center' }}>
                      <CheckboxMultiSelect
                        id='market-dropdown'
                        options={this.state.MarketOptions}
                        value={plottedMarkets.map((value) => ({ value }))}
                        onChange={(values) => this.onChangeMarketDropdown(values.map((e) => e.value))}
                        labelKey='label'
                        valueKey='value'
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
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row columns={2} style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }}>
                    <Grid.Column width={7} style={{ textAlign: 'left' }}>
                      <Label>
                        Market Trend Chart KPIs
                        <Asterisk />
                      </Label>
                    </Grid.Column>
                    <Grid.Column width={9} style={{ textAlign: 'center' }}>
                      <CheckboxMultiSelect
                        options={this.state.MarketKPIOptions}
                        value={activeMarketKPIs.map((value) => ({ value }))}
                        onChange={(values) => this.onChangeMarketKPIDropdown(values.map((e) => e.value))}
                        labelKey='label'
                        valueKey='value'
                      />
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row style={{ marginTop: '30px', paddingBottom: '30px', paddingTop: '0px' }} md={1}>
                    <Grid.Column style={{ textAlign: 'center' }}>
                      <span style={{ color: 'red' }}>
                        {activeMarketKPIs.length > 7 ? "Max 7 KPI's in Market Trend Chart" : null}
                      </span>
                    </Grid.Column>
                  </Grid.Row>
                  <Grid.Row style={{ marginTop: '30px', paddingBottom: '70px', paddingTop: '0px' }} md={1}>
                    <Grid.Column style={{ textAlign: 'center' }}>
                      <Button
                        disabled={activeMarketKPIs.length > 7 || plottedMarkets.length === 0 ? true : false}
                        onClick={() => {
                          this.setConfiguration()
                          this.closeSidePanel()
                          this.setState({ refreshAlarmConfFlag: true })
                        }}
                      >
                        Apply
                      </Button>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </React.Fragment>
            </MiniAccordion>
            <MiniAccordion title='Alarm Profile Configuration' value='item-2'>
              <AlarmConfigurationTable
                updateView={this.props.updateView}
                currentView={this.props.currentView}
                onProfileSelected={this.setAlarmProfileSelected}
                profileID={this.setProfileID}
              />
            </MiniAccordion>
          </div>
        </div>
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
    const chartview = this.props.currentView?.view?.chartview
    const update = { ...chartview, markets: e }
    this.props.updateView('chartview', update)
    this.setRefreshAlarmConfFlag(false)
  }

  setConfiguration = () => {
    const plottedMarkets = this.props.currentView.view?.chartview?.markets ?? []
    const activeKPIs = this.props.currentView?.view?.chartview?.enb_kpis ?? []
    const activeMarketKPIs = this.props.currentView?.view?.chartview?.market_kpis ?? []
    this.props.activateKPI(activeKPIs)
    this.props.activateMarketKPI(activeMarketKPIs)
    this.props.activateMarket(plottedMarkets)
    this.props.setChartFilterFlag(true)
    //get Region market mapping
    const getMapping = getRegionMarketMapping(
      plottedMarkets,
      this.getANPDRegionNameArr,
      this.state.clientSelectedRegion,
      this.state.marketRegionMappingOnLoad
    )
    this.setState({ marketReginMappingOnApply: getMapping })
    //this.applyButtonClicked(true)
    this.setState({ applyButtonClicked: true })
    this.setNotesButtonClicked(true)
    this.resetProgressBar()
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
    if (node.getId() === 'configure') {
      return (
        <>
          <span>
            <img
              alt='Configure'
              style={{ marginBottom: '0px', marginLeft: '0px', marginRight: '5px' }}
              src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAABNElEQVRIieXUq04DQRgF4A8koU24SDxJUZjiuASBhTRcXGsx8BZ9BRxYeAouLwC4OhIICQbXVraIXRIynVkWKAZO8ov99/zn7OzMHP4LjjEM6qjM4GRJg+WSvW9hCQ9GV/CA2mfDE5HnK7ziHGs4jPDeMcQJrnGAeaxjkDJsRb70q9VKiU/jeQwGL6jGDNoFQ49ooJLXNjoF/HbMYAe9hPhshD+Tvwv5vVwrijr6wUAjRcZuwO3nGoXoBkOVAm414HZDQtmLlkLq+CYN6pHeZsH8VkQv+Yu2xTe5I9vQEHN4ivB7udbIClYwFRFaxL1sQ6t57eEOCxH+VK41gl+/aNAcg0Hzo2As7C5lYXeBVVnYpU7bQBZ2N9iXhd2GgrCLoeYHcV0WZxGD0zKDZS/abcneH8QbVjmoqgPsNrYAAAAASUVORK5CYII='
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
  setApplyFlagFalse = (applyClicked) => {
    this.setState({ applyButtonClicked: applyClicked })
  }
  render() {
    const refreshVal = this.props.currentView?.refresh || 'norefresh'
    const delay = String(REFRESH_INTERVAL_MS[refreshVal] || 0)
    const showProgressLoader = refreshVal !== 'norefresh' && delay !== '0' && this.state.isHomeDataLoaded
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
            ref={this.layoutRef}
            model={this.state.model}
            factory={this.factory.bind(this)}
            font={{ size: '12px' }}
            popoutURL={'/popout.html'}
            iconFactory={(e) => this.iconFactory(e)}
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
    showPopup: state.UserReducer.showPopup
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    activateKPI: (kpis) => dispatch(activateKPI(kpis)),
    activateMarketKPI: (kpis) => dispatch(activateMarketKPI(kpis)),
    activateMarket: (markets) => dispatch(activateMarket(markets)),
    setChartFilterFlag: (flag) => dispatch(setChartFilterFlag(flag)),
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
    setConfigurationApplied: (payload) => dispatch(setConfigurationApplied(payload))
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreenLayout)
