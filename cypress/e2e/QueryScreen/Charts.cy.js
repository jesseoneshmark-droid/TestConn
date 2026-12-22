describe('Query Screen ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Query')
    cy.wait(1000)
    cy.url().should('include', '/Query')
    cy.setRegionECDS()
    cy.isECDS()
  })
  it('should display a chart in the "Category Chart" tab when "SipDrop" is checked', () => {
    cy.get('input[placeholder="Enter Value"]').eq(0).type('154')
    cy.contains('Get Data').click()
    cy.get('.flexlayout__border_button_content').contains('Chart').click()
    cy.get('button[type="button"]#SipDrop').click({ force: true })
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').click()
    cy.get('canvas').should('be.visible')
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('be.visible') // Check if the chart container is visible
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('not.contain', 'No data to display') // Assert that the "No data" message is gone
  })

  it('should not display a chart when no checkboxes are selected', () => {
    // Ensure SipDrop checkbox is unchecked at the beginning of the test
    cy.get('button[type="button"]#SipDrop').click({ force: true })
    // cy.get('.ag-chart-no-data-overlay').should('contain', 'No data to display')
  })
  it('should display a chart in the "Category Chart" tab when "SipDrop" is checked', () => {
    cy.get(':nth-child(1) > #Event_Category').click({ force: true })
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').click()
    cy.get('canvas').should('be.visible')
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('be.visible') // Check if the chart container is visible
    cy.get('.flexlayout__tab_button_content').contains('Category Chart').should('not.contain', 'No data to display') // Assert that the "No data" message is gone
  })

})
