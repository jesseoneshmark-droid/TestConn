describe('Distance Histogram Screen 4G ECDS', () => {
    before(() => {
      cy.login2()
      cy.visit('/DistanceHistogram')
      cy.wait(1000)
      cy.url().should('include', '/DistanceHistogram')
      cy.is4G()
      cy.isECDS()
    })
    it('Kpi Selection Checking in 4G ECDS', () => {
        cy.contains('button', 'Select Categories').click();
        // cy.get('#option-ESF').should('not.be.checked')
        cy.get('button[role="checkbox"]').each(($checkbox) => {
            cy.wrap($checkbox).should('have.attr', 'aria-checked', 'false');
            cy.wrap($checkbox).should('have.attr', 'data-state', 'unchecked');
          });
      })
  })