describe('KillerUE Screen 5G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/KillerUE')
    cy.url().should('include', '/KillerUE')
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isECDS()
  })

  it('Get KillerUE 5g ECDS Data for last 6 hours', () => {
    cy.get('.ui.centered.grid').within(() => {
      cy.get('input[placeholder="Enter Value"]').type('*.*.*.*.*') //Enter carrier key expression
      cy.get('.p-0').eq(0).type('Mkt_5G.gNB.DU.Sector_5G.Carrier_5G{enter}') //Enter Group Enbs By option
      cy.get('.p-0').eq(5).type('Last 6 Hour{enter}') //Enter the Timeframe
      cy.contains('Get Data').click() //get data
      cy.contains('Get Trend Chart').click() //get trend chart
    })
    cy.get('[row-index="10"]>[col-id="Group_By_Key"]').should('have.text', '154.7007.0001.2.10') //finding for Group_by_key value
    cy.get('canvas').should('have.length', 2).and('be.visible') //checking if 2 charts are generated
    cy.contains('Bar Graph').click()
    cy.get('canvas').should('have.length', 3).and('be.visible') //checking if bar graph is generated which is 3rd canvas element
  })
  it('Get  FWA KillerUE data for last 6 hours', () => {
    cy.get('[role="checkbox"]').click() // checking FWA data
    cy.contains('Get Data').click() //get data
    cy.get('[row-index="10"]>[col-id="Group_By_Key"]').should('have.text', '154.7007.0001.2.10') //finding for Group_by_key value
  })
  //Goto Home Screen
  it('Goto the carrier in Home Screen', () => {
    cy.get('[row-index="10"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Home Screen').click()
    cy.url().should('include', '/Home')
    cy.is5G()
    cy.isECDS()
    // cy.get('div[row-id="154.7007.0001.2.10"] div[col-id="CarrierKey"]')
    //   .find('input[data-ref="eInput"].ag-checkbox-input[type="checkbox"]')
    //   .should('be.checked')
    cy.contains('.ag-cell-value', '154.7007.0001.2.10') // Find the cell containing the unique text
      .parents('.ag-row') // Go up to the parent row (ag-row)
      .find('input[type="checkbox"]') // Find the checkbox input within that row
      .check()
  })
  //Goto Query Screen
  it('Goto the carrier in Query Screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="10"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Query Screen').click()
    cy.url().should('include', '/Query')
    cy.get('div.column input[value="154"]').should('exist')
    cy.get('div.column input[value="7007"]').should('exist')
    cy.get('div.column input[value="0001"]').should('exist')
    cy.get('div.column input[value="2"]').should('exist')
    cy.get('div.column input[value="10"]').should('exist')
    cy.get('div.ag-status-bar-right').contains('span', '10').should('exist')
  })
  //Goto Map Screen
  it('Goto the carrier in Map screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="10"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Map Screen').click()
    cy.url().should('include', '/Map')
    cy.is5G()
    cy.isECDS()
    //cy.get('[row-id="154.7007.0001.2.10"]').should('have.attr', 'aria-selected', 'true')
    // cy.get('.ag-center-cols-container').eq(5).find('[row-index="5"]').should('have.attr', 'aria-selected', 'true')
  })
})
