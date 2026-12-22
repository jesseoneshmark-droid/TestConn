describe('Refresh Interval Functionality - ANPD Generic Graphing', () => {
  before(() => {
    cy.login2();
    cy.visit('/anpdGenericGraphing');
    cy.wait(1000);
    cy.url().should('include', '/anpdGenericGraphing');
  });

  it('sets KPI, waits for data, and tests Refresh Interval UI', () => {

    cy.get('#kpiSelectionOption').click();
    cy.contains('RecordCount_AMF').click();
    cy.get('#kpiSelectionOption').click();
    cy.contains('Generate Chart').click();

    cy.get('.flexlayout__border_button_content').contains('View').click();


    cy.get('#refresh-interval-select').click();
    cy.contains('5 Min').click();
    cy.get('[role="progressbar"]').should('be.visible');
    cy.get('[role="progressbar"]').should('have.attr', 'aria-label').and('include', 'Refresh in');

    cy.get('#refresh-interval-select').click();
    cy.contains('No Refresh').click();
    cy.get('[role="progressbar"]').should('not.exist');
  });
});
