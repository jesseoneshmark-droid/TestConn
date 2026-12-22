describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Map')
    cy.wait(1000)
    cy.url().should('include', '/Map')
    cy.is4G()
    cy.isECDS()
  })

  it('Verify save button is not enabled if user not entered any name and not picked the color', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#market_list').click()
    cy.get('#option-1024').click()
    cy.get('#market_list').click()
    cy.get('div[class="flexlayout__layout"] h3[data-orientation="vertical"] button')
      .contains('Alarm Profile Configuration')
      .click()
    cy.get("div[class='ui centered grid'] span[class='font-etext-bold text-red-500']").should('be.visible')
    cy.get("div[class='column'] button[class*='px-7']").should('be.disabled')
  })

  it('Verify able to set the color for the respective row in the 4G KPI Grid', () => {
    const randomText = Math.random().toString(36).substring(2, 10)
    cy.get('input[placeholder="Enter Profile Name"]').type(randomText)
    cy.get('input[placeholder="Search KPI"]').type('RRC SF LTE%')
    cy.get('tbody tr td:nth-child(1)').should('have.text', 'RRC SF LTE%')
    cy.get('tbody tr td:nth-child(2) div div').click()
    cy.get('#rbgcp-preset-10').click()
    cy.get('tbody tr td:nth-child(1)').click()
    cy.get("div[class='column'] button[class*='px-7']").contains('Save').click()
    cy.get('div[class="column"] button').contains('Apply').click()
  })

  it('verifies the cell background color based on Cntxt-Drop% column with unique row ID 4G KPI grid', () => {
    cy.wait(5000)
    // cy.get("div[class='flexlayout__tabset_header_outer flexlayout__tabset_header_outer_top flexlayout__tabset-selected'] button[title='Maximize']").click()
    const targetColumnId = 'Cntxt Drop%'
    // Use the unique row-id from the HTML for stability
    const targetRowId = '1024.714.0.1'
    const expectedColor = 'rgb(0, 255, 0)'
    // 1. Find the specific row using its unique 'row-id'

    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // 2. Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)
          // 3. Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })
  it('verifies the cell background color based on RRC Setup LTE# column and unique row ID Alarm grid shows 4G ECDS data', () => {
    cy.wait(5000)
    const targetColumnId = 'RRC Setup LTE#'
    const targetRowId = '1024.714.0.1'
    const expectedColor = 'rgb(238, 189, 63)'
    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)
          //Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })
  it('verifies the cell background color based on Attach Fail% column and unique row ID Alarm grid shows 4G ECDS data', () => {
    cy.wait(5000)
    const targetColumnId = 'Attach Fail%'
    const targetRowId = '1024.714.0.1'
    const expectedColor = 'rgb(164, 94, 94)'
    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)
          //Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })
  it('verifies the cell background color based on Svc Req Fail% column and unique row ID Alarm grid shows 4G ECDS data', () => {
    cy.wait(5000)
    const targetColumnId = 'Svc Req Fail%'
    const targetRowId = '1024.714.0.1'
    const expectedColor = 'rgb(59, 107, 107)'
    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)
          //Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })
  it('verifies the cell background color based on Init Cntxt SF% column and unique row ID region grid shows 4G ECDS data', () => {
    cy.wait(5000)
    const targetColumnId = 'Init Cntxt SF%'
    const targetRowId = '1024.714.0.1'
    const expectedColor = 'rgb(39, 138, 39)'
    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)
          //Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })

  it('verify the Alarm profiles in Alarm Setting Config in Map Screen shows 4G KPI data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click() // Configure button
    cy.wait(500)
    cy.get('.p-0.my-0.with-tailwind-19bb58m').eq(1).type('pavan{enter}') // Choose Alarm Profiles
    cy.wait(500)
    // cy.get('[style="margin-top: 20px; margin-bottom: -13px;"] > .column > :nth-child(1)').click() //Save button
    cy.get('.column > button[disabled]').should('be.disabled')

    cy.get('input[placeholder="Enter Profile Name"]').should('have.attr', 'value', 'pavan') //Profile name
  })

  it('verify the delete button Alarm Setting Config in Map Screen shows 4G KPI data', () => {
    cy.get('.p-0.my-0.with-tailwind-19bb58m').eq(1).type('test2alarms{enter}') // Choose Alarm Profiles
    cy.wait(500)
    cy.get('div[class="flexlayout__tab flexlayout__tab_border flexlayout__tab_border_left"] button:nth-child(2)')
      .contains('Delete')
      .click() //Delete button
    cy.get('.primary').click() //Delete popup button
    cy.get('.m-0').wait(500).should('be.visible') // TOp Success msg label
  })

  it('verify the Remove Logic functionality Alarm Setting COnfig 4G KPI data', () => {
    const randomText = Math.random().toString(36).substring(2, 10)
    cy.get('input[placeholder="Enter Profile Name"]').clear().type(randomText)
    cy.get('input[placeholder="Search KPI"]').clear().type('RRC Setup LTE#') //Search
    cy.get('tbody tr td:nth-child(1)').should('have.text', 'RRC Setup LTE#')
    cy.get('tbody tr td:nth-child(2) div div').click()
    cy.get('tbody tr td:nth-child(1)').click()
    cy.wait(2000)
    cy.get('#remove-alarm-logic-checkbox-5').click()
    cy.get('[style="margin-top: 20px; margin-bottom: -13px;"] > .column > :nth-child(1)').click()
    cy.get('.m-0').wait(500).should('be.visible')
  })
})
