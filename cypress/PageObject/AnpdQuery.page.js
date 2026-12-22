class ANPDQueryScreen {
  ClickTab(tabname) {
    cy.contains(tabname).click()
  }
  selectRegion(region) {
    cy.get(':nth-child(2) > .column').click()
    cy.contains(region).click()
  }
  selectPrimaryDataSource(datasource) {
    cy.get(':nth-child(5) > .column').click()
    cy.contains(datasource).click()
  }
  typeGSPItextBox() {
    cy.get(':nth-child(14) > :nth-child(3) > .h-10').type('1234')
    cy.get(':nth-child(2) > .peer').click()
  }
  typeGSPItextBoxForWLI() {
    cy.get(':nth-child(14) > :nth-child(3) > .h-10').type('5678')
    cy.get(':nth-child(1) > .peer').eq(1).click()
  }
  get_carrierKeyTextbox() {
    return cy.get('.sixteen > .flex')
  }
  get_getDataButton() {
    return cy.contains('Get Data').click()
  }
  ClickGetDataButton() {
    this.get_getDataButton()
   // cy.contains('YES').click({ force: true })
  }
  ClickRawRecordGrid() {
    cy.intercept('POST', '/anpdquerywebservices/query_screen_anpd_grid2_data').as('apiResponse')
    cy.get('[row-index="1"] > [col-id="PDU_Session_ID"]').dblclick()
  }
  CheckEventGridData() {
    cy.wait('@apiResponse').then(({ response }) => {
      // Access the response object
      expect(response.statusCode).to.eq(200)
    })
  }
  CheckOnlyFWA() {
    cy.get(
      '[title="Use the Filters in this tab to query data from the database and display in the Raw Records grid view. This contains the primary fields most users need to query by"] > .flexlayout__border_button_leading > span > img'
    )
    cy.get(':nth-child(4) > .peer').click()
  }
  CheckMfgModel() {
    cy.get('.ag-cell[col-id="MfgModel"]').each(($cell) => {
      cy.wrap($cell).should('not.be.empty')
    })
  }
  checkAnalyticsGridData() {
    cy.get('div[role="row"][row-index="14"]')
      .should('have.css', 'background-color', 'rgb(255, 255, 0)')
      .and('contain', 'GPSI')
  }
  clickOnGPSIForFWAtest() {
    cy.get('div[role="row"][row-index="14"]')
      .should('have.css', 'background-color', 'rgb(255, 255, 0)')
      .and('contain', 'GPSI')
      .dblclick()
    cy.get('.flexlayout__border_button.flexlayout__border_button_right').contains('FWA Test').should('exist')
  }
  openFeatestTab() {
    cy.get('.flexlayout__border_button.flexlayout__border_button_right').contains('FWA Test').click()

    cy.get('.indvidualDetails').contains('li', 'MDN:').should('be.visible').and('contain', '3152699539')

    cy.get('.indvidualDetails').contains('li', 'Call ID:').and('contain', 'rtt-application')
    cy.get('.indvidualDetails').contains('li', 'SysName:').and('contain', 'rtt')
    cy.get('.indvidualDetails').contains('li', 'Start Time:').and('contain', '2025-06-08T17:16:30.013992613Z')
    cy.get('.indvidualDetails').contains('li', 'End Time:').and('contain', '2025-06-08T17:17:15.229744700Z')

    cy.get('.FWATableHeader').should('be.visible')
    cy.get('.FWATableHeader th').eq(0).should('have.text', 'Code')
    cy.get('.FWATableHeader th').eq(1).should('have.text', 'TRBCCode')
    cy.get('.FWATableHeader th').eq(2).should('have.text', 'Explanation')
    cy.get('.FWATableHeader th').eq(3).should('have.text', 'Rulename')

    cy.get('.FWATableHeader tbody tr').should('have.length', 3)
    cy.get('.FWATableHeader tbody tr').eq(0).find('td').eq(0).should('have.text', 'TOK')
    cy.get('.FWATableHeader tbody tr')
      .eq(0)
      .find('td')
      .eq(2)
      .should('have.text', 'Speed test returned satisfactory results')

    cy.get('.outerConainer')
      .contains('button', 'Ping Test')
      .should('be.visible')
      .and('have.attr', 'aria-expanded', 'false')
    cy.get('.outerConainer').contains('button', 'Ping Test').click()

    cy.contains('button', 'Ping Test').should('have.attr', 'aria-expanded', 'true')

    cy.get('.outerConainer').contains('Speed Test').should('be.visible').and('have.attr', 'aria-expanded', 'false')

    cy.get('.outerConainer').contains('Speed Test').click()
    cy.get('.outerConainer').contains('Speed Test').should('have.attr', 'aria-expanded', 'true')

    cy.get('.outerConainer')
      .contains('Network Health Check')
      .should('be.visible')
      .and('have.attr', 'aria-expanded', 'false')

    cy.get('.outerConainer').contains('button', 'Network Health Check').click()
    cy.get('.outerConainer').contains('button', 'Network Health Check').should('have.attr', 'aria-expanded', 'true')

    cy.get('button img[alt="Download"]').should('be.visible')
  }
  checkKPIDropDownHandOffMatrix() {
    cy.get('[row-index="3"] > [col-id="MfgModel"]').rightclick()
    cy.contains('Reports').click()
    cy.contains('Handoff Matrix').click()
    cy.get('div.flex.w-56.flex-col.gap-2').should('not.exist')
  }
}
export default new ANPDQueryScreen()
