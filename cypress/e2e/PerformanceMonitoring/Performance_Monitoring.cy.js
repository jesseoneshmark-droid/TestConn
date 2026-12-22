describe('Performance Monitoring Screen', () => {
  before(() => {
    cy.login2()
    cy.visit('/FeedMonitoring')
    cy.wait(1000)
    cy.url().should('include', '/FeedMonitoring')
  })

  it('should display Feed Monitoring filters when the tab is clicked', () => {
    cy.get('.flexlayout__tab.flexlayout__tab_border.flexlayout__tab_border_left').should('be.visible')
    cy.get('.ui.centered.grid').should('be.visible')
    cy.get('button').contains('Apply').should('be.visible')
  })

  it('should allow selecting a KPI', () => {
    cy.get('#react-select-3-input').click()
    cy.contains('Record Count').click({ force: true })
  })

  it('should display NG1 toggle switch in Feed Monitoring panel', () => {
    cy.get('#ng1FeedSwitch').should('be.visible')
    cy.get('#ng1FeedSwitch').should('have.attr', 'data-state', 'unchecked')
  })

  it('should toggle NG1 switch ON when clicked', () => {
    cy.get('#ng1FeedSwitch').click()
    cy.get('#ng1FeedSwitch').should('have.attr', 'data-state', 'checked')
  })

  it('should toggle NG1 switch OFF when clicked again', () => {
    cy.get('#ng1FeedSwitch').click()
    cy.get('#ng1FeedSwitch').should('have.attr', 'data-state', 'unchecked')
  })

  it('should allow clicking Apply after toggling NG1', () => {
    cy.get('#ng1FeedSwitch').click()
    cy.get('button').contains('Apply').should('not.be.disabled')
    cy.get('button').contains('Apply').click()
  })

  // it('should allow selecting a Primary Data Source', () => {
  //   cy.get('#react-select-5-input').click()
  //   cy.contains('AMF').click({force: true})
  // });

  it('should display Executive Dashboard filters when the tab is clicked', () => {
    cy.get('.flexlayout__border_button_content').contains('Executive Dashboard').click()
    cy.get('.ui.centered.grid').should('be.visible')
    cy.get('button').contains('Get Data').should('be.visible')
    cy.get('#region_list').should('be.visible')
    cy.get('#react-select-5-input').should('be.visible')
    cy.get('#react-select-7-input').should('be.visible')
  })

  it('should allow selecting a Region for Executive Dashboard', () => {
    cy.get('#region_list').click()
    cy.get('button[title="Upstate_New_York"]').click()
    cy.get('#region_list').click()
  })

  // it('should allow selecting a Month for Executive Dashboard', () => {
  //   cy.get('#react-select-5-input').click();
  //   cy.contains('May').click({force: true})
  //   // cy.get('#react-select-7-input').click();
  // });

  it('should allow selecting a Year for Executive Dashboard', () => {
    cy.get('#react-select-7-input').click()
    cy.contains('2025').click({ force: true })
    // cy.get('#react-select-9-input').click();
  })

  it('should display the aggregated national and region wise data calendar', () => {
    cy.get('#execDashboard').should('be.visible')
    cy.get('.exc-cal').should('be.visible')
    cy.get('.dates').should('have.length', 31)
  })
})