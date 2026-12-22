class ANPDDistanceHistogram{
    get_carrierKeyTextbox() { return cy.get('.sixteen > .flex') }
    get_getDataButton(){ return cy.get(':nth-child(1) > .px-7')}
    EnterCarrierKey(carrierKey){
        this.get_carrierKeyTextbox().type(carrierKey);
    }
    ClickGetDataButton(){
        this.get_getDataButton().click();
    }
    CheckGridResponse(){
        cy.intercept('POST', '/anpddistancehistogramwebservices/distance_histogram_grid_data').as('apiResponse')
        cy.wait('@apiResponse')
        .then(({ response }) => {
            // Access the response object
            expect(response.statusCode).to.eq(200)
        })
    }
    DoRightClick(){
        cy.get('[row-index="3"] > [col-id="Sector_5G"]').rightclick();
        cy.contains('Go to this Carrier in').click()
    }
    ClickHomeScreen(){
        cy.contains('ANPD Home Screen').click()
        cy.wait(1000)
        cy.url().should('include', '/anpdHome')
    }
    ClickQueryScreen(){
        cy.contains('ANPD Query Screen').click()
        cy.wait(1000)
        cy.url().should('include', '/anpdQuery')
    }
    ClickStatisticsScreen(){
        cy.contains('ANPD Statistics Screen').click()
        cy.wait(1000)
        cy.url().should('include', '/anpdStatistics')
    }
    ClickKillerUeScreen(){
        cy.contains('ANPD KillerUe Screen').click()
        cy.wait(1000)
        cy.url().should('include', '/anpdKillerUe')
    }
    ClickMapScreen(){
        cy.contains('ANPD Map Screen').click()
        cy.wait(1000)
        cy.url().should('include', '/anpdMap')
    }

}
export default new ANPDDistanceHistogram();
