describe('Query Screen ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Query')
    cy.wait(1000)
    cy.url().should('include', '/Query')
    cy.setRegionMNI()
    cy.isMNI()
  })
  it('RegionMarket 4g get data MNI', () => {
    cy.get('#query-markets-4g').click()

    // Look specifically inside the dialog or menu container that appears
    cy.get('[role="dialog"], [role="menu"]').contains('70').click()
    cy.get('#query-markets-4g').click()
    cy.contains('Get Data').click()
  })
})
