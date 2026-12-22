describe('Generic Graphing Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/GenericGraphing')
    cy.url().should('include', '/GenericGraphing')
    cy.isECDS()
  })
  it('Select the X2HO Success, Fail In, Fail Out from Kpi Selection Option Drop Down', () => {
    cy.get('#kpiSelectionOption').click()
    cy.get(':nth-child(24) > .flex > .mb-0').click().should('have.text', 'X2HO Fail Out')
    cy.get(':nth-child(25) > .flex > .mb-0').click().should('have.text', 'X2HO Fail In')
    cy.get(':nth-child(26) > .flex > .mb-0').click().should('have.text', 'X2HO Success')
    cy.get('#kpiSelectionOption').click()
    cy.get(':nth-child(1) > .px-7').click()
  })
})
