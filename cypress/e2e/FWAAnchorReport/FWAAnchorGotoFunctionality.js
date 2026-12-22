import FWAAnchorReport from '../../PageObject/FWAAnchorReport.page.js'
describe('FWAAnchorReport Screen', () => {
  before(() => {
    cy.login2()
    cy.visit('/FWAAnchorReport')
    cy.wait(1000)
    cy.url().should('include', '/FWAAnchorReport')
  })
  it('FWAAnchorReport Main grid right click and goto Query Screen', () => {
    FWAAnchorReport.ClickFilterTab()
    FWAAnchorReport.InputMarket()
    FWAAnchorReport.ClickGetDataButton()
    FWAAnchorReport.DoRightClick()
    FWAAnchorReport.ClickQueryScreen()
    FWAAnchorReport.ClickOnMasterCell()
  })
})
