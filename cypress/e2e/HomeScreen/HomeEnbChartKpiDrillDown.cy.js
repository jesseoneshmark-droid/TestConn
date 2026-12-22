import {
  ENB_CHART_KPIS,
  assertQueryAutoGetData,
  assertStatAutoGetData,
  fetchCharts,
  interceptQueryGetData,
  interceptStatGetData,
  loginHome4gEcds,
  mockEnbChartResponse,
  openChartFilters,
  rightClickChartCanvas,
  selectChartMarket,
  selectDropdownKpi
} from './kpiDrillDownHelpers'

const ENB_CARRIER = '154.147.*.*'

function loadEnbChart(kpis) {
  cy.intercept('POST', '**/ecdshomewebservices/ENB_outlier_chart_data', mockEnbChartResponse).as('enbChart')
  openChartFilters()
  selectChartMarket('154')
  kpis.forEach((kpi) => selectDropdownKpi('#chart-kpis', kpi))
  fetchCharts()
  cy.wait('@enbChart')
}

describe('Home eNB chart KPI drilldown', () => {
  beforeEach(() => {
    loginHome4gEcds()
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
