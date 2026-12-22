// Import the GenericGraphing page object
import GenericGraphingPage from '../../PageObject/GenericGraphing.page';
describe('Generic Graphing QueryBuilder', () => {
  before(() => {
    cy.login2()
    cy.visit('/GenericGraphing');
    cy.wait(1000)
    cy.url().should('include', '/GenericGraphing')
  })
  it('should build a simple query and submit data', () => {
    cy.intercept('POST', '/ecdsgenericgraphingwebservices/generate_graph').as('generate_graph')
    cy.wait(1000)
    // GenericGraphingPage.elements.queryFiltersTab().click({force: true});
    // GenericGraphingPage.elements.queryBuilderContainer().should('be.visible');
    GenericGraphingPage.addRule();
    GenericGraphingPage.selectField('RecordSource');
    GenericGraphingPage.enterValue('12345');
    GenericGraphingPage.verifyFieldSelected('RecordSource');
    GenericGraphingPage.selectKPIOption('ECDS Record Count');
    GenericGraphingPage.verifyGenerateChartButtonEnabled();
    GenericGraphingPage.clickGetData();
    cy.wait('@generate_graph').then((interception) => {
      expect(interception.request.body).to.exist;
    });
  });
});