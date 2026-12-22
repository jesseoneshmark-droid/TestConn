class StatisticsScreen {
  TypeCarrierKey(carrierKey) {
    cy.get('#statsCarrierKey').type(carrierKey)
  }
  selectMarketFromDropDown4g() {
    cy.get('#stat-markets').click()

    // Look specifically inside the dialog or menu container that appears
    cy.get('[role="dialog"], [role="menu"]').contains('154').click()
    cy.get('#stat-markets').click()
  }
  selectMarketFromDropDown5g() {
    cy.get('#stat-markets').click()

    // Look specifically inside the dialog or menu container that appears
    cy.get('[role="dialog"], [role="menu"]').contains('154').click()
    cy.get('#stat-markets').click()
  }
  SelectGroupBy() {
    cy.get('#react-select-9-input').click()
    cy.get('#react-select-9-option-4').click()
  }
  SelectKPI() {
    cy.get(':nth-child(4) > .flexlayout__border_button_content').click({ force: true })
    cy.contains('cell_name').dblclick({ force: true })
    cy.get('body').type('{esc}')
  }
  SelectKPI5g() {
    cy.get(':nth-child(4) > .flexlayout__border_button_content').click({ force: true })
    cy.contains('RSF LTE#').dblclick({ force: true })
    cy.get('body').type('{esc}')
  }
  ClickGetData() {
    cy.intercept('POST', '/ecdsstatwebservices/stats_screen_grid_data', (req) => {
      // Optionally modify the request here if needed
    }).as('getDataApi')
    cy.get('.flexlayout__border').contains('Filters').click()
    cy.contains('Get Data').click()
    // Wait for the API response and validate it
    cy.wait('@getDataApi').then((interception) => {
      // Check the status code
      expect(interception.response.statusCode).to.eq(200)

      // Validate the response body
      expect(interception.response.body).to.have.property('data')
      expect(interception.response.body.data).to.be.an('array')
    })
  }
}
export default new StatisticsScreen()
