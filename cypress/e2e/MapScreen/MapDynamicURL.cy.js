describe('Map Screen Layout - Dynamic URL Routing', () => {
  const TEST_VIEW = 'TestMap'

  beforeEach(() => {
    // Alias view-list and view-detail calls
    cy.intercept({ method: 'POST', url: /getuserviews/ }).as('getViewList')
    cy.intercept({ method: 'POST', url: /getuserdetails/ }).as('getView')
  })


  before(() => {
    cy.login2()
    cy.visit('/Map')

    cy.url().should('include', '/Map')
    cy.is4G()
    cy.isECDS()
  })

  it('Load UserViews from URL', () => {
    cy.visit(`/Map?viewName=${TEST_VIEW}`)
    // wait for view-list then view-details
    cy.wait('@getViewList')
    cy.url().should('include', `/Map?viewName=${TEST_VIEW}`)

    cy.get('#active-view-name').should('contain.text', TEST_VIEW)
    cy.get('.flexlayout__border_button_content').contains('Configure').click()
    cy.get('#region-select').should('contain.text', 'Upstate_New_York_MNI')
    cy.get('#market_list').should('contain.text', '70, 71')
  })

  it('Load UserViews that doesnt exist from URL', () => {
    cy.visit(`/Map?viewName=ThisViewDoesNotExist`)
    cy.wait('@getViewList')
    cy.contains("The view 'ThisViewDoesNotExist' doesn't exist.").should('be.visible')
    // app should not keep the non-existent view param
    cy.url().should('not.include', 'viewName=ThisViewDoesNotExist')
  })

  it('Selecting UserView should update URL', () => {
    cy.visit('/Map')
    cy.wait('@getViewList')
    cy.url().should('include', '/Map')

    cy.get('.flexlayout__border_button_content').contains('View').click()
   cy.get('#select-all-views-filter').click();
    cy.get('#select-all-technology-filter').click();
    cy.get('#select-all-vendors-filter').click();
    cy.contains('div[role="gridcell"][col-id="viewname"]', TEST_VIEW)
      .should('be.visible')
      .click()
    cy.wait('@getView')
    cy.url().should('include', `/Map?viewName=${TEST_VIEW}`)
    cy.get('.flexlayout__border_button_content').contains('Configure').click()
    cy.get('#region-select').should('contain.text', 'Upstate_New_York_MNI')
    cy.get('#market_list').should('contain.text', '70, 71')
  })
})
