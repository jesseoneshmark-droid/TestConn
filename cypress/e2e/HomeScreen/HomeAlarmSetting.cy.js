const { default: homeScreenPageAction } = require('../../PageObject/PageActions/homeScreenPageAction')

describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })

  it('Verify save button is not enabled if user not entered any name and not picked the color', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('div[class="flexlayout__layout"] h3[data-orientation="vertical"] button')
      .contains('Alarm Profile Configuration')
      .click()
    cy.get("div[class='ui centered grid'] span[class='font-etext-bold text-red-500']").should('be.visible')
    cy.get("div[class='column'] button[class*='px-7']").should('be.disabled')
  })

  it('Alarm setting Config grid shows 4G ECDS data', () => {
    const randomText = Math.random().toString(36).substring(2, 10)
    cy.get('input[placeholder="Enter Profile Name"]').type(randomText)
    cy.get('input[placeholder="Search KPI"]').type('RRC SF LTE%')
    cy.get('tbody tr td:nth-child(1)').should('have.text', 'RRC SF LTE%')
    cy.get('tbody tr td:nth-child(2) div div').click()

    cy.get('#rbgcp-preset-10').click()
    cy.get('tbody tr td:nth-child(1)').click()
    cy.get(
      'body > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > button:nth-child(1)'
    ).click()
    cy.get('#fetch-chart').click()
  })

  it('verifies the cell background color based on RRC SF LTE% column and unique row ID Alarm grid shows 4G ECDS data', () => {
    cy.wait(5000)

    cy.get(
      'body > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > button:nth-child(1)'
    ).click()

    const targetColumnId = 'RRC SF LTE%'
    // Use the unique row-id from the HTML for stability
    const targetRowId = '1033.395.183.2'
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

  it('verifies the cell background color based on Attach Fail% column and unique row ID Alarm grid shows 4G ECDS data', () => {
    cy.wait(5000)

    const targetColumnId = 'RRC Setup LTE#'
    const targetRowId = '1033.395.183.2'
    const expectedColor = 'rgb(192, 192, 192)'

    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)

          //Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })

  it('verifies the cell background color based on Init Cntxt SF% column and unique row ID Alarm grid shows 4G ECDS data', () => {
    cy.wait(5000)

    const targetColumnId = 'Init Cntxt SF%'
    const targetRowId = '1033.395.183.2'
    const expectedColor = 'rgb(175, 51, 242)'

    cy.get(`.ag-row[row-id="${targetRowId}"]`)
      .eq(1)
      .within(() => {
        // Find the cell within that row using the 'col-id'
        cy.get(`[col-id="${targetColumnId}"]`)

          //Verify the background color
          .should('have.css', 'background-color', expectedColor)
      })
  })

  it('verify the Remove Color functionality Alarm grid shows 4G ECDS data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    //cy.get('div[class="flexlayout__layout"] h3[data-orientation="vertical"] button').contains('Alarm Profile Configuration').click()
    const randomText = Math.random().toString(36).substring(2, 10)
    cy.get('input[placeholder="Enter Profile Name"]').clear().type(randomText)
    cy.get('input[placeholder="Search KPI"]').clear().type('RRC Setup LTE#')
    cy.get('tbody tr td:nth-child(1)').should('have.text', 'RRC Setup LTE#')
    cy.get('tbody tr td:nth-child(2) div div').click()

    cy.get('#rbgcp-preset-10').click()
    cy.get('tbody tr td:nth-child(1)').click()
    cy.get('[style="margin-top: 20px; margin-bottom: -13px;"] > .column > :nth-child(1)').click()
    cy.wait(500)
    cy.get('#remove-color-checkbox-5').click()
    cy.get('[style="margin-top: 20px; margin-bottom: -13px;"] > .column > :nth-child(1)').click()
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
  })

  // it('verifies the cell background color based on Cntxt Drop% column and unique row ID Alarm grid shows 4G ECDS data', () => {
  //   cy.wait(5000);

  //   const targetColumnId = 'Cntxt Drop%';
  //   const targetRowId = '1033.395.183.2';
  //   const expectedColor = 'rgba(0,255,255, 1)';

  //   cy.get(`.ag-row[row-id="${targetRowId}"]`).eq(1).within(() => {

  //     // Find the cell within that row using the 'col-id'
  //     cy.get(`[col-id="${targetColumnId}"]`)

  //       //Verify the background color
  //       .should('have.css', 'background-color', expectedColor);
  //   });
  // })

  it('verify the Alarm profiles in Alarm Setting Config Alarm grid shows 4G ECDS data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.wait(500)
    cy.get('.p-0.my-0.with-tailwind-19bb58m').type('pavan{enter}')
    cy.wait(500)
    // cy.get('[style="margin-top: 20px; margin-bottom: -13px;"] > .column > :nth-child(1)').click()

    cy.get('.column > button[disabled]').should('be.disabled')
    cy.get('input[placeholder="Enter Profile Name"]').should('have.attr', 'value', 'pavan')
  })

  it('verify the delete button Alarm Setting Config Alarm grid shows 4G ECDS data', () => {
    cy.get('.p-0.my-0.with-tailwind-19bb58m').type('test2alarms{enter}')
    cy.wait(500)
    cy.get(
      'body > div:nth-child(2) > div:nth-child(2) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(7) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(5) > div:nth-child(1) > button:nth-child(2)'
    ).click()
    cy.get('.primary').click()
    cy.get('.m-0').wait(500).should('be.visible')
  })

  it('verify the Remove Logic functionality Alarm grid shows 4G ECDS data', () => {
    const randomText = Math.random().toString(36).substring(2, 10)
    cy.get('input[placeholder="Enter Profile Name"]').clear().type(randomText)
    cy.get('input[placeholder="Search KPI"]').clear().type('RRC Setup LTE#')
    cy.get('tbody tr td:nth-child(1)').should('have.text', 'RRC Setup LTE#')
    cy.get('tbody tr td:nth-child(2) div div').click()
    cy.get('tbody tr td:nth-child(1)').click()
    cy.wait(500)
    cy.get('tr th button[id="select-all-remove-alarm-logic-checkbox"]').click()
    cy.get('[style="margin-top: 20px; margin-bottom: -13px;"] > .column > :nth-child(1)').click()
    cy.get('.m-0').wait(500).should('be.visible')
  })
})
