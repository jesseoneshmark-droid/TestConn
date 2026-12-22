describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Map')
    cy.wait(1000)
    cy.url().should('include', '/Map')
    cy.is4G()
    cy.isECDS()
  })

  it('Notes grid shows 4G ECDS data', () => {
    cy.get(
      '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div.flexlayout__border.flexlayout__border_left > div.flexlayout__border_inner.flexlayout__border_inner_left > div:nth-child(3)'
    ).click()

    cy.get('#market_list').click()
    cy.get('#option-1030').click()
    cy.get('#market_list').click()
    cy.contains('Apply').click()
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
