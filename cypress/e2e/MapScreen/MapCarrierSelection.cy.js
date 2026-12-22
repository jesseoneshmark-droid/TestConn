describe('MapCarrierSelection ', () => {
    before(() => {
        cy.login2()
        cy.visit('/Map')
        cy.wait(1000)
        cy.url().should('include', '/Map')
        cy.is4G()
        cy.isECDS()
      })
    it('alarm grid shows 5G ECDS data', () => {
    cy.get(
        '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div.flexlayout__border.flexlayout__border_left > div.flexlayout__border_inner.flexlayout__border_inner_left > div:nth-child(3)'
    ).click()
    cy.get('#market_list').click()
    cy.get('#option-155').click()
    cy.get('#market_list').click()
    cy.contains('Apply').click()
    })
    it('should display all carriers on the map when "Select All" is clicked', () => {
        cy.get('[style="z-index: 400; position: absolute; margin-top: 120px; width: 30px; height: 30px;"] > img').click();
        cy.contains('Carriers').click();
        cy.get('[style="display: flex; margin-bottom: 10px;"] > :nth-child(1)').click();
        cy.wait(1000)
    });
   
});
