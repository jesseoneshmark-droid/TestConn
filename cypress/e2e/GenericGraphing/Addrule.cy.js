describe('GenericGraphingFilters - Query Builder Integration', () => {
  beforeEach(() => {
    cy.visit('/GenericGraphing'); // Adjust path as needed
  });

  function addRule(field, operator, value) {
    cy.get('[data-cy=add-rule]').click();
    cy.get('[data-cy=rule-field]').last().clear().type(field);
    cy.get('[data-cy=rule-operator]').last().select(operator);
    cy.get('[data-cy=rule-value]').last().clear().type(value);
  }

  it('should pad gNB for = operator', () => {
    cy.intercept('POST', '/your-api-endpoint', (req) => {
      expect(req.body.filterCondition.sqlCondition).to.contain("gNB = '0007'");
      req.reply({ responseCode: 200, data: [] });
    }).as('postQuery');

    addRule('gNB', '=', '7');
    cy.get('[data-cy=get-data]').click();
    cy.wait('@postQuery');
  });

  it('should NOT pad gNB for >= operator', () => {
    cy.intercept('POST', '/your-api-endpoint', (req) => {
      expect(req.body.filterCondition.sqlCondition).to.contain("gNB >= 23");
      req.reply({ responseCode: 200, data: [] });
    }).as('postQuery');

    addRule('gNB', '>=', '0023');
    cy.get('[data-cy=get-data]').click();
    cy.wait('@postQuery');
  });

  it('should pad DU for != operator', () => {
    cy.intercept('POST', '/your-api-endpoint', (req) => {
      expect(req.body.filterCondition.sqlCondition).to.contain("DU != '0012'");
      req.reply({ responseCode: 200, data: [] });
    }).as('postQuery');

    addRule('DU', '!=', '12');
    cy.get('[data-cy=get-data]').click();
    cy.wait('@postQuery');
  });

  it('should handle BETWEEN operator without padding', () => {
    cy.intercept('POST', '/your-api-endpoint', (req) => {
      expect(req.body.filterCondition.sqlCondition).to.contain("gNB BETWEEN '10' AND '20'");
      req.reply({ responseCode: 200, data: [] });
    }).as('postQuery');

    addRule('gNB', 'BETWEEN', "10' AND '20"); // You may need to adapt this for your UI
    cy.get('[data-cy=get-data]').click();
    cy.wait('@postQuery');
  });

  it('should quote non-numeric values for gNB', () => {
    cy.intercept('POST', '/your-api-endpoint', (req) => {
      expect(req.body.filterCondition.sqlCondition).to.contain("gNB = 'abc'");
      req.reply({ responseCode: 200, data: [] });
    }).as('postQuery');

    addRule('gNB', '=', 'abc');
    cy.get('[data-cy=get-data]').click();
    cy.wait('@postQuery');
  });

  it('should handle LIKE operator without padding', () => {
    cy.intercept('POST', '/your-api-endpoint', (req) => {
      expect(req.body.filterCondition.sqlCondition).to.contain("gNB LIKE '12%'");
      req.reply({ responseCode: 200, data: [] });
    }).as('postQuery');

    addRule('gNB', 'LIKE', '12%');
    cy.get('[data-cy=get-data]').click();
    cy.wait('@postQuery');
  });
});