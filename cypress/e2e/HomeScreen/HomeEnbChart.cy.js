function GetENBChartData() {
  cy.get(':nth-child(3) > .flexlayout__border_button_content').eq(0).click()
  cy.get('#chart-markets').click()
  cy.get('#option-154').click()
  cy.get('#chart-markets').click()
  cy.get('#chart-kpis').click()
  cy.get(':nth-child(2) > .mb-0').eq(0).click()
  cy.get('#chart-kpis').click()
  cy.get('#fetch-chart').click()
  cy.wait(15000)
}

const mockEnbResponseZeroValues = {
  responseCode: 200,
  data: [
    {
      market: '154',
      data: [
        {
          eNB: 1,
          'RRC SF LTE#': 33.0,
          'RRC Setup CATM#': 3462.0,
          'Cell Name': 'MILLIKEN LAKE',
          sourceMarketENBs: ['453001', '153001']
        },
        {
          eNB: 2,
          'RRC SF LTE#': 122.0,
          'RRC Setup CATM#': 16163.0,
          'Cell Name': 'GREER',
          sourceMarketENBs: ['153002', '453002']
        },
        {
          eNB: 3,
          'RRC SF LTE#': 0.0,
          'RRC Setup CATM#': 0.0,
          'Cell Name': 'SPARTANBURG',
          sourceMarketENBs: ['153003', '453003']
        },
        {
          eNB: 4,
          'RRC SF LTE#': 0.0,
          'RRC Setup CATM#': 0.0,
          'Cell Name': 'SMC_UCB_ALLTEL_4, 8_88',
          sourceMarketENBs: ['153004', '453004']
        },
        {
          eNB: 5,
          'RRC SF LTE#': 0.0,
          'RRC Setup CATM#': 0.0,
          'Cell Name': 'CENTRAL',
          sourceMarketENBs: ['153005', '453005']
        },
        {
          eNB: 6,
          'RRC SF LTE#': 0.0,
          'RRC Setup CATM#': 0.0,
          'Cell Name': 'ANDERSON',
          sourceMarketENBs: ['153006', '453006']
        },
        {
          eNB: 7,
          'RRC SF LTE#': 0.0,
          'RRC Setup CATM#': 0.0,
          'Cell Name': 'SIMPSONVILLE',
          sourceMarketENBs: ['153007', '453007']
        },
        {
          eNB: 8,
          'RRC SF LTE#': 0.0,
          'RRC Setup CATM#': 0.0,
          'Cell Name': 'FAIRFIELD PARK',
          sourceMarketENBs: ['453008', '153008']
        },
        {
          eNB: 9,
          'RRC SF LTE#': 19.0,
          'RRC Setup CATM#': 8828.0,
          'Cell Name': 'LEE_VAUGHAN_RD',
          sourceMarketENBs: ['453009', '153009']
        }
      ]
    }
  ]
}
describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  beforeEach(() => {
    cy.visit('/Home')
  })

  it('kpi drilldown to query works when there is multiple KPI', () => {
    cy.intercept('POST', '/ecdshomewebservices/ENB_outlier_chart_data', (req) => {
      req.reply(mockEnbResponseZeroValues)
    }).as('getEnbChartData')
    GetENBChartData()

    cy.log('Checking for kpi drilldown for multiple kpis with 0 values')
    cy.get('canvas')
      .first()
      .then(($canvas) => {
        const canvas = $canvas[0]
        const rect = canvas.getBoundingClientRect()

        const clientX = rect.left + rect.width * 0.74
        const clientY = rect.top + rect.height * 0.9

        // First click to select the point
        cy.wrap($canvas)
          .click(clientX - rect.left, clientY - rect.top, { force: true })
          .wait(100)
          .trigger('contextmenu', {
            clientX: clientX - rect.left,
            clientY: clientY - rect.top,
            force: true,
            bubbles: true,
            which: 3
          })
      })

    cy.get('#ENBChartContextMenu').should('be.visible')
    cy.get('#multiKpiDrilldownQuerycontextOption').should('be.visible')
    cy.get('#multiKpiDrilldownStatscontextOption').should('be.visible')

    cy.get('#multiKpiDrilldownQuerycontextOption').contains('Query').click()
    cy.get('#rightSubContextClick').find('.menuElement').first().click()
    cy.wait(500)
    cy.url().should('include', '/Query')
  })
  it('enbChart drilldown to stats page', () => {
    GetENBChartData()
    cy.log('Checking for kpi drilldown for single kpi click')
    cy.get('canvas')
      .first()
      .then(($canvas) => {
        const canvas = $canvas[0]
        const rect = canvas.getBoundingClientRect()

        const clientX = rect.left + rect.width * 0.5
        const clientY = rect.top + rect.height * 0.5

        // First click to select the point
        cy.wrap($canvas)
          .click(clientX - rect.left, clientY - rect.top, { force: true })
          .wait(200)
          .trigger('contextmenu', {
            clientX: clientX,
            clientY: clientY,
            force: true,
            bubbles: true,
            which: 3
          })
      })
    // Verify context menu appears
    cy.get('#ENBChartContextMenu').should('be.visible')
    cy.get('#kpiDrilldownQuerycontextOption').should('be.visible')
    cy.get('#kpiDrilldownStatscontextOption').should('be.visible')

    cy.get('#kpiDrilldownStatscontextOption').click()
    cy.wait(500)
    cy.url().should('include', '/Statistics')
    //TODO don't do static text matching but match dynamic value
    cy.get('#statsCarrierKey').should('have.value', '153.337.*.*,453.337.*.*,753.337.*.*')
  })

  it('enbChart kpidrilldown drilldown 5g', () => {
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()

    GetENBChartData()
    cy.log('Checking for kpi drilldown for single kpi click')
    cy.get('canvas')
      .first()
      .then(($canvas) => {
        const canvas = $canvas[0]
        const rect = canvas.getBoundingClientRect()

        const clientX = rect.left + rect.width * 0.5
        const clientY = rect.top + rect.height * 0.5

        // First click to select the point
        cy.wrap($canvas)
          .click(clientX - rect.left, clientY - rect.top, { force: true })
          .wait(200)
          .trigger('contextmenu', {
            clientX: clientX,
            clientY: clientY,
            force: true,
            bubbles: true,
            which: 3
          })
      })
    // Verify context menu appears
    cy.get('#ENBChartContextMenu').should('be.visible')
    cy.get('#kpiDrilldownQuerycontextOption').should('be.visible')
    cy.get('#kpiDrilldownStatscontextOption').should('be.visible')

    cy.get('#kpiDrilldownStatscontextOption').click()
    cy.wait(500)
    cy.url().should('include', '/Statistics')
    //TODO don't do static text matching but match dynamic value
    cy.get('#statsCarrierKey').should('have.value', '155.1691.0001.*.*')
  })
})

