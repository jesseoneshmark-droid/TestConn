class UnifiedFiltersPage {
  
  // 4G Filter Methods
  type4GCarrierPattern(pattern) {
    // First check if the input is disabled and try to enable it
    cy.contains('label', 'Market.eNB.Sector.Carrier Pattern')
      .parent()
      .find('input[placeholder="e.g., 300.50.*.* or *.*.*.*"]')
      .then(($input) => {
        if ($input.prop('disabled')) {
          cy.log('Input is disabled, attempting to enable it')
          // Try to trigger the form to be ready
          this.ensureKPIsSelected()
        }
      })
    
    // Wait for the input to be enabled and try to make it visible
    cy.contains('label', 'Market.eNB.Sector.Carrier Pattern')
      .parent()
      .find('input[placeholder="e.g., 300.50.*.* or *.*.*.*"]')
      .should('not.be.disabled')
      .scrollIntoView()
      .as('input4G')
    
    // Use force: true as fallback if visibility issues persist
    cy.get('@input4G').clear({ force: true })
    cy.get('@input4G').type(pattern, { force: true })
  }

  select4GGroupBy(groupByOption) {
    // Find the Group ENBs By select using the custom container class
    cy.contains('label', 'Group ENBs By')
      .parent()
      .find('.font-nhg-text-roman.text-lg.border.border-black')
      .click()
    
    // Wait for the dropdown menu to appear and then click the option
    cy.get('div[class*="menu"]', { timeout: 10000 }).should('be.visible')
    cy.get('div[class*="option"]').contains(groupByOption).click({ force: true })
  }

  // 5G Filter Methods  
  type5GCarrierPattern(pattern) {
    // Wait for the input to be enabled and try to make it visible
    cy.contains('label', 'Market.gNB.DU.Sector.Carrier Pattern')
      .parent()
      .find('input[placeholder="e.g., 300.50.*.*.10 or *.*.*.*.*"]')
      .should('not.be.disabled')
      .scrollIntoView()
      .as('input5G')
    
    // Use force: true as fallback if visibility issues persist
    cy.get('@input5G').clear({ force: true })
    cy.get('@input5G').type(pattern, { force: true })
  }

  select5GGroupBy(groupByOption) {
    // Find the 5G section's Group GNBs By dropdown using the custom container class
    cy.get('.grid.grid-cols-1.lg\\:grid-cols-2 > div')
      .eq(1)
      .find('label')
      .contains('Group GNBs By')
      .parent()
      .find('.font-nhg-text-roman.text-lg.border.border-black')
      .click()
    
    // Wait for the dropdown menu to appear and then click the option
    cy.get('div[class*="menu"]', { timeout: 10000 }).should('be.visible')
    cy.get('div[class*="option"]').contains(groupByOption).click({ force: true })
  }

  // Common Filter Methods
  selectDays(days) {
    // Click on Days checkbox multiselect trigger button
    cy.contains('label', 'Days')
      .parent()
      .find('button')
      .as('daysButton')
    cy.get('@daysButton').click()
    
    // Wait for popover to open
    cy.get('[data-radix-popper-content-wrapper]').should('be.visible')
    
    // Select each day - look for checkboxes with the day labels
    days.forEach(day => {
      cy.get(`label`).contains(day).click()
    })
    
    // Close the dropdown by pressing Escape or clicking outside
    cy.get('body').type('{esc}')
  }

  selectHours(hours) {
    // Click on Hours checkbox multiselect trigger button
    cy.contains('label', 'Hours')
      .parent()
      .find('button')
      .as('hoursButton')
    cy.get('@hoursButton').click()
    
    // Wait for popover to open
    cy.get('[data-radix-popper-content-wrapper]').should('be.visible')
    
    // Select each hour - look for checkboxes with the hour labels
    hours.forEach(hour => {
      cy.get(`label`).contains(hour.toString()).click()
    })
    
    // Close the dropdown by pressing Escape
    cy.get('body').type('{esc}')
  }

  selectGroupTimeBy(option) {
    // Find the Group Time By select using the custom container class
    cy.contains('label', 'Group Time By')
      .parent()
      .find('.font-nhg-text-roman.text-lg.border.border-black')
      .click()
    
    // Wait for the dropdown menu to appear and then click the option
    cy.get('div[class*="menu"]', { timeout: 10000 }).should('be.visible')
    cy.get('div[class*="option"]').contains(option).click({ force: true })
  }

  selectTimeframe(option) {
    // Find the Timeframe select using the custom container class
    cy.contains('label', 'Timeframe')
      .parent()
      .find('.font-nhg-text-roman.text-lg.border.border-black')
      .click()
    
    // Wait for the dropdown menu to appear and then click the option
    cy.get('div[class*="menu"]', { timeout: 10000 }).should('be.visible')
    cy.get('div[class*="option"]').contains(option).click({ force: true })
  }

  selectDateRange(startDate, endDate) {
    // Click on the Ant Design date range picker
    cy.get('.ant-picker-range').click()
    
    // Type in the start date
    cy.get('.ant-picker-input').first().as('startDateInput')
    cy.get('@startDateInput').clear()
    cy.get('@startDateInput').type(startDate)
    
    // Type in the end date  
    cy.get('.ant-picker-input').last().as('endDateInput')
    cy.get('@endDateInput').clear()
    cy.get('@endDateInput').type(endDate)
    
    // Click OK to confirm
    cy.get('.ant-btn-primary').contains('OK').click()
  }

  selectHourTime(hour, minute = '00') {
    // Click on the Ant Design time picker
    cy.get('.ant-picker').not('.ant-picker-range').click()
    
    // Select hour in time panel
    cy.get('.ant-picker-time-panel-column').first()
      .find('.ant-picker-time-panel-cell')
      .contains(hour.toString())
      .click()
    
    // Select minute if provided
    if (minute !== '00') {
      cy.get('.ant-picker-time-panel-column').last()
        .find('.ant-picker-time-panel-cell')
        .contains(minute)
        .click()
    }
    
    // Click OK to confirm
    cy.get('.ant-btn-primary').contains('OK').click()
  }

  setMaxRecords(records) {
    // Wait for the input to be enabled and try to make it visible
    cy.contains('label', 'Max Records')
      .parent()
      .find('input[placeholder="5000"]')
      .should('not.be.disabled')
      .scrollIntoView()
      .as('maxRecordsInput')
    
    // Use force: true as fallback if visibility issues persist
    cy.get('@maxRecordsInput').clear({ force: true })
    cy.get('@maxRecordsInput').type(records, { force: true })
  }

  toggleFWAData() {
    cy.get('#fwa-data').click()
  }

  clickSubmit() {
    cy.intercept('POST', '/ecdsstatwebservices/stats_screen_grid_data').as('submitData')
    cy.contains('button', 'Submit').should('be.visible').and('not.be.disabled').click()
  }

  clickClearFilter() {
    cy.contains('button', 'Clear Filter').should('be.visible').click()
    // Wait a moment for the form to clear
    cy.wait(500)
  }

  // KPI Selection Methods
  click4GKPISelection() {
    // Look for KPI selection button or panel for 4G
    cy.contains('Click to select 4G KPIs').should('be.visible').click({ force: true })
    
    // Wait for KPI selection panel to open
    cy.wait(2000)
    
    // Verify that some form of KPI selection interface is now visible
    cy.get('body').should('contain.text', 'KPI')
  }

  select4GKPI(kpiName) {
    // Wait for KPI selection panel to be visible
    cy.get('body').should('contain', 'KPI')
    cy.wait(1000)
    
    // Simple approach: directly find and select the KPI
    cy.contains(kpiName).should('be.visible').dblclick({ force: true })
    
    // Wait for selection to be processed
    cy.wait(1000)
    
    // Try to close the KPI selection panel
    cy.get('body').then(($body) => {
      if ($body.find('button').filter(':contains("Done")').length > 0) {
        cy.get('button').contains('Done').click()
      } else if ($body.find('button').filter(':contains("OK")').length > 0) {
        cy.get('button').contains('OK').click()
      } else if ($body.find('button').filter(':contains("Apply")').length > 0) {
        cy.get('button').contains('Apply').click()
      } else if ($body.find('button').filter(':contains("Save")').length > 0) {
        cy.get('button').contains('Save').click()
      } else {
        // Try pressing escape to close
        cy.get('body').type('{esc}')
      }
    })
  }

  // 5G KPI Selection Methods
  click5GKPISelection() {
    // Look for KPI selection button or panel for 5G
    cy.contains('Click to select 5G KPIs').should('be.visible').click({ force: true })
    
    // Wait for KPI selection panel to open
    cy.wait(2000)
    
    // Verify that some form of KPI selection interface is now visible
    cy.get('body').should('contain.text', 'KPI')
  }

  select5GKPI(kpiName) {
    // Wait for KPI selection panel to be visible
    cy.get('body').should('contain', 'KPI')
    cy.wait(1000)
    
    // Simple approach: directly find and select the KPI
    cy.contains(kpiName).should('be.visible').dblclick({ force: true })
    
    // Wait for selection to be processed
    cy.wait(500)
    
    // Try to close the KPI selection panel if it's still open
    cy.get('body').then(($body) => {
      if ($body.find('button').filter(':contains("Done")').length > 0) {
        cy.get('button').contains('Done').click()
      } else if ($body.find('button').filter(':contains("OK")').length > 0) {
        cy.get('button').contains('OK').click()
      } else if ($body.find('button').filter(':contains("Save")').length > 0) {
        cy.get('button').contains('Save').click()
      } else {
        // Try pressing escape to close
        cy.get('body').type('{esc}')
      }
    })
  }

  // Validation Methods
  verifySubmitEnabled() {
    cy.contains('button', 'Get Data').should('not.be.disabled')
  }

  verifySubmitDisabled() {
    cy.contains('button', 'Get Data').should('be.disabled')
  }

  verify4GValidationError(message) {
    cy.get('.grid.grid-cols-1.lg\\:grid-cols-2 > div')
      .first()
      .find('.border-red-500')
      .should('be.visible')
    cy.get('.grid.grid-cols-1.lg\\:grid-cols-2 > div')
      .first()
      .find('.text-red-600')
      .should('be.visible')
  }

  verify5GValidationError(message) {
    cy.get('.grid.grid-cols-1.lg\\:grid-cols-2 > div')
      .eq(1)
      .find('.border-red-500')
      .should('be.visible')
    cy.get('.grid.grid-cols-1.lg\\:grid-cols-2 > div')
      .eq(1)
      .find('.text-red-600')
      .should('be.visible')
  }

  verifyFieldsCleared() {
    cy.get('input[placeholder="e.g., 300.50.*.* or *.*.*.*"]').should('have.value', '')
    cy.get('input[placeholder="e.g., 300.50.*.*.10 or *.*.*.*.*"]').should('have.value', '')
    cy.get('input[placeholder="5000"]').should('have.value', '5000')
  }

  // Helper methods for complex interactions
  selectSpecificInterval() {
    this.selectTimeframe('Specific Interval')
  }

  selectSpecificHourInterval() {
    this.selectTimeframe('Specific Hour Interval')
  }

  configureBasic4GFilters(pattern = '300.50.*.*') {
    this.type4GCarrierPattern(pattern)
    this.select4GGroupBy('Mkt_4G.*.*.*')
  }

  configureBasic5GFilters(pattern = '300.*.*.*.10') {
    this.type5GCarrierPattern(pattern)
     this.select5GGroupBy('Mkt_5G.*.*.*.Carrier_5G')
  }

  configureTimeFilters(groupTimeBy = 'Hourly', timeframe = 'Today') {
    this.selectGroupTimeBy(groupTimeBy)
    this.selectTimeframe(timeframe)
  }

  // Wait for API response after submit
  waitForSubmitResponse() {
    cy.wait('@submitData').then((interception) => {
      expect(interception.response.statusCode).to.eq(200)
      expect(interception.response.body).to.have.property('data')
      expect(interception.response.body.data).to.be.an('array')
    })
  }

  // Debug helper method
  debugElement(labelText) {
    cy.contains('label', labelText)
      .parent()
      .then(($el) => {
        cy.log('Element HTML:', $el.html())
        cy.log('Element classes:', $el.attr('class'))
      })
  }

  // Wait for the unified filters form to be ready
  waitForFormReady() {
    // First, ensure the filters panel is active/visible
    this.ensureFiltersVisible()
    
    // Wait for the form structure to be present
    cy.contains('label', 'Market.eNB.Sector.Carrier Pattern').should('be.visible')
    cy.contains('label', 'Group Time By').should('be.visible')
    
    // Wait a moment for any initialization to complete
    cy.wait(1000)
  }

  // Ensure the filters panel/tab is visible and active
  ensureFiltersVisible() {
    // Look for the filters tab or button and click it if needed
    cy.get('body').then(($body) => {
      // Check if there's a filters tab that needs to be activated
      if ($body.find('.flexlayout__border').length > 0) {
        // Look for a filters tab or button
        cy.get('.flexlayout__border').contains('Filters').click()
        cy.wait(500)
      }
      
      // Alternative: look for a filters button in the interface
      if ($body.find('[class*="border_button"]').length > 0) {
        cy.get('[class*="border_button"]').contains('Filters').click()
        cy.wait(500)
      }
      
      // Check if there are any tabs that mention filters or configuration
      if ($body.find('.flexlayout__tab').length > 0) {
        cy.get('.flexlayout__tab').each(($tab) => {
          const tabText = $tab.text()
          if (tabText.toLowerCase().includes('filter') || tabText.toLowerCase().includes('config')) {
            cy.wrap($tab).click()
            cy.wait(500)
          }
        })
      }
    })
  }

  // Check if KPIs need to be selected first
  ensureKPIsSelected() {
    // Check if there are any KPI selection panels or buttons that need to be clicked
    // This might be required before the carrier pattern inputs are enabled
    
    // Look for any KPI selection areas or buttons
    cy.get('body').then(($body) => {
      // Check if there's a KPI selection panel that needs to be opened
      if ($body.find('[class*="border_button"]').length > 0) {
        cy.log('Found KPI selection area, attempting to select KPIs')
        // Click on KPI selection area if it exists
        cy.get('[class*="border_button"]').first().click()
        
        // Wait for KPI panel to open and select a basic KPI
        cy.wait(1000)
        
        // Look for any available KPI to select
        cy.get('body').then(($kpiBody) => {
          if ($kpiBody.find('[data-testid*="kpi"], [class*="kpi"]').length > 0) {
            cy.get('[data-testid*="kpi"], [class*="kpi"]').first().click()
          }
        })
        
        // Close the KPI panel by pressing escape
        cy.get('body').type('{esc}')
      }
    })
    
    // Wait a bit more for the form to be ready
    cy.wait(2000)
  }
}

export default new UnifiedFiltersPage()