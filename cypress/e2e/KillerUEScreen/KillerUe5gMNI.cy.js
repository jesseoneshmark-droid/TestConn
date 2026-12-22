describe('KillerUE Screen 5G MNI', () => {
  before(() => {
    cy.login2()
    cy.visit('/KillerUE')
    cy.url().should('include', '/KillerUE')
    cy.setRegionMNI()
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isMNI()
  })

  it('Get KillerUE 5g MNI Data for last 6 hours', () => {
    cy.get('.ui.centered.grid').within(() => {
      cy.get('input[placeholder="Enter Value"]').type('*.*.*.*.*') //Enter carrier key expression
      cy.get('.p-0').eq(0).type('Mkt_5G.gNB.DU.Sector_5G.*{enter}') //click the dropdown of Group Enbs By
      cy.get('.p-0').eq(5).type('Last 6 Hour{enter}') //Click the Timeframe dropdown
      cy.contains('Get Data').click() //get data
      cy.contains('Get Trend Chart').click() //get trend chart
    })
    cy.get('[row-index="13"]>[col-id="Group_By_Key"]').should('have.text', '70.0002.0066.66.2') //finding for Group_by_key value
    cy.get('canvas').should('have.length', 3).and('be.visible') //checking if 2 charts are generated
    cy.contains('Bar Graph').click()
    cy.get('canvas').should('have.length', 4).and('be.visible') //checking if bar graph is generated which is 3rd canvas element
  })
  it('Get  FWA KillerUE data for last 6 hours', () => {
    cy.get('[role="checkbox"]').click() // checking FWA data
    cy.contains('Get Data').click() //get data
    cy.get('[row-index="13"]>[col-id="Group_By_Key"]').should('have.text', '70.0002.0066.66.2') //finding for Group_by_key value
  })
  //Goto Home Screen
  it('Goto the carrier in Home Screen', () => {
    cy.get('[row-index="13"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Home Screen').click()
    cy.url().should('include', '/Home')
    // cy.get('div[row-id="70.0002.0066.66.2"] div[col-id="CarrierKey"]')
    //   .find('input[data-ref="eInput"].ag-checkbox-input[type="checkbox"]')
    //   .should('be.checked')
    cy.contains('.ag-cell-value', '70.0002.0066.66.2') // Find the cell containing the unique text
      .parents('.ag-row') // Go up to the parent row (ag-row)
      .find('input[type="checkbox"]') // Find the checkbox input within that row
      .check()
  })
  //Goto Query Screen
  it('Goto the carrier in Query Screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="13"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Query Screen').click()
    cy.url().should('include', '/Query')
    cy.get('div.column input[value="70"]').should('exist')
    cy.get('div.column input[value="0002"]').should('exist')
    cy.get('div.column input[value="0066"]').should('exist')
    cy.get('div.column input[value="66"]').should('exist')
    cy.get('div.column input[value="2"]').should('exist')
  })
  //Goto Map Screen
  it('Goto the carrier in Map screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="13"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Map Screen').click()
    cy.url().should('include', '/Map')
    //cy.get('[row-id="70.0002.0066.66.2"]').should('have.attr', 'aria-selected', 'true')
    // cy.get('.ag-center-cols-container').eq(5).find('[row-index="3"]').should('have.attr', 'aria-selected', 'true')
  })
})
