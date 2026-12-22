describe('Map Screen 5G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Map')
    cy.wait(1000)
    cy.url().should('include', '/Map')
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isECDS()
  })

  it('alarm grid shows 5G ECDS data', () => {
    cy.get(
      '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div.flexlayout__border.flexlayout__border_left > div.flexlayout__border_inner.flexlayout__border_inner_left > div:nth-child(3)'
    ).click()

    cy.get('#market_list').click()
    cy.get('#option-155').click()
    cy.get('#market_list').click()

    // cy.get(
    //   '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div:nth-child(4) > div > div:nth-child(7) > div > button'
    // ).click()

    cy.contains('Apply').click()

    cy.get('.ag-pinned-left-cols-container > [row-index="2"] > [col-id="Market_5G"]').should('have.text', '152')
  })

  it('highlights row in notes and atoll on alarm table row click', () => {
    cy.get('.ag-pinned-left-cols-container > [row-index="2"] > [col-id="Market_5G"]').click()
    cy.get('.ag-row-selected').should('be.visible')
  })

  it('Map shows 5G ECDS data', () => {
    cy.get('#rtt-map > div.leaflet-control.leaflet-control-zoom.leaflet-bar > a.leaflet-control-zoom-in').click()
    // cy.get('.leaflet-zoom-animated').should(($p) => {
    //   expect($p).to.have.length(7)
    // })
    cy.get('.leaflet-zoom-animated').should(($p) => {
      expect($p).to.have.length.of.at.least(1)
    })
  })

  it('Go To Home Screen when option is selected', () => {
    cy.get('.ag-cell-focus').rightclick()
    cy.focused().rightclick() // Right click on el with focus
    cy.contains('Go to this Carrier in').click() // click on first el containing Go to this Carrier in
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list > :nth-child(3) > .ag-menu-option-text').click({ force: true }) // click on first el containing Airwave
    cy.url().should('include', '/Home')
    cy.get('#Map').click()
  })

  it('Go To Query Screen when option is selected', () => {
    cy.url().should('include', '/Map')
    cy.get('.ag-cell-focus').rightclick()
    cy.focused().rightclick() // Right click on el with focus
    cy.contains('Go to this Carrier in').click() // click on first el containing Go to this Carrier in
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list > :nth-child(4) > .ag-menu-option-text').click({ force: true }) // click on first el containing Airwave
    cy.url().should('include', '/Query')
    cy.get('#Map').click()
  })

  it('Go To Stats Screen when option is selected', () => {
    cy.url().should('include', '/Map')
    cy.get('.ag-cell-focus').rightclick()
    cy.focused().rightclick() // Right click on el with focus
    cy.contains('Go to this Carrier in').click() // click on first el containing Go to this Carrier in
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list > :nth-child(5) > .ag-menu-option-text').click({ force: true }) // click on first el containing Airwave
    cy.url().should('include', '/Statistics')
    cy.get('#Map').click()
  })

  it('Go To Killer UE Screen when option is selected', () => {
    cy.url().should('include', '/Map')
    cy.get('.ag-cell-focus').rightclick()
    cy.focused().rightclick() // Right click on el with focus
    cy.contains('Go to this Carrier in').click() // click on first el containing Go to this Carrier in
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list > :nth-child(6) > .ag-menu-option-text').click({ force: true }) // click on first el containing Airwave
    cy.url().should('include', '/KillerUE')
    cy.get('#Map').click()
  })

  it('Go To DH Screen when option is selected', () => {
    cy.url().should('include', '/Map')
    cy.get('.ag-cell-focus').rightclick()
    cy.focused().rightclick() // Right click on el with focus
    cy.contains('Go to this Carrier in').click() // click on first el containing Go to this Carrier in
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list > :nth-child(7) > .ag-menu-option-text').click({ force: true }) // click on first el containing Airwave
    cy.url().should('include', '/DistanceHistogram')
    cy.get('#Map').click()
  })

  it('Go To Generic Graphing Screen when option is selected', () => {
    cy.url().should('include', '/Map')
    cy.get('.ag-cell-focus').rightclick()
    cy.focused().rightclick() // Right click on el with focus
    cy.contains('Go to this Carrier in').click() // click on first el containing Go to this Carrier in
    cy.get(':nth-child(7) > .ag-menu > .ag-menu-list > :nth-child(8) > .ag-menu-option-text').click({ force: true }) // click on first el containing Airwave
    cy.url().should('include', '/GenericGraphing')
    cy.get('#Map').click()
  })
})
