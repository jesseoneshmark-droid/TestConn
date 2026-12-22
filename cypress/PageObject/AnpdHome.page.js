class ANPDHomeScreen {
  get_carrierKeyTextbox() {
    return cy.get('.sixteen > .flex')
  }
  get_getDataButton() {
    return cy.get('.column > .px-7').click({ force: true })
  }
  EnterCarrierKey(carrierKey) {
    this.get_carrierKeyTextbox().type(carrierKey)
  }
  ClickGetDataButton() {
    this.get_getDataButton()
  }
  DoRightClick() {
    cy.get('[row-index="7"] > [col-id="gNB"]').rightclick()
    cy.contains('Go to this Carrier in').click()
  }
  DoRightClick_DrillDownKPI() {
    cy.get(
      '[style="left: 657.854px; top: 0px; width: 620px; height: 413px; position: absolute; font-size: 12px;"] > .flexlayout__tabset_header > .flexlayout__tab_toolbar > .flexlayout__tab_toolbar_button'
    ).click()
    cy.get(
      '#alarmGridConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    )
      .scrollIntoView()
      .wait(1000)
      .then(() => {
        cy.get('.ag-row-first > [col-id="5G SA RRC Att #"]').rightclick({ force: true })
      })
  }
  ClickStatisticsScreen() {
    cy.contains('ANPD Statistics Screen').click()
    cy.wait(1000)
    cy.url().should('include', '/anpdStatistics')
  }
  ClickDrilldownKPIOption() {
    cy.contains('KPI Drilldown to Query').click()
    cy.wait(1000)
    cy.url().should('include', '/anpdQuery')
  }
  ClickConfigureTab() {
    cy.contains('Configure').click({ force: true })
  }
  SelectMarket() {
    cy.get(':nth-child(4) > .inline-flex').click()
    cy.get('#option-70').click()
  }
  CheckTimeFrame() {
    cy.get('.ant-picker input')
      .invoke('val')
      .then((value) => {
        expect(value).to.not.be.empty
      })
  }
}
export default new ANPDHomeScreen()
