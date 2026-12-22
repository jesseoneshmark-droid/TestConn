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
