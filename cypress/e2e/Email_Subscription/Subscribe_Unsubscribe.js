describe('Subscribe and Unsubscribe', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })
  it('Verify able to subscribe from All subscriptions page', () => {
    cy.get("div[class*='items-center'] button[id='radix-1']").click()
    cy.get("div[dir='ltr']  div[role='menuitem']").contains('Email Subscriptions').click()
    cy.wait(500)
    cy.get("div[class='flex h-full flex-col'] div[class*='mb-6'] button").contains('All Subscriptions').click()
    cy.get('.rounded-lg.border.border-gray-200.bg-white.p-6.shadow-sm').each(($card) => {
      if ($card.find("p:contains('ECDS')").length > 0) {
        cy.wrap($card).find("button:contains('Subscribe')").click()
        return false
      }
    })
    cy.get("div[class='m-0 font-semibold [grid-area:_description]']")
      .contains('Successfully subscribed to notifications')
      .should('be.visible')
    cy.contains('Successfully subscribed to notifications').should('not.exist')
  })
  it('Verify able to Unsubscribe from All subscriptions page', () => {
    cy.wait(1000)
    cy.get('.rounded-lg.border.border-gray-200.bg-white.p-6.shadow-sm').each(($card) => {
      if ($card.find("p:contains('ECDS')").length > 0) {
        cy.wrap($card).find("button:contains('Unsubscribe')").click()
        return false
      }
    })
    cy.get("div[class='m-0 font-semibold [grid-area:_description]']")
      .contains('Successfully unsubscribed from notifications')
      .should('be.visible')
    cy.contains('Successfully unsubscribed from notifications').should('not.exist')
  })
  it('Verify able to subscribe from All subscriptions page', () => {
    cy.wait(2000)
    cy.get('.rounded-lg.border.border-gray-200.bg-white.p-6.shadow-sm').each(($card) => {
      if ($card.find("p:contains('MNI')").length > 0) {
        cy.wrap($card).find("button:contains('Subscribe')").click()
        return false
      }
    })
    cy.get("div[class='m-0 font-semibold [grid-area:_description]']")
      .contains('Successfully subscribed to notifications')
      .should('be.visible')
    cy.contains('Successfully subscribed to notifications').should('not.exist')
  })
  it('Verify able to Unsubscribe from All subscriptions page', () => {
    cy.wait(2000)
    cy.get('.rounded-lg.border.border-gray-200.bg-white.p-6.shadow-sm').each(($card) => {
      if ($card.find("p:contains('MNI')").length > 0) {
        cy.wrap($card).find("button:contains('Unsubscribe')").click()
        return false
      }
    })
    cy.get("div[class='m-0 font-semibold [grid-area:_description]']")
      .contains('Successfully unsubscribed from notifications')
      .should('be.visible')
    cy.contains('Successfully unsubscribed from notifications').should('not.exist')
  })
})
