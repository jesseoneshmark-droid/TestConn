import ANPDDistanceHistogram from "../../PageObject/ANPDDistanceHistogram.page"
describe('ANPD DistanceHistogram Screen', () => {
    before(() => {
      cy.login2()
      cy.visit('/anpdDistanceHistogram')
      cy.wait(1000)
      cy.url().should('include', '/anpdDistanceHistogram')
    })
    beforeEach(() => {
      cy.wait(3000)
      cy.visit('/anpdDistanceHistogram')
    })
    it('right click and goto Homescreen',() =>{
      ANPDDistanceHistogram.EnterCarrierKey('*.*.*.*.*');
      cy.wait(1000)
      ANPDDistanceHistogram.ClickGetDataButton();
      ANPDDistanceHistogram.DoRightClick();
      ANPDDistanceHistogram.ClickHomeScreen();
    })
    it('right click and goto Queryscreen',() =>{
      ANPDDistanceHistogram.EnterCarrierKey('*.*.*.*.*');
      cy.wait(1000)
      ANPDDistanceHistogram.ClickGetDataButton();
      ANPDDistanceHistogram.DoRightClick();
      ANPDDistanceHistogram.ClickQueryScreen();
    })
    it('right click and goto Statistics',() =>{
      ANPDDistanceHistogram.EnterCarrierKey('*.*.*.*.*');
      cy.wait(1000)
      ANPDDistanceHistogram.ClickGetDataButton();
      ANPDDistanceHistogram.DoRightClick();
      ANPDDistanceHistogram.ClickStatisticsScreen();
    })
    it('right click and goto KillerUe',() =>{
      ANPDDistanceHistogram.EnterCarrierKey('*.*.*.*.*');
      cy.wait(1000)
      ANPDDistanceHistogram.ClickGetDataButton();
      ANPDDistanceHistogram.DoRightClick();
      ANPDDistanceHistogram.ClickKillerUeScreen();
    })
    it('right click and goto Map',() =>{
      ANPDDistanceHistogram.EnterCarrierKey('*.*.*.*.*');
      cy.wait(1000)
      ANPDDistanceHistogram.ClickGetDataButton();
      ANPDDistanceHistogram.DoRightClick();
      ANPDDistanceHistogram.ClickMapScreen();
    })
  })