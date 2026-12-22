describe('Home Screen View Loads Correctly', () => {
  before(() => {
    cy.login2('anotherUser')
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  it('loads default view', () => {
    cy.get(':nth-child(2) > .flexlayout__border_button_content').click()
    cy.get('#viewname').should('have.value', 'default-view')
    cy.get(':nth-child(2) > .flexlayout__border_button_content').click()
  })

  it('loads a view from view list', () => {
    // load a view
    cy.get(':nth-child(2) > .flexlayout__border_button_content').click()
    cy.get('.ag-row-first').eq(0).click()
  })

  it('has correct header network and region', () => {
    cy.is4G()
    cy.isECDS()
  })

  it('loads the altered view layout', () => {
    cy.get('.flexlayout__border_button_content').should('have.length', '4')
    cy.get('.flexlayout__tab_button--unselected').should('exist')
    cy.get('.flexlayout__tab').eq(3).invoke('width').should('be.greaterThan', 500)
  })

  // it('applies filters and columns from view on grids', () => {
  //   cy.get('.ag-side-button-button').eq(2).click()
  //   cy.get('[aria-posinset="3"] > .ag-column-select-column').find('input').should('be.checked')
  //   cy.get('.ag-side-button-button').eq(2).click()
  //   cy.get('.ag-side-button-button').eq(3).click()
  //   cy.get('.ag-filter-toolpanel > .ag-filter-list-panel > :nth-child(2)').contains('Market_4G').click()
  //   cy.get('[aria-posinset="5"] > .ag-set-filter-item > .ag-set-filter-item-checkbox')
  //     .find('input')
  //     .should('be.checked')
  //   cy.get('.ag-side-button-button').eq(3).click()
  //   cy.get('.ag-side-button-button').eq(4).click()
  //   cy.get('[aria-posinset="3"] > .ag-column-select-column').find('input').should('be.checked')
  //   cy.get('[aria-posinset="4"] > .ag-column-select-column').find('input').should('be.checked')
  //   cy.get('.ag-side-button-button').eq(4).click()
  // })

  it('shows chart', () => {
    cy.get('.recharts-surface').should('have.length', '3')
  })

  it('shows resized headers', () => {
    // cy.get('.ag-header').invoke('height').should('equal', 100)
    cy.get('[col-id="eNB"]').should('exist').invoke('width').should('be.greaterThan', 70)
  })

  it('loads moved columns', () => {
    cy.get('[aria-colindex="3"]').contains('eNB')
  })

  it('loads sorted column', () => {
    cy.get(
      '.ag-pinned-left-header > .ag-header-row > .ag-column-first > .ag-header-cell-comp-wrapper > .ag-cell-label-container > .ag-header-cell-label > .ag-sort-indicator-container > .ag-sort-ascending-icon > .ag-icon'
    ).should('be.visible')
  })
})
