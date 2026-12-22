describe('ANPD MapScreenLayout ', () => {
  const TEST_VIEW = 'TestAnpdMap'

  beforeEach(() => {
    // Alias view-list and view-detail calls
    cy.intercept({ method: 'POST', url: /getuserviews/ }).as('getViewList')
    cy.intercept({ method: 'POST', url: /getuserdetails/ }).as('getView')
  })

   before(() => {
    cy.login2()
    cy.visit('/anpdMap')
    
    cy.url().should('include', '/anpdMap')
  })
  
  it('Load UserViews from URL', () => {
    cy.visit(`/anpdMap?viewName=${TEST_VIEW}`);
    // wait for view-list then view-details
    cy.wait('@getViewList')
    cy.url().should('include', `/anpdMap?viewName=${TEST_VIEW}`);

    cy.get('#active-view-name').should('contain.text', TEST_VIEW);
    cy.get('.flexlayout__border_button_content').contains('Configure').click();
    cy.get('#region_list').should('contain.text', 'Upstate_New_York');

    cy.get('#market_list').should('contain.text', '71');
  });

  it('Load UserViews that doesnt exist from URL', () => {
    cy.visit(`/anpdMap?viewName=ThisViewDoesNotExist`);
    cy.wait('@getViewList')
    cy.contains("The view 'ThisViewDoesNotExist'  doesn't exist.").should('be.visible')
    // app should not keep the non-existent view param
    cy.url().should('not.include', 'viewName=ThisViewDoesNotExist')
  });
  it('Selecting UserView should update URL', () => {
    cy.visit('/anpdMap');
    cy.wait('@getViewList')
    cy.url().should('include', '/anpdMap');
    
    cy.get('.flexlayout__border_button_content').contains('View').click();
    cy.get('#select-all-views-filter').click();
    cy.get('#select-all-technology-filter').click();
    cy.get('#select-all-vendors-filter').click();
    cy.contains('div[role="gridcell"][col-id="viewname"]', TEST_VIEW)
      .should('be.visible')
      .click();
    cy.wait('@getView')
    cy.url().should('include', `/anpdMap?viewName=${TEST_VIEW}`);
    cy.get('.flexlayout__border_button_content').contains('Configure').click();
    cy.get('#region_list').should('contain.text', 'Upstate_New_York');

    cy.get('#market_list').should('contain.text', '71');
  })

});