import {
  ALARM_CARRIER_KEY,
  ALARM_GRID_KPIS,
  assertQueryAutoGetData,
  assertStatAutoGetData,
  interceptAlarmGrid,
  interceptQueryGetData,
  interceptStatGetData,
  loginHome4gEcds,
  waitForAlarmGrid
} from './kpiDrillDownHelpers'

describe('Home alarmed grid KPI drilldown', () => {
  beforeEach(() => {
    interceptAlarmGrid()
    loginHome4gEcds()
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
