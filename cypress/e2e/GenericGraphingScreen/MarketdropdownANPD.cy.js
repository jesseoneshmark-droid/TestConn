describe('GenericGraphing Screen 5G, 4G ANPD ', () => {
  before(() => {
    cy.login2()
    cy.visit('/anpdGenericGraphing')
    cy.wait(1000)
    cy.url().should('include', '/anpdGenericGraphing')
    cy.wait(1000)
  })

  //5G
  it('Get GenericGraphing  ANPD Market dropdown ', () => {
    cy.get('#kpiSelectionOption').click()
    cy.contains('RecordCount_AMF').click()
    cy.get('#kpiSelectionOption').click()

    cy.get('#markets').click()
    cy.get('[role="dialog"], [role="menu"]').contains('70').click()
    cy.get('#markets').click()
    // cy.get(':nth-child(4) > .flex').type('*.*.*.*.*')
    cy.contains('Generate Chart').click()
    cy.get('canvas').should('exist')
  })
})
