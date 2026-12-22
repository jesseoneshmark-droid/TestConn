import {
  MARKET_TREND_KPIS,
  MARKET_TREND_MINUTE,
  assertQueryAutoGetData,
  assertStatAutoGetData,
  buildMarketTrendMock,
  fetchCharts,
  interceptQueryGetData,
  interceptStatGetData,
  loginHome4gEcds,
  openChartFilters,
  rightClickChartCanvas,
  selectChartMarket,
  selectDropdownKpi
} from './kpiDrillDownHelpers'

const MARKET_CARRIER = '154.*.*.*'

function loadMarketTrendChart(kpi) {
  cy.intercept('POST', '**/ecdshomewebservices/KPI_outlier_chart_data', buildMarketTrendMock(kpi)).as('marketTrend')
  openChartFilters()
  selectChartMarket('154')
  selectDropdownKpi('#trend-kpis', kpi)
  fetchCharts()
  cy.wait('@marketTrend')
}

describe('Home Market Trend KPI drilldown', () => {
  beforeEach(() => {
    loginHome4gEcds()
  })

  MARKET_TREND_KPIS.forEach((kpi) => {
    it(`drills down ${kpi} from Market Trend to Query for the clicked minute`, () => {
      interceptQueryGetData()
      loadMarketTrendChart(kpi)
      cy.get('canvas').its('length').then((count) => {
        rightClickChartCanvas(count > 1 ? 1 : 0)
      })
      cy.get('#mktChartContextMenu').should('be.visible')
      cy.get('#kpiDrilldownQuerycontextOption').should('be.visible').click()
      assertQueryAutoGetData({
        kpi,
        carrier: MARKET_CARRIER,
        timeFrameLabel: 'Specific Interval',
        minute: MARKET_TREND_MINUTE
      })
    })

    it(`drills down ${kpi} from Market Trend to Statistics for the clicked minute`, () => {
      interceptStatGetData()
      loadMarketTrendChart(kpi)
      cy.get('canvas').its('length').then((count) => {
        rightClickChartCanvas(count > 1 ? 1 : 0)
      })
      cy.get('#mktChartContextMenu').should('be.visible')
      cy.get('#kpiDrilldownStatscontextOption').should('be.visible').click()
      assertStatAutoGetData({
        kpi,
        carrier: MARKET_CARRIER,
        groupTimeBy: '1Minute',
        timeFrame: 'SpecificInterval',
        minute: MARKET_TREND_MINUTE
      })
    })
  })
})
