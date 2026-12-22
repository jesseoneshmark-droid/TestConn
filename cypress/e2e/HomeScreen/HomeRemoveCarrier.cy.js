describe('Home Screen - Remove the Carrier from Alarm Grid', () => {
  describe('4G ECDS - Remove the Carrier context menu', () => {
    before(() => {
      cy.login2()
      cy.visit('/Home')
      cy.url().should('include', '/Home')

      // Open configure tab, select a market, and fetch data
      cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
      cy.get('#chart-markets').click()
      cy.get('#option-1024').click()
      cy.get('#chart-markets').click()
      cy.get('#fetch-chart').click()
      cy.wait(10000)
    })

    it('should show "Remove the Carrier" option in the alarm grid context menu when a row is selected', () => {
      // Step 1: Verify the alarm grid has data
      cy.get('#myGridVertical.alarm-grid .ag-center-cols-container .ag-row').should('have.length.greaterThan', 0)

      // Step 2: Click a row in the alarm grid to select it
      cy.get('#myGridVertical.alarm-grid .ag-center-cols-container [row-index="0"]').first().click({ force: true })
      cy.get('#myGridVertical.alarm-grid .ag-row-selected').should('exist')

      // Step 3: Right-click the selected row to open context menu
      cy.get('#myGridVertical.alarm-grid .ag-center-cols-container [row-index="0"]').first().rightclick({ force: true })

      // Step 4: Verify "Remove the Carrier" option exists and is enabled
      cy.get('div.ag-menu-option').contains('Remove the Carrier').should('be.visible')
      cy.get('div.ag-menu-option')
        .contains('Remove the Carrier')
        .closest('.ag-menu-option')
        .should('not.have.class', 'ag-menu-option-disabled')
    })
  })

  describe('4G MNI - Remove the Carrier context menu', () => {
    before(() => {
      cy.login2()
      cy.visit('/Home')
      cy.url().should('include', '/Home')
      cy.setRegionMNI()
      cy.wait(1000)

      // Open configure tab, select a market, and fetch data
      cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
      cy.get('#chart-markets').click()
      cy.get('#option-1024').click()
      cy.get('#chart-markets').click()
      cy.get('#fetch-chart').click()
      cy.wait(10000)
    })

    it('should show "Remove the Carrier" option in the alarm grid context menu when a row is selected', () => {
      // Step 1: Verify the alarm grid has data
      cy.get('#myGridVertical.alarm-grid .ag-center-cols-container .ag-row').should('have.length.greaterThan', 0)

      // Step 2: Click a row in the alarm grid to select it
      cy.get('#myGridVertical.alarm-grid .ag-center-cols-container [row-index="0"]').first().click({ force: true })
      cy.get('#myGridVertical.alarm-grid .ag-row-selected').should('exist')

      // Step 3: Right-click the selected row to open context menu
      cy.get('#myGridVertical.alarm-grid .ag-center-cols-container [row-index="0"]').first().rightclick({ force: true })

      // Step 4: Verify "Remove the Carrier" option exists and is enabled
      cy.get('div.ag-menu-option').contains('Remove the Carrier').should('be.visible')
      cy.get('div.ag-menu-option')
        .contains('Remove the Carrier')
        .closest('.ag-menu-option')
        .should('not.have.class', 'ag-menu-option-disabled')
    })
  })
})
