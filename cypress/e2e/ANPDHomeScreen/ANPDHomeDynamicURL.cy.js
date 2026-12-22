describe('ANPD HomeScreenLayout ', () => {
  const TEST_VIEW = 'TestAnpdHome'
  beforeEach(() => {
    // Alias view-list and view-detail calls
    cy.intercept({ method: 'POST', url: /getuserviews/ }).as('getViewList')
    cy.intercept({ method: 'POST', url: /getuserdetails/ }).as('getView')
  })

  before(() => {
    cy.login2()
    cy.visit('/anpdHome')
    cy.url().should('include', '/anpdHome')
  })

  it('Load UserViews from URL', () => {
    cy.visit(`/anpdHome?viewName=${TEST_VIEW}`)
    // wait for view-list then view-details
    cy.wait('@getViewList')
    cy.url().should('include', `/anpdHome?viewName=${TEST_VIEW}`)


    cy.get('#active-view-name').should('contain.text', TEST_VIEW)
    cy.get('.flexlayout__border_button_content').contains('Configure').click()
    cy.get('#region-dropdown').should('contain.text', 'Upstate_New_York, New_York_Metro')
    cy.get('#market-dropdown').should('contain.text', '70')
  })

  it('Load UserViews that doesnt exist from URL', () => {
    cy.visit(`/anpdHome?viewName=ThisViewDoesNotExist`)
    cy.wait('@getViewList')
    cy.contains("The view 'ThisViewDoesNotExist' doesn't exist.").should('be.visible')
    // app should not keep the non-existent view param
    cy.url().should('not.include', 'viewName=ThisViewDoesNotExist')
  })

  it('Selecting UserView should update URL', () => {
    cy.visit('/anpdHome')
    cy.wait('@getViewList')
    cy.url().should('include', '/anpdHome')

    cy.get('.flexlayout__border_button_content').contains('View').click()
    cy.get('#select-all-views-filter').click();
    cy.get('#select-all-technology-filter').click();
    cy.get('#select-all-vendors-filter').click();
    cy.contains('div[role="gridcell"][col-id="viewname"]', TEST_VIEW)
      .should('be.visible')
      .click()
    cy.wait('@getView')
    cy.url().should('include', `/anpdHome?viewName=${TEST_VIEW}`)
    cy.get('.flexlayout__border_button_content').contains('Configure').click()
    cy.get('#region-dropdown').should('contain.text', 'Upstate_New_York, New_York_Metro')
    cy.get('#market-dropdown').should('contain.text', '70')
  })
})