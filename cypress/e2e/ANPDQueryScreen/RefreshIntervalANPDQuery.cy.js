describe('Refresh Interval Functionality - ANPD Query', () => {
  before(() => {
    cy.login2();
    cy.visit('/anpdQuery');
    cy.wait(1000);
    cy.url().should('include', '/anpdQuery');
  });

  it('Waits for data, and tests Refresh Interval UI', () => {


    cy.contains('Get Data').click();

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
