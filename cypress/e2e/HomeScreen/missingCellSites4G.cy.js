describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  it('verifying the  Market_4G present or there in grid', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('.ag-header-cell').should('contain', 'Market_4G')
  })

  it('Expanding the cell sites', () => {
    cy.get('[row-index="2"] > [col-id="Market_4G"] > .ag-cell-wrapper > .ag-group-contracted > .ag-icon').click({
      force: true
    })
  })

  it('verifying the  missing cell sites info present or not there', () => {
    // cy.get(
    //   '.ag-row-level-1 > #myGridVertical > .verticalHeader > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-header > .ag-header-viewport'
    // ).should('contain', 'Market_4G')
    cy.get('.ag-header-viewport ').should('contain', 'Enb_Vendor')
    cy.get('.ag-header-viewport ').should('contain', 'Market_4G')
    cy.get('.ag-header-viewport ').should('contain', 'Off_Air_Duration')
    cy.get('.ag-header-viewport ').should('contain', 'Last_Record_Timestamp')
  })
})
