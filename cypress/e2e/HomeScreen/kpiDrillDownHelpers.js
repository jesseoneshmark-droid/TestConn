export const ALARM_GRID_KPIS = ['RRC SF LTE#', 'RRC Setup LTE#', 'RRC SF CATM#']
export const ENB_CHART_KPIS = ['RRC SF LTE#', 'RRC Setup LTE#', 'RRC SF CATM#']
export const MARKET_TREND_KPIS = ['LM RRC SF LTE#', 'LM RRC Setup LTE#', 'LM RRC SF CATM#']
export const MARKET_TREND_MINUTE = '07:34'
export const ALARM_CARRIER_KEY = '154.147.3.1'

const alarmGridRow = {
  Market_4G: '154',
  eNB: '147',
  Sector_4G: '3',
  Carrier_4G: '1',
  carrier_key: ALARM_CARRIER_KEY,
  'Record Count': 2576,
  'RRC SF LTE#': 111,
  'RRC Setup LTE#': 2205,
  'RRC SF CATM#': 42,
  alarmRecord: true,
  killerUE: [],
  columnTooltip: {},
  columnStyling: {}
}

export const mockAlarmGridResponse = {
  responseCode: 200,
  responseMessage: 'Success',
  data: [
    {
      columnOrder: [
        'Market_4G',
        'eNB',
        'Sector_4G',
        'Carrier_4G',
        'Record Count',
        'RRC SF LTE#',
        'RRC Setup LTE#',
        'RRC SF CATM#'
      ],
      size: 'yes',
      resultData: [alarmGridRow],
      tooltip: {}
    }
  ]
}

export const mockEnbChartResponse = {
  responseCode: 200,
  data: [
    {
      market: '154',
      data: [
        {
          eNB: 147,
          'RRC SF LTE#': 111,
          'RRC Setup LTE#': 2205,
          'RRC SF CATM#': 42,
          'Cell Name': 'TEST SITE',
          sourceMarketENBs: ['154147']
        }
      ]
    }
  ]
}

export function buildMarketTrendMock(kpi) {
  return {
    responseCode: 200,
    data: [
      {
        kpi,
        data: [
          { 154: 27054, endTime: '07:32' },
          { 154: 28431, endTime: '07:33' },
          { 154: 28408, endTime: MARKET_TREND_MINUTE },
          { 154: 28628, endTime: '07:35' },
          { 154: 28975, endTime: '07:36' }
        ]
      }
    ]
  }
}

export function loginHome4gEcds() {
  cy.login2()
  cy.visit('/Home')
  cy.url().should('include', '/Home')
  cy.is4G()
  cy.isECDS()
}

export function interceptAlarmGrid() {
  cy.intercept('POST', '**/ecdshomewebservices/alarm_carrier_grid*', mockAlarmGridResponse).as('alarmGrid')
}

export function interceptQueryGetData() {
  cy.intercept('POST', '**/query_screen_home_ecds_ordered_timezone/v2').as('queryGetData')
}

export function interceptStatGetData() {
  cy.intercept('POST', '**/ecdsstatwebservices/stats_screen_grid_data').as('statGetData')
}

export function waitForAlarmGrid() {
  cy.get('#myGridVertical.alarm-grid .ag-center-cols-container .ag-row', { timeout: 30000 }).should(
    'have.length.greaterThan',
    0
  )
}

export function openChartFilters() {
  cy.get(':nth-child(3) > .flexlayout__border_button_content').eq(0).click()
}

export function selectChartMarket(marketId = '154') {
  cy.get('#chart-markets').click()
  cy.get(`#option-${marketId}`).click()
  cy.get('#chart-markets').click()
}

export function selectDropdownKpi(dropdownId, kpi) {
  cy.get(dropdownId).click()
  cy.contains(kpi).click({ force: true })
  cy.get(dropdownId).click()
}

export function fetchCharts() {
  cy.get('#fetch-chart').click()
  cy.get('canvas', { timeout: 30000 }).should('have.length.at.least', 1)
}

export function rightClickChartCanvas(canvasIndex) {
  cy.get('canvas')
    .eq(canvasIndex)
    .then(($canvas) => {
      const canvas = $canvas[0]
      const rect = canvas.getBoundingClientRect()
      const clientX = rect.left + rect.width * 0.5
      const clientY = rect.top + rect.height * 0.5

      cy.wrap($canvas)
        .click(clientX - rect.left, clientY - rect.top, { force: true })
        .wait(200)
        .trigger('contextmenu', {
          clientX,
          clientY,
          force: true,
          bubbles: true,
          which: 3
        })
    })
}

export function openQueryFiltersIfNeeded() {
  cy.get('body').then(($body) => {
    if ($body.find('#mktEnbSectorCarrier:visible').length === 0) {
      cy.contains('.flexlayout__border_button_content', 'Filters').click({ force: true })
    }
  })
}

export function openStatFiltersIfNeeded() {
  cy.get('body').then(($body) => {
    if ($body.find('input[placeholder="e.g., 300.50.*.* or *.*.*.*"]:visible').length === 0) {
      cy.contains('.flexlayout__border_button_content', 'Filters').click({ force: true })
    }
  })
}

export function assertQueryAutoGetData({ kpi, carrier, timeFrameLabel, minute }) {
  cy.url({ timeout: 20000 }).should('include', '/Query')
  cy.wait('@queryGetData', { timeout: 30000 }).then(({ request }) => {
    expect(request.body.kpidrilldownFlag).to.eq(true)
    expect(String(request.body.homeGotoKPI || '')).to.include(kpi.replace(/^LM\s*/, ''))
    expect(String(request.body.mktEnbSectorCarrier || '')).to.include(carrier)
    if (minute) {
      expect(String(request.body.startDate || '')).to.include(`${minute}:00`)
      expect(String(request.body.endDate || '')).to.include(`${minute}:59`)
    }
  })
  openQueryFiltersIfNeeded()
  cy.get('#mktEnbSectorCarrier', { timeout: 15000 }).should('have.value', carrier)
  if (timeFrameLabel) {
    cy.contains(timeFrameLabel).should('be.visible')
  }
}

export function assertStatAutoGetData({ kpi, carrier, groupTimeBy, timeFrame, minute }) {
  cy.url({ timeout: 20000 }).should('include', '/Statistics')
  cy.wait('@statGetData', { timeout: 30000 }).then(({ request }) => {
    expect(String(request.body.mktEnbSectorCarrier || '')).to.include(carrier)
    expect(request.body.chartKPINames || []).to.include(kpi.replace(/^LM\s*/, ''))
    if (groupTimeBy) {
      expect(request.body.groupTimeBy).to.eq(groupTimeBy)
    }
    if (timeFrame) {
      expect(request.body.timeFrame).to.eq(timeFrame)
    }
    if (minute) {
      const hour = minute.split(':')[0]
      expect(String(request.body.startDate || '')).to.include(` ${hour}:`)
      expect(String(request.body.endDate || '')).to.include(` ${hour}:`)
    }
  })
  openStatFiltersIfNeeded()
  cy.contains('label', 'Market.eNB.Sector.Carrier Pattern')
    .parent()
    .find('input')
    .should('have.value', carrier)
  cy.contains(kpi.replace(/^LM\s*/, '')).should('be.visible')
  if (groupTimeBy === '1Minute') {
    cy.contains('One Minute').should('be.visible')
    cy.contains('Specific Interval').should('be.visible')
  }
  if (timeFrame === '7d') {
    cy.contains('Last 7 days').should('be.visible')
  }
}
