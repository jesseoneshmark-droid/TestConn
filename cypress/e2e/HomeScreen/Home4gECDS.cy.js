describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  it('region grid shows 4G ECDS data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('[row-index="8"] > [col-id="LH AF#"]').should('have.text', '7')
    cy.get(
      '#regionGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    ).scrollTo('right')
    cy.wait(5000)
    cy.get('.flexlayout__tab_toolbar .flexlayout__tab_toolbar_button[title="Maximize"]').eq(0).click()
    cy.get('[row-index="1"] > [col-id="X2HO Fail Out#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Out Att#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Fail Out%"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Fail In#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO In Att#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Fail In%"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Success #"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Success %"]').should('have.text', '0')
    cy.get('.flexlayout__tab_toolbar .flexlayout__tab_toolbar_button[title="Restore"]').click()
    cy.get(
      '#regionGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    ).scrollTo('left')
  })

  it('alarm grid shows 4G ECDS data', () => {
    cy.get('[row-index="4"] > [col-id="Record Count"]').should('have.text', '1053')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    ).scrollTo('right')
    cy.wait(5000)
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    ).scrollTo('right')
    cy.get('.flexlayout__tab_toolbar .flexlayout__tab_toolbar_button[title="Maximize"]').eq(1).click()
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Fail Out#"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Out Att#"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Fail Out%"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Fail In#"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO In Att#"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Fail In%"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Success #"]'
    ).should('have.text', '0')
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="1"] > [col-id="X2HO Success %"]'
    ).should('have.text', '0')
    cy.get('.flexlayout__tab_toolbar .flexlayout__tab_toolbar_button[title="Restore"]').click()
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    ).scrollTo('left')
  })

  it('showing PRB data for Alarm grid', () => {
    cy.get('[row-index="7"] > [col-id="Market_4G"]').first().should('have.text', '154').rightclick()
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').should('be.visible')
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').should('exist')
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').click()
    cy.wait(1000)
  })

  it('Showing KPI trend chart', () => {
    cy.get('[row-index="7"] > [col-id="RRC Setup LTE#"]').first().should('have.text', '362').rightclick()
    cy.get('div.ag-menu-option').contains('Show KPI Trend Chart').should('be.visible')
    cy.intercept('POST','/ecdshomewebservices/trend_chart_data').as('kpiTrendChartData')
    cy.get('div.ag-menu-option').contains('Show KPI Trend Chart').click()
    cy.wait('@kpiTrendChartData').then((interception) => {
     expect(interception.response.statusCode).to.equal(200)
     })
    cy.contains('KPI Trend Chart for carrierkey:').should('be.visible')
    cy.wait(3000)
    cy.get('i.close.icon').click()
    cy.contains('KPI Trend Chart for carrierkey:').should('not.exist')
  })

  it('highlights row in notes and atoll on alarm table row click', () => {
    cy.get('.ag-row-first').eq(1).click({ force: true })
    cy.get('.ag-row-selected').should('be.visible')
  })

  it('Checking Expiry date should not cross 120 days from now', ()=>{
    cy.get('#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="0"] > [col-id="ExpiryDate"]').type('2026-06-15 00:00:00:000{enter}')
    cy.wait(3000)
    cy.get('#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="0"] > [col-id="ExpiryDate"]').invoke('text').then((expiryDateText) => {
      const expiryDate = new Date(expiryDateText.trim());
      const currentDate = new Date();
      const maxExpiryDate = new Date();
      maxExpiryDate.setDate(currentDate.getDate() + 120);
      expect(expiryDate).to.be.within(currentDate, maxExpiryDate);
    })
  })

  it('Checking Expire button to expire the note', () =>{
    cy.get('Notes Expiring').should('be.visible')
    cy.get('Notes Expiring').click()
    cy.contains('button', 'Expire').should('not.be.disabled').click()
    cy.contains('Notes expired successfully').should('be.visible')
  })

  it('populates killer ue grid on triangle click for 4G ECDS', () => {
    cy.get('.ag-body-horizontal-scroll-viewport').eq(1).scrollTo('400px')
    cy.get('[row-index="16"] > [col-id="Init Cntxt SF#"]').click()
    // cy.get('[row-index="16"] > [col-id="eNB"]').should('have.text', '381')
    cy.get('.ag-pinned-left-cols-container > .ag-row-focus > [col-id="eNB"]').should('have.text', '381')
    cy.get(
      '#killerUETriangleConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > .ag-row-even > [col-id="eNB"]'
    ).should('have.text', '381')
    // cy.get('.ag-center-cols-container > .ag-row-even > [col-id="eNB"]').should('have.text', '381')
  })

  it('populates charts', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').eq(0).click()
    cy.get('#chart-markets').click()
    cy.get('#option-154').click()
    cy.get('#chart-markets').click()
    cy.get('#chart-kpis').click()
    cy.get(':nth-child(2) > .mb-0').eq(0).click()
    cy.get('#chart-kpis').click()
    cy.get('#trend-kpis').click()
    cy.get('.overflow-y-scroll > :nth-child(2) > .mb-0').eq(0).click()
    // cy.get(':nth-child(2) > .mb-0').eq(0).click()
    cy.get('#trend-kpis').click()
    cy.get('#fetch-chart').click()
    cy.get('.recharts-surface').should('have.length', '4')
  })
  it('enbChart drilldown to query page', () => {
    cy.get('.recharts-surface').eq(0).trigger('mouseover')
    cy.get(':nth-child(14) .recharts-dot').rightclick()
    cy.get('.rightClick > :nth-child(1) > :nth-child(1)').click()
    cy.get('.rightSubContextClick > .menuElement').click()
    cy.url().should('include', '/Query')
  })
})

describe('home screen 4g ECDS2', () => {
  beforeEach(() => {
    //cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()

    //Fetch data
    cy.get(':nth-child(3) > .flexlayout__border_button_content').eq(0).click()
    cy.get('#chart-markets').click()
    cy.get('#option-154').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.wait(10000)
  })
  it('home 4g, save note from alarm grid and check for success message', () => {
    cy.get('[row-index="4"] > [col-id="Record Count"]').rightclick()
    cy.get('div.ag-menu-option').contains('Add Notes').should('be.visible')
    cy.get('div.ag-menu-option').contains('Add Notes').click()
    cy.get('div[class="ui tiny modal transition visible active"]').should('be.visible')
    cy.get('textarea[placeholder="Enter your notes here..."]').type('Test note from cypress')
    cy.get('button[class="ui primary button"]').click()
    cy.contains('Notes saved successfully').should('be.visible')
  })
})
