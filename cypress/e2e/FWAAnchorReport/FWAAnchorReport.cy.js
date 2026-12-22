import FWAAnchorReport from '../../PageObject/FWAAnchorReport.page.js'

describe('FWAAnchorReport Screen', () => {
  before(() => {
    cy.login2()
    cy.visit('/FWAAnchorReport')
    cy.wait(1000)
    cy.url().should('include', '/FWAAnchorReport')
  })
  it('FWA anchor switch count filtering', () => {
    FWAAnchorReport.ClickFilterTab()
    FWAAnchorReport.InputMarket()
    FWAAnchorReport.SelectSwitchCount()
    FWAAnchorReport.ClickGetDataButton()
  })
  it('FWA anchor distance threshold filtering',() =>{
    FWAAnchorReport.SelectDistanceThreshold()
    FWAAnchorReport.ClickGetDataButton()
  })
})
