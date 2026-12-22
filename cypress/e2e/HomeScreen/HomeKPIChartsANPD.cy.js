function GetKPIChartData() {
  cy.contains('.flexlayout__border_button_content', 'Configure').click()
  cy.contains(
    'div.overflow-hidden.overflow-ellipsis.whitespace-nowrap.font-nhg-text-roman.text-lg',
    'Choose Region'
  ).click()
  cy.get('#option-Upstate_New_York').click()
  cy.get('body').click(0, 0)
  cy.get('#chart-markets').click()
  cy.get('#option-70').click()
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
      70: 27054,
      endTime: '07:28'
    },
    {
      70: 27924,
      endTime: '07:29'
    },
    {
      70: 28488,
      endTime: '07:30'
    },
    {
      70: 28814,
      endTime: '07:31'
    },
    {
      70: 28796,
      endTime: '07:32'
    },
    {
      70: 28431,
      endTime: '07:33'
    },
    {
      70: 28408,
      endTime: '07:34'
    },
    {
      70: 28628,
      endTime: '07:35'
    },
    {
      70: 28975,
      endTime: '07:36'
    },
    {
      70: 29210,
      endTime: '07:37'
    },
    {
      70: 29501,
      endTime: '07:38'
    },
    {
      70: 29788,
      endTime: '07:39'
    },
    {
      70: 29829,
      endTime: '07:40'
    },
    {
      70: 29200,
      endTime: '07:41'
    },
    {
      70: 30026,
      endTime: '07:42'
    },
    {
      70: 29477,
      endTime: '07:43'
    },
    {
      70: 29702,
      endTime: '07:44'
    },
    {
      70: 30484,
      endTime: '07:45'
    },
    {
      70: 30034,
      endTime: '07:46'
    },
    {
      70: 30108,
      endTime: '07:47'
    },
    {
      70: 29772,
      endTime: '07:48'
    },
    {
      70: 29766,
      endTime: '07:49'
    }
  ],
  kpi: 'LM 5G ENDC Release #'
}

describe('Home Screen ANPD', () => {
  before(() => {
    cy.login2()
    cy.visit('/anpdHome')
    cy.url().should('include', '/anpdHome')
  })

  beforeEach(() => {
    cy.visit('/anpdHome')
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
    cy.get('#kpiDrilldownANPDQuerycontextOption').should('be.visible')
    cy.get('#kpiDrilldownANPDStatisticscontextOption').should('be.visible')

    cy.get('#kpiDrilldownANPDStatisticscontextOption').click()
    cy.wait(500)
    cy.url().should('include', '/anpdStatistics')
    //TODO don't do static text matching but match dynamic value
    cy.get('#statsCarrierKey').should('contain.value', '70.*.*.*.*')
  })

  it('mktChart drilldown to query page', () => {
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
    cy.get('#kpiDrilldownANPDQuerycontextOption').should('be.visible')
    cy.get('#kpiDrilldownANPDStatisticscontextOption').should('be.visible')

    cy.get('#kpiDrilldownANPDQuerycontextOption').click()
    cy.wait(500)
    cy.url().should('include', '/anpdQuery')
  })
})
