describe('Home Screen Layout - Dynamic URL Routing', () => {
  const TEST_VIEW = 'testtesttest'

  beforeEach(() => {
    // Alias view-list and view-detail calls
    cy.intercept({ method: 'POST', url: /getuserviews/ }).as('getViewList')
    cy.intercept({ method: 'POST', url: /getuserdetails/ }).as('getView')
  })

   before(() => {
    cy.login2()
    cy.visit('/Home')
    
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })
  
  it('Load UserViews from URL', () => {
    cy.visit(`/Home?viewName=${TEST_VIEW}`);
    // wait for view-list then view-details
    cy.wait('@getViewList')
    cy.url().should('include', `/Home?viewName=${TEST_VIEW}`);
    cy.get('.flexlayout__border_button_content').contains('View').click()


    cy.get('#active-view-name').should('contain.text', TEST_VIEW);
    cy.get('.flexlayout__border_button_content').contains('Configure').click();
    cy.get('#region-select').should('contain.text', 'Carolina_Tennessee');
    cy.get('#chart-markets').should('contain.text', '154');
  });

  it('Load UserViews that doesnt exist from URL', () => {
    cy.visit(`/Home?viewName=ThisViewDoesNotExist`);
    cy.wait('@getViewList')
    // app should not keep the non-existent view param
    cy.url().should('not.include', 'viewName=ThisViewDoesNotExist')
    cy.contains("The view 'ThisViewDoesNotExist' doesn't exist.").should('be.visible')
  });

  it('Selecting UserView should update URL', () => {
    cy.visit('/Home');
    cy.wait('@getViewList')
    cy.url().should('include', '/Home');
    cy.get('.flexlayout__border_button_content').contains('View').click()

  
    cy.get('#select-all-views-filter').click();
    cy.get('#select-all-technology-filter').click();
    cy.get('#select-all-vendors-filter').click();
    cy.contains('div[role="gridcell"][col-id="viewname"]', TEST_VIEW)
      .should('be.visible')
      .click();
    cy.wait('@getView')
    cy.url().should('include', `/Home?viewName=${TEST_VIEW}`);
    cy.get('.flexlayout__border_button_content').contains('Configure').click();
    cy.get('#region-select').should('contain.text', 'Carolina_Tennessee');
    cy.get('#chart-markets').should('contain.text', '154');
  })

});