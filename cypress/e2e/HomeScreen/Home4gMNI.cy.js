describe('Home Screen 4G MNI', () => {
  before(() => {
    cy.login2()
    cy.visit('/Home')
    cy.wait(1000)
    cy.url().should('include', '/Home')
    cy.setRegionMNI()
    cy.wait(1000)
    cy.is4G()
    cy.isMNI()
  })

  it('region grid shows 4G MNI data', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#fetch-chart').click()
    cy.get('.ag-row-first > [col-id="LH Record Count"]').should('have.text', '72791')
  })

  it('alarm grid shows 4G MNI data', () => {
    cy.get('.ag-row-first > [col-id="Record Count"]').should('have.text', '226')
  })

  it('showing PRB data for Alarm grid', () => {
    cy.get('[row-index="1"] > [col-id="Market_4G"]').eq(1).should('have.text', '72').rightclick()
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').should('be.visible')
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').should('exist')
    cy.get('div.ag-menu-option').contains('Show PRB per Carrier').click()
    cy.wait(1000)
  })

  it('highlights row in notes and atoll on alarm table row click', () => {
    cy.get('.ag-row-first').eq(2).click({force: true})
    cy.get('.ag-row-selected').should('be.visible')
  })

  it('Checking Expiry date should not cross 120 days from now', ()=>{
    cy.get('#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="0"] > [col-id="ExpiryDate"]').type('2026-06-15 00:00:00:000{enter}')
    cy.wait(3000)
    cy.get('#userNotesAndAtollGridConfigHome > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > [row-index="0"] > [col-id="ExpiryDate"]').invoke('text').then((expiryDateText) => {
      const expiryDate = new Date(expiryDateText.trim());
      const currentDate = new Date();
      const maxExpiryDate = new Date();
      maxExpiryDate.setDate(currentDate.getDate() + 120);
      expect(expiryDate).to.be.within(currentDate, maxExpiryDate);
    })
  })

  it('Checking Expire button to expire the note', () =>{
    cy.get('Notes Expiring').should('be.visible')
    cy.get('Notes Expiring').click()
    cy.contains('button', 'Expire').should('not.be.disabled').click()
    cy.contains('Notes expired successfully').should('be.visible')
  })

  it('populates killer ue grid on triangle click for 4G MNI', () => {
    cy.get('.KillerUE_Flag').should('exist').click()
    // cy.get('[row-index="0"] > [col-id="eNB"]').should('have.text', '364283')
    cy.get(
      '#killerUETriangleConfig > [style="height: 100%;"] > .ag-root-wrapper > .ag-root-wrapper-body > .ag-root > .ag-body > .ag-body-viewport > .ag-center-cols-viewport > .ag-center-cols-container > .ag-row-even > [col-id="eNB"]'
    ).should('have.text', '283')
  })

  it('populates charts', () => {
    cy.get(':nth-child(3) > .flexlayout__border_button_content').click()
    cy.get('#chart-markets').click()
    // cy.get('#option-1024').click()
    cy.get('#chart-markets').click()
    cy.get('#chart-kpis').click()
    cy.get(':nth-child(2) > .mb-0').click()
    cy.get('#chart-kpis').click()
    cy.get('#trend-kpis').click()
    cy.get(':nth-child(2) > .mb-0').click()
    cy.get('#trend-kpis').click()
    cy.get('#fetch-chart').click()
    cy.get('.recharts-surface').should('have.length', '2')
  })
})
