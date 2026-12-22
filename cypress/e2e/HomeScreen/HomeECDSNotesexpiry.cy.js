describe('Home Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.is4G()
    cy.isECDS()
  })


  it('Checking Expiry date should not cross 120 days from now', ()=>{
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="0"] > [col-id="ExpiryDate"]').type('2026-05-15 00:00:00:000{enter}')
    cy.wait(3000)
    cy.get('#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="0"] > [col-id="ExpiryDate"]').invoke('text').then((expiryDateText) => {
      const expiryDate = new Date(expiryDateText.trim());
      const currentDate = new Date();
      const maxExpiryDate = new Date();
      maxExpiryDate.setDate(currentDate.getDate() + 120);
      expect(expiryDate).to.be.within(currentDate, maxExpiryDate);
    })
  })

  it('Checking Expiry date cells with less than 10 days remaining are highlighted in Red', () => {
    const expiryDateCells = '#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > .ag-row [col-id="ExpiryDate"]'

    cy.get(expiryDateCells).eq(0).each(($cell) => {
      const expiryDateText = $cell.text().trim()
      if (!expiryDateText) return

      const expiryDate = new Date(expiryDateText)
      if (isNaN(expiryDate.getTime())) return

      const currentDate = new Date()
      const diffMs = expiryDate - currentDate
      const diffDays = diffMs / (1000 * 60 * 60 * 24)

      if (diffDays < 10) {
        // Cell should have red color styling
        cy.wrap($cell).should(($el) => {
          const color = $el.css('color')
          const backgroundColor = $el.css('background-color')
          // Check either text color is red or background is red
          const isRedText = color === 'rgb(255, 0, 0)' || color === 'red'
          const isRedBackground =
            backgroundColor === 'rgb(255, 0, 0)' ||
            backgroundColor === 'rgb(255, 99, 71)' ||
            backgroundColor.includes('255, 0, 0')
          expect(isRedText || isRedBackground, `ExpiryDate "${expiryDateText}" (${Math.floor(diffDays)} days left) should be red`).to.be.true
        })
      }
    })
  })

  
})


