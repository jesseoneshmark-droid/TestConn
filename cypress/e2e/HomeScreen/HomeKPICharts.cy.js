function GetKPIChartData() {
  cy.get(':nth-child(3) > .flexlayout__border_button_content').eq(0).click()
  cy.get('#chart-markets').click()
  cy.get('#option-154').click()
  cy.get('#chart-markets').click()
  cy.get('#trend-kpis').click()
  cy.get(':nth-child(2) > .mb-0').eq(0).click()
  cy.get('#trend-kpis').click()
  cy.get('#fetch-chart').click()
  cy.wait(15000)
}

const mockData = {
  data: [
    {
      154: 27054,
      endTime: '07:28'
    },
    {
      154: 27924,
      endTime: '07:29'
    },
    {
      154: 28488,
      endTime: '07:30'
    },
    {
      154: 28814,
      endTime: '07:31'
    },
    {
      154: 28796,
      endTime: '07:32'
    },
    {
      154: 28431,
      endTime: '07:33'
    },
    {
      154: 28408,
      endTime: '07:34'
    },
    {
      154: 28628,
      endTime: '07:35'
    },
    {
      154: 28975,
      endTime: '07:36'
    },
    {
      154: 29210,
      endTime: '07:37'
    },
    {
      154: 29501,
      endTime: '07:38'
    },
    {
      154: 29788,
      endTime: '07:39'
    },
    {
      154: 29829,
      endTime: '07:40'
    },
    {
      154: 29200,
      endTime: '07:41'
    },
    {
      154: 30026,
      endTime: '07:42'
    },
    {
      154: 29477,
      endTime: '07:43'
    },
    {
      154: 29702,
      endTime: '07:44'
    },
    {
      154: 30484,
      endTime: '07:45'
    },
    {
      154: 30034,
      endTime: '07:46'
    },
    {
      154: 30108,
      endTime: '07:47'
    },
    {
      154: 29772,
      endTime: '07:48'
    },
    {
      154: 29766,
      endTime: '07:49'
    },
    {
      154: 29910,
      endTime: '07:50'
    },
    {
      154: 30013,
      endTime: '07:51'
    },
    {
      154: 29948,
      endTime: '07:52'
    },
    {
      154: 30076,
      endTime: '07:53'
    },
    {
      154: 29896,
      endTime: '07:54'
    },
    {
      154: 30041,
      endTime: '07:55'
    },
    {
      154: 30157,
      endTime: '07:56'
    },
    {
      154: 29819,
      endTime: '07:57'
    },
    {
      154: 30224,
      endTime: '07:58'
    },
    {
      154: 30023,
      endTime: '07:59'
    },
    {
      154: 30209,
      endTime: '08:00'
    },
    {
      154: 29991,
      endTime: '08:01'
    },
    {
      154: 30017,
      endTime: '08:02'
    },
    {
      154: 30197,
      endTime: '08:03'
    },
    {
      154: 29991,
      endTime: '08:04'
    },
    {
      154: 29294,
      endTime: '08:05'
    },
    {
      154: 29092,
      endTime: '08:06'
    },
    {
      154: 29277,
      endTime: '08:07'
    },
    {
      154: 28819,
      endTime: '08:08'
    },
    {
      154: 28813,
      endTime: '08:09'
    },
    {
      154: 28891,
      endTime: '08:10'
    },
    {
      154: 28665,
      endTime: '08:11'
    },
    {
      154: 29058,
      endTime: '08:12'
    },
    {
      154: 28581,
      endTime: '08:13'
    },
    {
      154: 28611,
      endTime: '08:14'
    },
    {
      154: 28348,
      endTime: '08:15'
    },
    {
      154: 28276,
      endTime: '08:16'
    },
    {
      154: 28419,
      endTime: '08:17'
    },
    {
      154: 28249,
      endTime: '08:18'
    },
    {
      154: 28344,
      endTime: '08:19'
    },
    {
      154: 28685,
      endTime: '08:20'
    },
    {
      154: 28419,
      endTime: '08:21'
    },
    {
      154: 28090,
      endTime: '08:22'
    },
    {
      154: 27537,
      endTime: '08:23'
    },
    {
      154: 27933,
      endTime: '08:24'
    },
    {
      154: 27691,
      endTime: '08:25'
    },
    {
      154: 4162,
      endTime: '08:26'
    }
  ],
  kpi: 'LM 5G ENDC Release #'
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

  it('mktChart drilldown to stats page', () => {
    GetKPIChartData()
    cy.log('Checking for kpi drilldown for single kpi click')
    cy.get('canvas')
      .eq(1)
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
    cy.get('#mktChartContextMenu').should('be.visible') //check for market charts
    cy.get('#kpiDrilldownQuerycontextOption').should('be.visible')
    cy.get('#kpiDrilldownStatscontextOption').should('be.visible')

    cy.get('#kpiDrilldownStatscontextOption').click()
    cy.wait(500)
    cy.url().should('include', '/Statistics')
    //TODO don't do static text matching but match dynamic value
    cy.get('#statsCarrierKey').should('have.value', '155.*.*.*')
  })

  it('mktChart kpidrilldown drilldown 5g', () => {
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()

    cy.intercept('POST', '/ecdshomewebservices/KPI_outlier_chart_data', (req) => {
      req.reply({
        responseCode: 200,
        data: [mockData]
      })
    }).as('getEnbChartData')

    GetKPIChartData()
    cy.log('Checking for kpi drilldown for single kpi click')
    cy.get('canvas')
      .eq(0)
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
    cy.get('#mktChartContextMenu').should('be.visible')
    cy.get('#kpiDrilldownQuerycontextOption').should('be.visible')
    cy.get('#kpiDrilldownStatscontextOption').should('be.visible')

    cy.get('#kpiDrilldownStatscontextOption').click()
    cy.wait(500)
    cy.url().should('include', '/Statistics')
    //TODO don't do static text matching but match dynamic value
    cy.get('#statsCarrierKey').should('have.value', '154.*.*.*.*')
  })
})

const {
  MARKET_TREND_KPIS,
  MARKET_TREND_MINUTE,
  assertQueryAutoGetData,
  assertStatAutoGetData,
  buildMarketTrendMock,
  fetchCharts,
  interceptQueryGetData,
  interceptStatGetData,
  openChartFilters,
  rightClickChartCanvas,
  selectChartMarket,
  selectDropdownKpi
} = require('./kpiDrillDownHelpers')

const MARKET_CARRIER = '154.*.*.*'

function loadMarketTrendChart(kpi) {
  cy.intercept('POST', '**/ecdshomewebservices/KPI_outlier_chart_data', buildMarketTrendMock(kpi)).as('marketTrend')
  openChartFilters()
  selectChartMarket('154')
  selectDropdownKpi('#trend-kpis', kpi)
  fetchCharts()
  cy.wait('@marketTrend')
}

describe('Home Market Trend KPI drilldown auto Get Data', () => {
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
