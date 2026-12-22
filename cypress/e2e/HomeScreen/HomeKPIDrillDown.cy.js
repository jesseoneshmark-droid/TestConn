describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })



  it('AC Grid KPI Drill Down to Stats', () => {
    // cy.get('[row-index="4"] > [col-id="Record Count"]').should('have.text', '1053')
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('.ag-row-first > [col-id="RRC SF LTE#"]').rightclick({ force: true })
    cy.contains('KPI Drilldown to Statistics').click()
    cy.wait(1000)
    cy.url().should('include', '/Statistics')
})
})

const {
  ALARM_CARRIER_KEY,
  ALARM_GRID_KPIS,
  assertQueryAutoGetData,
  assertStatAutoGetData,
  interceptAlarmGrid,
  interceptQueryGetData,
  interceptStatGetData,
  waitForAlarmGrid
} = require('./kpiDrillDownHelpers')

describe('Home alarmed grid KPI drilldown auto Get Data', () => {
  beforeEach(() => {
    interceptAlarmGrid()
    cy.login2()
    cy.visit('/Home')
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
    waitForAlarmGrid()
  })

  ALARM_GRID_KPIS.forEach((kpi) => {
    it(`drills down ${kpi} from alarmed grid to Query and auto runs Get Data`, () => {
      interceptQueryGetData()
      cy.get(`#myGridVertical.alarm-grid .ag-center-cols-container [row-index="0"] [col-id="${kpi}"]`).rightclick({
        force: true
      })
      cy.contains('KPI Drilldown to Query').click()
      assertQueryAutoGetData({
        kpi,
        carrier: ALARM_CARRIER_KEY,
        timeFrameLabel: 'Last 60 Minutes'
      })
    })

    it(`drills down ${kpi} from alarmed grid to Statistics and auto runs Get Data`, () => {
      interceptStatGetData()
      cy.get(`#myGridVertical.alarm-grid .ag-center-cols-container [row-index="0"] [col-id="${kpi}"]`).rightclick({
        force: true
      })
      cy.contains('KPI Drilldown to Statistics').click()
      assertStatAutoGetData({
        kpi,
        carrier: ALARM_CARRIER_KEY,
        groupTimeBy: 'hour',
        timeFrame: '7d'
      })
    })
  })
})
