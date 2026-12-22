describe('GenericGraphing Screen 5G ECDS Northern_California_Nevada', () => {
    before(() => {
      cy.login2()
      cy.visit('/GenericGraphing')
      cy.wait(1000)
      cy.url().should('include', '/GenericGraphing')
      cy.wait(1000)
      cy.setRegionNorthernCaliforniaNevada()
      cy.changeNetwork()
      cy.wait(1000)
      cy.is5G()
    })
    //5G ECDS data for last 3 hours
    it('Get GenericGraphing 5G ECDS Northern_California_Nevada MMKpiAddition', () => {
      cy.get('#kpiSelectionOption').click()
      cy.contains('SS5GSGNBAddSucc').click()
      cy.get('#kpiSelectionOption').click()
      cy.get(':nth-child(4) > .flex').type('*.*.*.*.*')
      cy.contains('Generate Chart').click()
      cy.get('canvas').should('exist')
    })
    
  })
