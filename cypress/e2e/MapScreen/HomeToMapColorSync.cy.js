describe('Home to Map Table Color Sync', () => {
  const targetHeaderSelector =
    '#alarmGridConfig > div > div.ag-root-wrapper.ag-ltr.ag-layout-normal > div.ag-root-wrapper-body.ag-focus-managed.ag-layout-normal > div.ag-root.ag-unselectable.ag-layout-normal.ag-body-vertical-content-no-gap.ag-body-horizontal-content-no-gap > div.ag-header.ag-pivot-off.ag-header-allow-overflow > div.ag-pinned-left-header > div > div:nth-child(5)'

  const selectMarketFromAvailableDropdown = () => {
    cy.get('body').then(($body) => {
      const dropdownSelector = $body.find('#chart-markets:visible').length > 0 ? '#chart-markets' : '#market_list'

      cy.get(`${dropdownSelector}:visible`, { timeout: 30000 }).first().click({ force: true })
      cy.wait(500)

      if ($body.find('#option-1024:visible').length > 0) {
        cy.get('#option-1024:visible', { timeout: 30000 }).first().click({ force: true })
      } else {
        cy.get('[id^="option-"]:visible, div[class*="option"]:visible', { timeout: 30000 })
          .first()
          .click({ force: true })
      }

      cy.wait(500)
      cy.get(`${dropdownSelector}:visible`, { timeout: 30000 }).first().click({ force: true })
      cy.wait(500)
    })
  }

  const clickApplyOrFetch = () => {
    cy.get('body').then(($body) => {
      if ($body.find('#fetch-chart:visible').length > 0) {
        cy.get('#fetch-chart:visible', { timeout: 30000 }).first().click({ force: true })
        return
      }

      if ($body.find('[id^="radix-"] button:visible').length > 0) {
        const applyButton = $body
          .find('[id^="radix-"] button:visible')
          .filter((_, el) => el.innerText.trim().toLowerCase() === 'apply')

        if (applyButton.length > 0) {
          cy.wrap(applyButton.first()).click({ force: true })
          return
        }
      }

      cy.contains('button:visible', /^apply$/i, { timeout: 30000 })
        .first()
        .click({ force: true })
    })
  }

  it('should keep same custom column header color when switching Home -> Map', () => {
    // Login
    cy.login2()

    // Go to Home
    cy.visit('/Home')
    cy.url().should('include', '/Home')

    // Dismiss compliance modals
    cy.get('body').then(($body) => {
      const yesButtons = $body.find('button:visible').filter((_, el) => el.innerText.trim() === 'Yes')
      if (yesButtons.length > 0) {
        cy.wrap(yesButtons.first()).click({ force: true })
      }
    })

    cy.wait(1000)

    // Click Configure button - simple working selector from Home4gECDS
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click({ force: true })
    cy.wait(1000)

    // Select market (supports both #chart-markets and #market_list)
    selectMarketFromAvailableDropdown()

    // Click Apply/Fetch button (supports #fetch-chart and Radix dialog Apply)
    clickApplyOrFetch()
    cy.wait(3000)

    // Wait for table to populate
    cy.get('.ag-row', { timeout: 60000 }).should('have.length.greaterThan', 0)

    // Capture target column id for Home -> Map same-column comparison
    cy.get(targetHeaderSelector, { timeout: 30000 }).as('targetHeaderHome')
    cy.get('@targetHeaderHome')
      .should('have.attr', 'col-id')
      .then((targetColId) => {
        cy.wrap(targetColId).as('targetColId')
      })
    cy.get('@targetHeaderHome').closest('.ag-root').as('homeGridRoot')

    // Click column header menu using exact selector
    cy.get(`${targetHeaderSelector} > div.ag-header-cell-comp-wrapper > div > span > span`, { timeout: 30000 }).click({
      force: true
    })
    cy.wait(500)

    // Click Color Picker option - using simpler selector from Map4gECDS test
    cy.get('div.ag-menu-list.ag-focus-managed > div:nth-child(12)').click({ force: true })
    cy.wait(1000)

    // Enter color in input field - using pattern from Map4gECDS
    cy.get(':nth-child(1) > #colorText').invoke('val', '#FF5733')
    cy.wait(500)
    cy.get(':nth-child(1) > #colorText').trigger('change')
    cy.wait(500)

    // Click Apply button - using pattern from Map4gECDS
    cy.contains('Column Color Picker')
      .parent()
      .within(() => {
        cy.get('button#apply-button').click({ force: true })
      })
    cy.wait(1000)

    // Close color picker dialog if X button is present
    cy.get('body').then(($body) => {
      const xButtons = $body.find('button:visible').filter((_, el) => el.innerText.trim() === 'X')
      if (xButtons.length > 0) {
        cy.wrap(xButtons.first()).click({ force: true })
      }
    })
    cy.wait(500)

    // Capture Home header color after apply
    cy.get('@targetColId').then((targetColId) => {
      cy.get('@homeGridRoot')
        .find(`.ag-header-row [col-id="${targetColId}"]`)
        .filter(':visible')
        .first()
        .invoke('css', 'background-color')
        .then((homeHeaderColor) => {
          cy.log(`Home header color for ${targetColId}: ${homeHeaderColor}`)
          cy.wrap(homeHeaderColor).as('homeColor')
        })
    })

    cy.wait(500)

    // Navigate to Map using tab click (fallback to direct URL)
    cy.get('body').then(($body) => {
      if ($body.find('#Map').length > 0) {
        cy.get('#Map').click({ force: true })
      } else {
        cy.visit('/Map')
      }
    })
    cy.url().should('include', '/Map')

    cy.wait(1000)

    // Dismiss compliance modal on Map if present
    cy.get('body').then(($body) => {
      const yesButtons = $body.find('button:visible').filter((_, el) => el.innerText.trim() === 'Yes')
      if (yesButtons.length > 0) {
        cy.wrap(yesButtons.first()).click({ force: true })
      }
    })

    cy.wait(500)

    // Populate Map table with same configuration
    cy.get('.flexlayout__border_button_content:visible').contains('Configure').first().click()
    cy.wait(1000)

    // Select market on Map (supports both #chart-markets and #market_list)
    selectMarketFromAvailableDropdown()

    clickApplyOrFetch()
    cy.wait(3000)

    // Wait for Map table to populate (use selectors proven in existing Map tests)
    cy.get(
      '.ag-pinned-left-cols-container > [row-index]:visible, .ag-center-cols-container .ag-row:visible, .ag-row[row-index]:visible',
      { timeout: 60000 }
    ).should('have.length.greaterThan', 0)

    // Scope subsequent header lookup to the Map grid root only
    cy.get(
      '.ag-pinned-left-cols-container > [row-index]:visible, .ag-center-cols-container .ag-row:visible, .ag-row[row-index]:visible'
    )
      .first()
      .closest('.ag-root')
      .as('mapGridRoot')

    // Explicit assertion: verify same column header on Map has same background color as Home
    cy.get('@targetColId').then((targetColId) => {
      cy.get('@homeColor').then((homeColor) => {
        cy.get('@mapGridRoot')
          .find(`.ag-header-row [col-id="${targetColId}"]`)
          .filter(':visible')
          .first()
          .invoke('css', 'background-color')
          .then((mapColor) => {
            cy.log(`Map header color for ${targetColId}: ${mapColor}`)
            expect(mapColor, `Map column header color should match Home for column ${targetColId}`).to.equal(homeColor)
          })
      })
    })
  })
})
