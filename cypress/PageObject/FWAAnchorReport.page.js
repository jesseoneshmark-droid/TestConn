class FWAAnchorReport {
  
  get_getDataButton() {
    return cy.contains('Get Data').click({ force: true })
  }
  ClickGetDataButton() {
    this.get_getDataButton()
  }
  DoRightClick() {
    cy.get('[row-index="1"] > [col-id="IMEI"]').rightclick()
    cy.contains('Go to this Fields in').click()
  }
  ClickQueryScreen() {
    cy.wait(3000)
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list').click();
    cy.url().should('include', '/Query')
  }
  ClickFilterTab() {
    cy.contains('Filters').click()
  }
  SelectSwitchCount() {
    cy.contains('ANCHOR SWITCH COUNT').input({ force: true }).type('{downarrow}{enter}')
  }
  SelectDistanceThreshold() {
    cy.get('Distance Threshold').click()
    cy.get('DISTANCE THRESHOLD(MILES)').type('{downarrow}{enter}')
  }
  InputMarket() {
    cy.get('.centered > :nth-child(5) > :nth-child(4)').type('*')
  }
}
export default new FWAAnchorReport()
