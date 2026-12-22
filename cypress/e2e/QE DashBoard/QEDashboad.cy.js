import QEDashBoard from '../../PageObject/QEDashBoard.page.js'
describe('ANPD Query Screen', () => {
  before(() => {
    cy.login2()
    cy.visit('/QualityEnhancementDashboard')
    cy.wait(1000)
    cy.url().should('include', '/QualityEnhancementDashboard')
  })

  it('Creation of Ticket in QE Dash Board', () => {
    QEDashBoard.CreateFeatureTicket()
  })
  it('edit the Feature Ticket', () => {
    QEDashBoard.editFatureTicket()
  })
  it('create support Ticket', () => {
    QEDashBoard.CreateSupportTicket()
    QEDashBoard.editSupportTicket()
  })
  it('FilterBy username ', () => {
    QEDashBoard.filterByuserName()
  })
  it('filterByQuickFilter', () => {
    QEDashBoard.filterByQuickFilter()
  })
  it('Filter BY Status', () => {
    QEDashBoard.filterbyStatus()
    QEDashBoard.filterbyStatus()
  })
})
