describe('Query Screen ANPD', () => {
  before(() => {
    cy.login2()
    cy.visit('/anpdQuery')
    cy.wait(1000)
    cy.url().should('include', '/anpdQuery')
    cy.wait(1000)
    // cy.setRegionMNI()
    // cy.isMNI()
  })
  it('RegionMarket 5g get data ANPD', () => {
    cy.get('#query-markets-5g').click()

    // Look specifically inside the dialog or menu container that appears
    cy.get('[role="dialog"], [role="menu"]').contains('70').click()
    cy.get('#query-markets-4g').click()
    cy.contains('Get Data').click()
  })
})
