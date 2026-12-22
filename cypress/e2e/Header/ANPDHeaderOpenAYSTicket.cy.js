
describe('ANPD Header - Open AYS Ticket', () => {
  before(() => {
    cy.login2()
    cy.visit('/anpdHome')
    cy.url().should('include', '/anpdHome')
  })

  it('should open AYS ticket and show modal', () => {
    cy.get('#open-ays-ticket').click()
    cy.url().should('include', '/anpdAYSQED')
    cy.get('[role="dialog"], .modal, #modal').should('be.visible')
    cy.should('contain', 'AYS Support Ticket')
  })
})
