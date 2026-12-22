// Cypress.on('uncaught:exception', (err, runnable) => {
//   return false
// })
// Cypress.on('uncaught:exception', (err) => {
//   if (err.message.includes('Canceled')) {
//     return false
//   }
// })
// describe('RTT', () => {
//   before(() => {
//     cy.clearCookies()
//     cy.login2()
//   })

//   it('should render all tabs correctly', () => {
//     cy.intercept('POST', '/anpdquerywebservices/query_screen_home_anpd_ordered_timezone').as('getData')
//     cy.get('#anpd-switch').click()
//     cy.get('#Query').click()
//     cy.get(':nth-child(2) > .column > .font-nhg-text-roman > .h-\\[30px\\] > .with-tailwind-hlgwow > .my-0').click()
//     cy.contains('Upstate_New_York').click({ force: true })
//     cy.get(':nth-child(5) > .column > .font-nhg-text-roman > .h-\\[30px\\] > .with-tailwind-1wy0on6').click()
//     cy.contains('GNB (5G SA)').click()
//     cy.get(
//       ':nth-child(20) > :nth-child(1) > .font-nhg-text-roman > .h-\\[30px\\] > .with-tailwind-hlgwow > .my-0'
//     ).click()
//     cy.contains('Today').click()
//     cy.contains('Get Data').click({ force: true }).wait('@getData')
//     cy.get(
//       '[title="Use the Filters in this tab to query data from the database and display in the Raw Records grid view. This contains the primary fields most users need to query by"] > .flexlayout__border_button_leading > span > img'
//     ).click({ force: true })
//     cy.get('.ag-row-first > [col-id="Sector_5G"]').rightclick()
//     cy.get(':nth-child(13) > .ag-menu-option-popup-pointer').click()
//     cy.contains('Handoff Matrix').click()
//     cy.contains('HO Report').should('exist')
//   })
//   it('should have a default selected tab on load', () => {
//     cy.contains('HO Report').should('have.class', 'flexlayout__tab_button_content')
//   })
//   it('should switch to the correct tab when clicked', () => {
//     cy.get(
//       '[style="inset: 60px 0px 0px; position: absolute; overflow: hidden;"] > .flexlayout__layout > .flexlayout__tabset > .flexlayout__tabset_header_outer > .flexlayout__tabset_header_inner_top > :nth-child(2)'
//     ).click({ force: true })
//     cy.contains('CarrierKey RollUp').should('have.class', 'flexlayout__tab_button_content')
//   })
// })
