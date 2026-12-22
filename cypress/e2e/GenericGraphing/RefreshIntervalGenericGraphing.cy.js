

describe('Refresh Interval Functionality - Generic Graphing', () => {
  before(() => {
    cy.login2();
    cy.visit('/GenericGraphing');
    cy.wait(1000);
    cy.url().should('include', '/GenericGraphing');
  });

  it('sets filters, waits for data, and tests Refresh Interval UI', () => {
    cy.get('#region-select').click();
    cy.contains('Northern_California_Nevada').click();

    cy.get('#kpiSelectionOption').click()
    cy.get(':nth-child(24) > .flex > .mb-0').click().should('have.text', 'X2HO Fail Out')
    cy.get(':nth-child(25) > .flex > .mb-0').click().should('have.text', 'X2HO Fail In')
    cy.get(':nth-child(26) > .flex > .mb-0').click().should('have.text', 'X2HO Success')
    cy.get('#kpiSelectionOption').click()
    cy.get(':nth-child(1) > .px-7').click()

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
