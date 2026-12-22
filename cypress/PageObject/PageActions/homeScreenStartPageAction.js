/* eslint-disable @typescript-eslint/no-var-requires */
const pe = require('../PageElements/PageElements.json')
class homeScreenStartPageAction {
  homeAction(region) {
    cy.get(pe.HomeScreenStart.dropdown).click()
    cy.contains(region).click({ force: true })
    // cy.get(pe.HomeScreenStart.profile).click()
    // cy.contains(pe.HomeScreenStart.defaultRegion)
  }
}
export default new homeScreenStartPageAction()
