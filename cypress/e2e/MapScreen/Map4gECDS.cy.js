describe('Map Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Map')
    cy.wait(1000)
    cy.url().should('include', '/Map')
    cy.is4G()
    cy.isECDS()
  })

  it('alarm grid shows 4G ECDS  data', () => {
    cy.get(
      '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div.flexlayout__border.flexlayout__border_left > div.flexlayout__border_inner.flexlayout__border_inner_left > div:nth-child(3)'
    ).click()

    cy.get('#market_list').click()
    cy.get(':nth-child(13) > .mb-0').click()
    cy.get('#market_list').click()

    // cy.get(
    //   '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div:nth-child(4) > div > div:nth-child(7) > div > button'
    // ).click()

    cy.contains('Apply').click()

    cy.get('.ag-pinned-left-cols-container > [row-index="3"] > [col-id="eNB"]').should('have.text', '714')
    cy.get(
      '#myGridVertical > .verticalHeader > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    )
      .eq(0)
      .scrollTo('20000px')
    cy.wait(5000)
    cy.get(
      '#myGridVertical > .verticalHeader > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    )
      .eq(0)
      .scrollTo('20000px')
    cy.get('[row-index="1"] > [col-id="X2HO Fail Out#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Out Att#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Fail Out%"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Fail In#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO In Att#"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Fail In%"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Success #"]').should('have.text', '0')
    cy.get('[row-index="1"] > [col-id="X2HO Success %"]').should('have.text', '0')
    // cy.get(
    //   '#myGridVertical > .verticalHeader > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body-horizontal-scroll > .ag-body-horizontal-scroll-viewport'
    // ).scrollTo('left')
  })

  it('Apply textcolors to columns', () => {
    cy.get(
      'div.ag-header-row.ag-header-row-column > [col-id="Sector_4G"] > div.ag-header-cell-comp-wrapper > div.ag-cell-label-container >span.ag-header-icon.ag-header-cell-menu-button'
    )
      .first()
      .click({ force: true })
    cy.get('div.ag-menu-list.ag-focus-managed > div:nth-child(12)').click({ force: true })
    cy.get('div>div> div:nth-child(2)> label.mb-0.block.font-etext-regular.text-sm.text-black').should(
      'have.text',
      'Text Color Picker'
    )
    cy.get('div>div> div:nth-child(2)> input#colorText').invoke('val', '#C21919')
    cy.contains('Text Color Picker')
      .parent()
      .within(() => {
        cy.get('button#apply-button').click({ force: true })
      })
    cy.contains('button', 'X').click({ force: true })
  })
  it('Apply colors to columns', () => {
    cy.get(
      'div.ag-header-row.ag-header-row-column > [col-id="Sector_4G"] > div.ag-header-cell-comp-wrapper > div.ag-cell-label-container >span.ag-header-icon.ag-header-cell-menu-button'
    )
      .first()
      .click({ force: true })
    cy.get('div.ag-menu-list.ag-focus-managed > div:nth-child(12)').click({ force: true })
    cy.get(
      '[style="width: 100%; height: 40%; align-items: center; justify-content: space-between;"] > :nth-child(1) > .mb-0'
    ).should('have.text', 'Column Color Picker')
    cy.get(':nth-child(1) > #colorText').invoke('val', '#00FF00')
    cy.get(':nth-child(1) > #colorText').trigger('change')
    cy.contains('Column Color Picker')
      .parent()
      .within(() => {
        cy.get('button#apply-button').click({ force: true })
      })
    cy.contains('button', 'X').click({ force: true })
    cy.get('.ag-pinned-left-cols-container > [row-index="3"] > [col-id="Sector_4G"]').rightclick({ force: true })
    cy.contains('Apply KPI Values to MAP').click({ force: true })
  })
  it('highlights row in notes and atoll on alarm table row click', () => {
    cy.get('.ag-pinned-left-cols-container > [row-index="3"] > [col-id="eNB"]').click()
    cy.get('.ag-row-selected').should('be.visible')
  })

  it('Map shows 4G ECDS data', () => {
    // cy.get('.leaflet-overlay-pane > .leaflet-zoom-animated').should('exist')
    cy.get('#rtt-map > div.leaflet-control.leaflet-control-zoom.leaflet-bar > a.leaflet-control-zoom-in').click()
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

  it('On change region Zoom level of map should reset to 9', () => {
    cy.get('div#region-select.ui.fluid.selection.dropdown.regionselect').click()
    cy.get('div.visible.menu.transition > div:nth-child(2)').click()
    cy.get('#rtt-map > div.leaflet-control.leaflet-control-zoom.leaflet-bar > a.leaflet-control-zoom-out').should(
      'have.text',
      '9-'
    )
  })
})
describe('map 4g ecds, isolated test cases', () => {
  before(() => {
    cy.login2()
    cy.visit('/Map')
    cy.wait(1000)
    cy.url().should('include', '/Map')
  })
  beforeEach(() => {
    cy.visit('/Map')
    cy.wait(1000)
    cy.is4G()
    cy.isECDS()

    //Fetch data
    cy.get(
      '#app > div:nth-child(2) > div.tab-content > div > div > div > div > div > div.flexlayout__border.flexlayout__border_left > div.flexlayout__border_inner.flexlayout__border_inner_left > div:nth-child(3)'
    ).click()

    cy.get('#market_list').click()
    cy.get(':nth-child(13) > .mb-0').click()
    cy.get('#market_list').click()
    cy.contains('Apply').click()
  })
  it('Addnotes popup should show when add notes is clicked', () => {
    cy.wait(10000)
    cy.get('[row-index="1"] > [col-id="Record Count"]').rightclick()
    cy.wait(200)
    cy.get('div.ag-menu-option').contains('Add Notes').should('be.visible')
    cy.get('div.ag-menu-option').contains('Add Notes').click()
    cy.get('div[class="ui tiny modal transition visible active"]').should('be.visible')
    cy.get('textarea[placeholder="Enter your notes here..."]').type('Test note from cypress')
    cy.get('button[class="ui primary button"]').click()
    cy.contains('Notes saved successfully').should('be.visible')
  })
})
