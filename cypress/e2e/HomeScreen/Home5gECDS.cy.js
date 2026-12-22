describe('Home Screen 5G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isECDS()
  })

  it('region grid shows 5G ECDS data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-152').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('[row-index="8"] > [col-id="LH 5G ENDC SGNB Drops #"]').should('have.text', '61112')
  })

  it('alarm grid displays 5G ECDS data', () => {
    cy.get('[row-index="2"] > [col-id="Record Count"]').should('have.text', '12')
  })

  it('showing PRB data for Alarm grid', () => {
    cy.get('[row-index="13"] > [col-id="Market_5G"]').first().should('have.text', '152').rightclick()
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').should('be.visible')
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').should('exist')
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').click()
    cy.wait(1000)
  })

  it('Checking Expire button to expire the note', () =>{
    cy.get('Notes Expiring').should('be.visible')
    cy.get('Notes Expiring').click()
    cy.contains('button', 'Expire').should('not.be.disabled').click()
    cy.contains('Notes expired successfully').should('be.visible')
  })

  it('populates killer ue grid on triangle click for 5G ECDS', () => {
    cy.get('.ag-body-horizontal-scroll-viewport').eq(1).scrollTo('50px')
    cy.get('.KillerUE_Flag').should('exist').eq(0).click()
    // cy.get('[row-index="0"] > [col-id="gNB"]').should('have.text', '061570250012')
    cy.get(
      '#killerUETriangleConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > .ag-row-even > [col-id="gNB"]'
    ).should('have.text', '7025')
  })

  it('highlights row in notes and atoll on alarm table row click', () => {
    cy.get('.ag-row-first').eq(2).click()
    cy.get('.ag-row-selected').should('be.visible')
  })

  it('populates charts', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-154').click()
    cy.get('#chart-markets').click()
    cy.get('#chart-kpis').click()
    cy.get(':nth-child(2) > .mb-0').click()
    cy.get('#chart-kpis').click()
    cy.get('#trend-kpis').click()
    cy.get(':nth-child(2) > .mb-0').click()
    cy.get('#trend-kpis').click()
    cy.get('#fetch-chart').click()
    cy.get('.recharts-surface').should('have.length', '4')
  })
})
