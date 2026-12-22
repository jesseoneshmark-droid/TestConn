class WebLayout {
  get_selectRegion() {
    return cy.get('#RegionECDSMNI')
  }
  get_selectKpis_MNI() {
    return cy.get(':nth-child(2) > span > .inline-flex')
  }
  get_selectKpis_ECDS() {
    return cy.get(':nth-child(3) > span > .inline-flex')
  }
  get_selectTimeframe() {
    return cy.get('.my-0')
  }
  get_Timeframe() {
    return cy.get(':nth-child(5) > .font-nhg-text-roman')
  }
  get_submitButton() {
    return cy.contains('Submit')
  }
  get_clearButton() {
    return cy.get(':nth-child(2) > .px-7')
  }
  get_filters() {
    return cy.get('filters')
  }
  get_views() {
    return cy.contains('View')
  }
  get_filtersTab() {
    return cy.contains('Filters')
  }
  get_loadviewtext() {
    return cy.get('[style="height: 100%; text-align: center; padding: 5px; overflow-y: auto;"] > :nth-child(7)')
  }
  get_loadingText() {
    return cy.get(
      '[style="display: block; left: 29.8542px; top: 51.7083px; width: 1875px; height: 954.292px; position: absolute;"] > div > span'
    )
  }
  select_region() {
    this.get_selectRegion().click()
    cy.get('.overflow-y-scroll.p-6.pt-0 > ul > li:nth-child(1) > .py-1 > label.mb-0').click()
    cy.get('.overflow-y-scroll.p-6.pt-0 > ul > li:nth-child(2) > .py-1 > label.mb-0').click()
  }
  selectKPI_MNI() {
    this.get_selectKpis_MNI().click()
    cy.get('.overflow-y-scroll > :nth-child(2) > .mb-0').click()
  }
  selectKPI_ECDS() {
    this.get_selectKpis_ECDS().click()
    cy.get('.overflow-y-scroll > :nth-child(2) > .mb-0').click()
  }
  clickSubmitButton() {
    this.get_submitButton().click({ force: true })
  }
  clickViewTab() {
    this.get_views().click()
  }
  clickFilterTab() {
    this.get_filtersTab().click()
  }
  clickClearButton() {
    this.get_clearButton().click()
  }
}
export default new WebLayout()
