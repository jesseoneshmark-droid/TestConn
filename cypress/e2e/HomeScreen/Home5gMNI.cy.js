describe('Home Screen 5G MNI', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.setRegionMNI()
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isMNI()
  })

  it('region grid shows 5G MNI data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-70').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('.ag-row-first > [col-id="LH Record Count"]').should('have.text', '15624')
  })

  it('alarm grid shows 5G MNI data', () => {
    cy.get('.ag-row-first > [col-id="Record Count"]').should('have.text', '125')
  })

  it('highlights row in notes and atoll on alarm table row click', () => {
    cy.get('.ag-row-first').eq(2).click()
    cy.get('.ag-row-selected').should('be.visible')
  })

  it('Checking Expire button to expire the note', () =>{
    cy.get('Notes Expiring').should('be.visible')
    cy.get('Notes Expiring').click()
    cy.contains('button', 'Expire').should('not.be.disabled').click()
    cy.contains('Notes expired successfully').should('be.visible')
  })

  it('populates killer ue grid on triangle click for 5G MNI', () => {
    cy.get('.KillerUE_Flag').should('exist').click()
    // cy.get('[row-index="0"] > [col-id="gNB"]').should('have.text', '000200120012')
    cy.get(
      '#killerUETriangleConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > .ag-row-even > [col-id="gNB"]'
    ).should('have.text', '0012')
  })

  it('populates charts', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    // cy.get('#option-70').click()
    cy.get('#chart-markets').click()
    cy.get('#chart-kpis').click()
    cy.get(':nth-child(2) > .mb-0').click()
    cy.get('#chart-kpis').click()
    cy.get('#trend-kpis').click()
    cy.get(':nth-child(2) > .mb-0').click()
    cy.get('#trend-kpis').click()
    cy.get('#fetch-chart').click()
    cy.get('.recharts-surface').should('have.length', '2')
  })
})
