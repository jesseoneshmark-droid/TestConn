class QEDashBoard {
  ClickTab(tabname) {
    cy.contains(tabname).click()
  }
  CreateFeatureTicket() {
    cy.get('[title="Create a ticket"] > img').click()
    cy.get('.ui.fluid.selection.scrolling.dropdown').click()
    cy.contains('.menu.transition .item', 'Feature Request').click()
    cy.get('.ui.fluid.selection.scrolling.dropdown .divider.text').should('have.text', 'Feature Request')
    cy.get('textarea[name="title"]').type('testing QE DashBoard')
    cy.get('textarea[name="title"]').should('have.value', 'testing QE DashBoard')
    cy.get('div[name="priority"].ui.fluid.selection.dropdown').click()
    cy.contains('div[name="priority"] .menu.transition .item', 'High').click()
    cy.get('div[name="priority"] .divider.text').should('have.text', 'High')
    cy.get('textarea[name="description"]').type('Testing the Functionality of QE DashBoard')
    cy.get('textarea[name="description"]').should('have.value', 'Testing the Functionality of QE DashBoard')
    cy.contains('button', 'Submit').click()
  }
  editFatureTicket() {
    cy.get('i.edit.large.icon').eq(2).click()
    cy.get('div[name="status"].ui.fluid.selection.scrolling.dropdown').click()
    cy.contains('div[name="status"] .menu.transition .item', 'Done').click()
    cy.get('div[name="status"] .divider.text').should('have.text', 'Done')
    cy.contains('button', 'Submit').click()
  }
  CreateSupportTicket() {
    cy.get('[title="Create a ticket"] > img').click()
    cy.get('.ui.fluid.selection.scrolling.dropdown').click()
    cy.contains('.menu.transition .item', 'Support Ticket').click()
    cy.get('.ui.fluid.selection.scrolling.dropdown .divider.text').should('have.text', 'Support Ticket')
    cy.get('textarea[name="title"]').type('testing QE DashBoard 2')
    cy.get('textarea[name="title"]').should('have.value', 'testing QE DashBoard 2')
    cy.get('div[name="priority"].ui.fluid.selection.dropdown').click()
    cy.contains('div[name="priority"] .menu.transition .item', 'High').click()
    cy.get('div[name="priority"] .divider.text').should('have.text', 'High')
    cy.get('textarea[name="description"]').type('Testing the Functionality of QE DashBoard 2')
    cy.get('textarea[name="description"]').should('have.value', 'Testing the Functionality of QE DashBoard 2')
    cy.contains('button', 'Submit').click()
  }
  editSupportTicket() {
    cy.get('i.edit.large.icon').eq(3).click()
    cy.get('div[name="status"].ui.fluid.selection.scrolling.dropdown').click()
    cy.contains('div[name="status"] .menu.transition .item', 'Done').click()
    cy.get('div[name="status"] .divider.text').should('have.text', 'Done')
    cy.contains('button', 'Submit').click()
  }

  filterByuserName() {
    cy.get('.ui.fluid.multiple.search.selection.dropdown').eq(0).click()
    cy.get('.ui.fluid.multiple.search.selection.dropdown input.search').eq(0).type('Normal User')
    cy.contains('.ui.fluid.multiple.search.selection.dropdown .menu .item', 'Normal User').click()
    cy.get('.ui.fluid.multiple.search.selection.dropdown .label').should('contain', 'Normal User')
    cy.get('[data-rbd-draggable-context-id="1"]').should('exist')
    cy.get('.delete').click()
  }
  filterByQuickFilter() {
    cy.get('input[placeholder="Quick Filter..."]').type('testm1')

    cy.get('input[placeholder="Quick Filter..."]').should('have.value', 'testm1')
    cy.get('[data-rbd-draggable-context-id="1"]').should('exist')
    cy.get('input[placeholder="Quick Filter..."]').clear()
  }
  filterbyStatus() {
    cy.get('.ui.fluid.multiple.search.selection.dropdown').eq(1).click()
    cy.get('.ui.fluid.multiple.search.selection.dropdown input.search').eq(1).type('In Progress')
    cy.contains('.ui.fluid.multiple.search.selection.dropdown .menu .item', 'In Progress').click()
    cy.get('.ui.fluid.multiple.search.selection.dropdown .label').should('contain', 'In Progress')
    cy.get('[data-rbd-draggable-context-id="1"]').should('exist')
    cy.get('.delete').click()
  }
  filterByPriority() {
    cy.get('.ui.fluid.multiple.search.selection.dropdown').eq(2).click()
    cy.get('.ui.fluid.multiple.search.selection.dropdown input.search').eq(2).type('High')
    cy.contains('.ui.fluid.multiple.search.selection.dropdown .menu .item', 'High').click()
    cy.get('.ui.fluid.multiple.search.selection.dropdown .label').should('contain', 'High')
    cy.get('[data-rbd-draggable-context-id="1"]').should('exist')
    cy.get('.delete').click()
  }
}
export default new QEDashBoard()
