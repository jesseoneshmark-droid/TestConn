describe('Missing Cell sites Go to Stats screen', () => {
    before(() => {
      cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
    })
    beforeEach(() => {
      cy.wait(3000)
      cy.visit('/Home')
    })
    it('right click and goto Homescreen',() =>{
         cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('.flexlayout__tab_toolbar .flexlayout__tab_toolbar_button[title="Maximize"]').eq(0).click()
cy.get('span[title*="View Zero Traffic Cells Report"]').eq(0).click({force:true});
cy.get('div[row-index="0"]').eq(1).rightclick();
cy.get('.ag-menu-option-active > .ag-menu-option-text').contains('Go to this Carrier in').click();
cy.contains('Statistics Screen').click();
cy.contains('Last 30 days').should('be.visible');
    })
    
  })
