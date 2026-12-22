describe('Query Screen ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Query')
    cy.wait(1000)
    cy.url().should('include', '/Query')
    cy.setRegionECDS()
    cy.isECDS()
  })
  it('RegionMarket 4g get data', () => {
    // cy.contains('Markets 4G').click()
    cy.get('#query-markets-4g').click()

    // Look specifically inside the dialog or menu container that appears
    cy.get('[role="dialog"], [role="menu"]').contains('154').click()
    cy.get('#query-markets-4g').click()
    cy.contains('Get Data').click()
    cy.get('.flexlayout__border_button_content').contains('Chart').click()
    cy.get('button[type="button"]#SipDrop').click({ force: true })
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').click()
    cy.get('canvas').should('be.visible')
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('be.visible') // Check if the chart container is visible
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('not.contain', 'No data to display') // Assert that the "No data" message is gone
  })
  // it('should display a chart in the "Category Chart" tab when "SipDrop" is checked', () => {
  //   // cy.contains('Markets 4G').click()
  //   cy.get('#query-markets-4g').click()

  //   // Look specifically inside the dialog or menu container that appears
  //   cy.get('[role="dialog"], [role="menu"]').contains('154').click()
  //   cy.get('#query-markets-4g').click()
  //   cy.contains('Get Data').click()
  //   cy.get('.flexlayout__border_button_content').contains('Chart').click()
  //   cy.get('button[type="button"]#SipDrop').click({ force: true })
  //   cy.get('.flexlayout__tab_button_content').contains('Category Chart').click()
  //   cy.get('canvas').should('be.visible')
  //   cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('be.visible') // Check if the chart container is visible
  //   cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('not.contain', 'No data to display') // Assert that the "No data" message is gone
  // })
})
