
describe('MNI/ECDS Header - Open AYS Ticket', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.url().should('include', '/Home')
  })

  it('should open AYS ticket and show modal', () => {
    cy.get('#open-ays-ticket').click()
    cy.url().should('include', '/AYSQED')
    cy.get('[role="dialog"], .modal, #modal').should('be.visible')
    cy.should('contain', 'AYS Support Ticket')
  })
})
