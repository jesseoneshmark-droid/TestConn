describe('KilerUE Screen 4G MNI', () => {
  before(() => {
    cy.login2()
    cy.visit('/KillerUE')
    cy.url().should('include', '/KillerUE')
    cy.setRegionMNI()
    cy.wait(1000)
    cy.is4G()
    cy.isMNI()
  })

  it('Get KillerUE 4g MNI Data for last 12 hours', () => {
    cy.get('.ui.centered.grid').within(() => {
      cy.get('input[placeholder="Enter Value"]').type('*.*.*.*') //Enter carrier key expression
      cy.get('.p-0').eq(0).type('Mkt_4G.eNB.Sector_4G.Carrier_4G{enter}') //Enter Group Enbs By option
      cy.get('.p-0').eq(5).type('Last 12 Hour{enter}') //Enter the Timeframe
      cy.contains('Get Data').click() //get data
      cy.contains('Get Trend Chart').click() //get trend chart
    })
    cy.get('[row-index="9"]>[col-id="Group_By_Key"]').should('have.text', '1038.734.200.2') //finding for Group_by_key value
    cy.get('canvas').should('have.length', 7).and('be.visible') //checking if 7 KPI charts are generated
    cy.contains('Bar Graph').click()
    cy.get('canvas').should('have.length', 8).and('be.visible') //checking if bar graph is generated which is 10th canvas element
  })
  it('Get  FWA KillerUE data for last 12 hours', () => {
    cy.get('[role="checkbox"]').click() // checking FWA data
    cy.contains('Get Data').click() //get data
    cy.get('[row-index="9"]>[col-id="Group_By_Key"]').should('have.text', '1038.734.200.2') //finding for Group_by_key value
  })
  //Goto Home Screen
  it('Goto the carrier in Home Screen', () => {
    cy.get('[row-index="9"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Home Screen').click()
    cy.url().should('include', '/Home')
    // cy.get('div[row-id="1038.734.200.2"] div[col-id="CarrierKey"]')
    //   .find('input[data-ref="eInput"].ag-checkbox-input[type="checkbox"]')
    //   .should('be.checked')
    cy.contains('.ag-cell-value', '1038.734.200.2') // Find the cell containing the unique text
      .parents('.ag-row') // Go up to the parent row (ag-row)
      .find('input[type="checkbox"]') // Find the checkbox input within that row
      .check()
  })
  //Goto Query Screen
  it('Goto the carrier in Query Screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="9"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Query Screen').click()
    cy.url().should('include', '/Query')
    cy.get('div.column input[value="1038"]').should('exist')
    cy.get('div.column input[value="734"]').should('exist')
    cy.get('div.column input[value="200"]').should('exist')
    cy.get('div.column input[value="2"]').should('exist')
    cy.get('div.ag-status-bar-right').contains('span', '12').should('exist') //returned records
  })
  //Goto Map Screen
  it('Goto the carrier in Map screen', () => {
    cy.contains('Killer Ue').click()
    cy.get('[row-index="9"]>[col-id="Group_By_Key"]').rightclick()
    cy.contains('Go to this Carrier in').click()
    cy.contains('Map Screen').click()
    cy.url().should('include', '/Map')
    cy.get('[row-id="1038.734.200.2"]').should('have.attr', 'aria-selected', 'true')
    // cy.get('.ag-center-cols-container').eq(5).find('[row-index="2"]').should('have.attr', 'aria-selected', 'true')
  })
})
