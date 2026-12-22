// import anpdHome from '../../PageObject/AnpdHome.page.js'
// describe('ANPD Home Screen', () => {
//   before(() => {
//     cy.login2()
//     cy.visit('/anpdHome')
//     cy.wait(1000)
//     cy.url().should('include', '/anpdHome')
//   })
//   beforeEach(() => {
//     cy.wait(3000)
//     cy.visit('/anpdHome')
//   })
//   it('AlarmGrid right click and goto Statistics', () => {
//     anpdHome.ClickConfigureTab()
//     anpdHome.SelectMarket()
//     anpdHome.ClickGetDataButton()
//     anpdHome.DoRightClick()
//     anpdHome.ClickStatisticsScreen()
//     anpdHome.CheckTimeFrame()
//   })
//   // it('AlarmGrid right click Drilldown to Query', () => {
//   //   anpdHome.ClickConfigureTab()
//   //   anpdHome.SelectMarket()
//   //   anpdHome.ClickGetDataButton()
//   //   anpdHome.DoRightClick_DrillDownKPI()
//   //   anpdHome.ClickDrilldownKPIOption()
//   // })
// })
