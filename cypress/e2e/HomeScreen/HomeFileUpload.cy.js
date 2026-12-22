describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  it('Notes grid shows 4G ECDS data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1030').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
  })
  it('click carrier keys button', () => {
    cy.contains('button', 'Carrier Keys').click()
    cy.get('input[type="file"]').should('exist')

    cy.get('input[type="file"]').selectFile('cypress/downloads/export.csv')

    cy.contains('button', 'Upload File').should('not.be.disabled').click()
    cy.contains('button', 'Apply (10 keys)').should('not.be.disabled').click()
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.49.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.68.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.983.33.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.64.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.60.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.24.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.28.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.66.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.983.31.1')
    cy.get('[col-id="CarrierKey"]').should('contain', '1030.982.47.1')
  })
})
