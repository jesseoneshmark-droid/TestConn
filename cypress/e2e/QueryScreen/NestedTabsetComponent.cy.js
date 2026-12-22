// Cypress.on('uncaught:exception', (err, runnable) => {
//   return false
// })
// Cypress.on('uncaught:exception', (err) => {
//   if (err.message.includes('Canceled')) {
//     return false
//   }
// })
// describe('RTT', () => {
//   it('should render all tabs correctly', () => {
//     cy.clearCookies()
//     cy.intercept('POST', '/ecdsquerywebservices/query_screen_home_ecds_ordered_timezone/v2').as('qBuilder')
//     cy.login2()
//     cy.setRegionECDS()
//     cy.contains('Query').click()
//     cy.reload()
//     cy.get('#Event_Category').click()
//     cy.get('.mr-2 > .flex').click()
//     cy.get('#Event_Category').click()
//     cy.get(':nth-child(1) > .flex > .px-7').click({ force: true })
//     cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Filters').click()
//     cy.get('.ag-pinned-left-cols-container > .ag-row-first > .ag-cell').rightclick()
//     cy.get(':nth-child(13) > .ag-menu-option-popup-pointer > .ag-icon').click()
//     cy.contains('4G to 4G eNB HandOver Matrix').click()
//     cy.contains('4G to 4G Report').should('exist')
//   })

//   it('should have a default selected tab on load', () => {
//     cy.contains('4G to 4G Report').should('have.class', 'flexlayout__tab_button_content')
//   })

//   it('should switch to the correct tab when clicked', () => {
//     cy.get(
//       '[style="inset: 60px 0px 0px; position: absolute; overflow: hidden;"] > .flexlayout__layout > .flexlayout__tabset > .flexlayout__tabset_header_outer > .flexlayout__tabset_header_inner_top > :nth-child(2)'
//     ).click({ force: true })
//     cy.contains('IMSI RollUp').should('have.class', 'flexlayout__tab_button_content')
//     cy.get(
//       '[style="inset: 60px 0px 0px; position: absolute; overflow: hidden;"] > .flexlayout__layout > .flexlayout__tabset > .flexlayout__tabset_header_outer > .flexlayout__tabset_header_inner_top > :nth-child(3)'
//     ).click({ force: true })
//     cy.contains('CarrierKey RollUp').should('have.class', 'flexlayout__tab_button_content')
//   })
// })
