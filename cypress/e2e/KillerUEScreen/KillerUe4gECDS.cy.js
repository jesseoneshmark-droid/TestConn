describe('KillerUE Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/KillerUE')
    cy.url().should('include', '/KillerUE')
    cy.is4G()
    cy.isECDS()
  })
  //4G ECDS data for last 3 hours
  it('Get KillerUE 4g ECDS Data for last 3 hours', () => {
    cy.get('.ui.centered.grid').within(() => {
      cy.get('input[placeholder="Enter Value"]').type('*.*.*.*') //Enter carrier key expression
      cy.get('.p-0').eq(0).type('Mkt_4G.eNB.Sector_4G.Carrier_4G{enter}') //click the dropdown of Group Enbs By
      cy.get('.p-0').eq(5).type('Last 3 Hour{enter}') //Click the Timeframe dropdown
      cy.contains('Get Data').click() //get data
      cy.contains('Get Trend Chart').click() //get trend chart
    })
    cy.get('[row-index="5"]>[col-id="Group_By_Key"]').should('have.text', '1024.780.117.2') //finding for Group_by_key value
    cy.get('canvas').should('have.length', 9).and('be.visible') //checking if 9 charts are generated
    cy.contains('Bar Graph').click()
    cy.get('canvas').should('have.length', 10).and('be.visible') //checking if bar graph is generated which is 10th canvas element
  })
  //FWA Data for last 3 hours
  it('Get  FWA KillerUE data for last 3 hours', () => {
    cy.get('[role="checkbox"]').click() // checking FWA data
    cy.contains('Get Data').click() //get data
    cy.get('[row-index="5"]>[col-id="Group_By_Key"]').should('have.text', '1024.780.117.2') //finding for Group_by_key value
  })
  //Goto Home Screen
  it('Goto the carrier in Home Screen', () => {
    cy.get('[row-index="5"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Home Screen').click()
    cy.wait(1000)
    cy.url().should('include', '/Home')
    // cy.get('div[row-id="1024.780.117.2"] div[col-id="CarrierKey"]')
    //   .find('input[data-ref="eInput"].ag-checkbox-input[type="checkbox"]')
    //   .should('be.checked')
    cy.contains('.ag-cell-value', '1024.780.117.2') // Find the cell containing the unique text
      .parents('.ag-row') // Go up to the parent row (ag-row)
      .find('input[type="checkbox"]') // Find the checkbox input within that row
      .check()
  })
  //Goto Query Screen
  it('Goto the carrier in Query Screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="5"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Query Screen').click()
    cy.wait(1000)
    cy.url().should('include', '/Query')
    cy.get('div.column input[value="1024"]').should('exist')
    cy.get('div.column input[value="780"]').should('exist')
    cy.get('div.column input[value="117"]').should('exist')
    cy.get('div.column input[value="2"]').should('exist')
    cy.get('div.ag-status-bar-right').contains('span', '10').should('exist')
  })
  //Goto Map Screen
  it('Goto the carrier in Map screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="5"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.wait(1000)
    cy.contains('Map Screen').click()
    cy.url().should('include', '/Map')
    cy.wait(3000)
    cy.get('[row-id="1024.780.117.2"]').should('have.attr', 'aria-selected', 'true')
    // cy.get('.ag-center-cols-container').eq(5).find('[row-index="3"]').should('have.attr', 'aria-selected', 'true')
  })
})