const {
  ENB_CHART_KPIS,
  assertQueryAutoGetData,
  assertStatAutoGetData,
  fetchCharts,
  interceptQueryGetData,
  interceptStatGetData,
  mockEnbChartResponse,
  openChartFilters,
  rightClickChartCanvas,
  selectChartMarket,
  selectDropdownKpi
} = require('./kpiDrillDownHelpers')

const ENB_CARRIER = '154.147.*.*'

function loadEnbChart(kpis) {
  cy.intercept('POST', '**/ecdshomewebservices/ENB_outlier_chart_data', mockEnbChartResponse).as('enbChart')
  openChartFilters()
  selectChartMarket('154')
  kpis.forEach((kpi) => selectDropdownKpi('#chart-kpis', kpi))
  fetchCharts()
  cy.wait('@enbChart')
}

describe('Home eNB chart KPI drilldown auto Get Data', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  beforeEach(() => {
    cy.visit('/Home')
  })

  ENB_CHART_KPIS.forEach((kpi) => {
    it(`drills down ${kpi} from eNB chart to Query and auto runs Get Data`, () => {
      interceptQueryGetData()
      loadEnbChart([kpi])
      rightClickChartCanvas(0)
      cy.get('#ENBChartContextMenu').should('be.visible')
      cy.get('#kpiDrilldownQuerycontextOption').should('be.visible').click()
      assertQueryAutoGetData({
        kpi,
        carrier: ENB_CARRIER,
        timeFrameLabel: 'Last 60 Minutes'
      })
    })

    it(`drills down ${kpi} from eNB chart to Statistics and auto runs Get Data`, () => {
      interceptStatGetData()
      loadEnbChart([kpi])
      rightClickChartCanvas(0)
      cy.get('#ENBChartContextMenu').should('be.visible')
      cy.get('#kpiDrilldownStatscontextOption').should('be.visible').click()
      assertStatAutoGetData({
        kpi,
        carrier: ENB_CARRIER,
        groupTimeBy: 'hour',
        timeFrame: '7d'
      })
    })
  })

  it('drills down a selected KPI from a multi-KPI eNB chart to Query', () => {
    interceptQueryGetData()
    loadEnbChart(ENB_CHART_KPIS)
    rightClickChartCanvas(0)
    cy.get('#ENBChartContextMenu').should('be.visible')
    cy.get('#multiKpiDrilldownQuerycontextOption').should('be.visible').click()
    cy.get('#rightSubContextClick').contains(ENB_CHART_KPIS[0]).click()
    assertQueryAutoGetData({
      kpi: ENB_CHART_KPIS[0],
      carrier: ENB_CARRIER,
      timeFrameLabel: 'Last 60 Minutes'
    })
  })

  it('drills down a selected KPI from a multi-KPI eNB chart to Statistics', () => {
    interceptStatGetData()
    loadEnbChart(ENB_CHART_KPIS)
    rightClickChartCanvas(0)
    cy.get('#ENBChartContextMenu').should('be.visible')
    cy.get('#multiKpiDrilldownStatscontextOption').should('be.visible').click()
    cy.get('#rightSubContextClick').contains(ENB_CHART_KPIS[1]).click()
    assertStatAutoGetData({
      kpi: ENB_CHART_KPIS[1],
      carrier: ENB_CARRIER,
      groupTimeBy: 'hour',
      timeFrame: '7d'
    })
  })
})
