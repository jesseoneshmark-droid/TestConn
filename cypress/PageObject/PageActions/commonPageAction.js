/* eslint-disable @typescript-eslint/no-var-requires */
const pe = require('../PageElements/PageElements.json')
class commonPageAction {
  windowStub() {
    cy.window().then((win) => {
      cy.stub(win, 'open')
        .callsFake((url, target) => {
          return win.open.wrappedMethod.call(win, url, '_self')
        })
        .as('open')
    })
  }
  saveView(name = 'TestView') {
    cy.get('body').then(($body) => {
      const input = $body.find('input[id="viewname"]')
      if (input.length === 0 && !input.is(':visible')) {
        cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('View').click()
      }
      cy.get('input[id="viewname"]').eq(0).clear().type(`${name}{enter}`)
      cy.get('button[id="viewsave"]').click({ force: true })
    })
  }
}
export default new commonPageAction()
