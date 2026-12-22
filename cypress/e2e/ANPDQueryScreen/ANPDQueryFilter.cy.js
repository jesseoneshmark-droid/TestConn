import anpdQuery from '../../PageObject/AnpdQuery.page.js'
describe('ANPD Query Screen', () => {
  before(() => {
    cy.login2()
    cy.visit('/anpdQuery')
    cy.wait(1000)
    cy.url().should('include', '/anpdQuery')
  })

  it('ANPD Query filter Root Only check for WLI SMF', () => {
    anpdQuery.selectRegion('wlimei')
    anpdQuery.selectPrimaryDataSource('SMF (5G SA)')
    anpdQuery.typeGSPItextBoxForWLI()
    anpdQuery.ClickGetDataButton()
    cy.wait(2000)
  })

  it('ANPD Query filter Root Only check for WLI SMF GNB', () => {
    anpdQuery.selectPrimaryDataSource('SMFGNB (5G SA)')
    anpdQuery.ClickGetDataButton()
    cy.wait(2000)
  })

  it('ANPD Query filter for WLI SMF', () => {
    anpdQuery.selectPrimaryDataSource('SMF (5G SA)')
    cy.get(':nth-child(1) > .peer').eq(1).click()
    anpdQuery.ClickGetDataButton()
    cy.contains('Clear Filter').click()
  })

  it('ANPD Query filter secondary cell check', () => {
    anpdQuery.selectPrimaryDataSource('GNB (5G SA)')
    anpdQuery.typeGSPItextBox()
    anpdQuery.ClickGetDataButton()
  })
  it('ANPD Query EventGrid Data check', () => {
    anpdQuery.ClickRawRecordGrid()
    anpdQuery.CheckEventGridData()
  })

  it('ANPD Query Analytics Data check', () => {
    anpdQuery.ClickRawRecordGrid()
    anpdQuery.checkAnalyticsGridData()
    anpdQuery.clickOnGPSIForFWAtest()
    anpdQuery.openFeatestTab()
  })
  it('ANPD Only Failure check', () => {
    anpdQuery.CheckOnlyFWA()
    anpdQuery.get_getDataButton()
    anpdQuery.CheckMfgModel()
    anpdQuery.checkKPIDropDownHandOffMatrix()
  })
})
