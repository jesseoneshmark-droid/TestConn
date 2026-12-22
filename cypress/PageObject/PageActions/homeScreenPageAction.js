/* eslint-disable @typescript-eslint/no-var-requires */
import { PageElements } from '../PageElements/PageElements.json'
const pe = require('../PageElements/PageElements.json')

class HomeScreenAction {
  goto(screen) {
    let gotoValues = ''
    cy.contains('Home').click().wait(2000)
    cy.get(pe.HomeScreen.homeSelect).eq(0).click()
    cy.get(pe.HomeScreen.gotoValHome).eq(0).invoke(pe.commons.invokeText).as('gotoValue')
    cy.get('@gotoValue').then((name) => {
      gotoValues = name
    })
    cy.get(pe.commons.atolMax).eq(5).click()
    cy.get(pe.HomeScreen.homeRightclick).eq(1).rightclick({ force: true }).wait(3000)
    cy.contains(pe.commons.goto).should(pe.commons.visible).click().wait(2000)
    cy.contains(screen).click().wait(2000)
    if (screen != 'Query Screen') {
      cy.get(pe.commons.commonInput)
        .invoke(pe.commons.invokeVal)
        .then((val) => {
          expect(val).to.equal(gotoValues)
        })
    } else {
      cy.get(pe.commons.commonInput).eq(0).invoke(pe.commons.invokeVal).as('marketID')
      cy.get(pe.commons.commonInput).eq(1).invoke(pe.commons.invokeVal).as('enb')
      cy.get(pe.commons.commonInput).eq(2).invoke(pe.commons.invokeVal).as('sector')
      cy.get(pe.commons.commonInput).eq(3).invoke(pe.commons.invokeVal).as('carrier')
      cy.then(() => {
        cy.get('@marketID').then((market) => {
          cy.get('@enb').then((enb) => {
            cy.get('@sector').then((sector) => {
              cy.get('@carrier').then((carrier) => {
                const querygotoValues = `${market}.${enb}.${sector}.${carrier}`
                expect(gotoValues).to.equal(querygotoValues)
              })
            })
          })
        })
      })
    }
    cy.go(pe.commons.back).wait(4000)
  }

  createView() {
    // cy.get(pe.HomeScreen.homeScreenbutton).eq(0).wait(3000).click()
    // cy.get(pe.commons.prompt).wait(1000).clear().type('test02{enter}')
    // cy.get(pe.HomeScreen.viewButton).click().wait(1000)
    cy.intercept('POST', '/userprofilewebservices/saveuserdetails').as('saveView')
    cy.get(pe.HomeScreen.homeScreenbutton).contains('View').click()
    cy.get(pe.commons.prompt).clear().type('test02{enter}')
    cy.get(pe.HomeScreen.viewButton).click({ force: true }).wait('@saveView')
  }

  includeExclude(option) {
    let eqVal = 6
    if (option == 'Exclude') {
      eqVal = 7
    }
    cy.get(pe.HomeScreen.incExcButtonMin).eq(1).click().wait(2000)
    cy.contains('false').click().wait(2000)
    cy.get(pe.HomeScreen.incExcButtonMax).click().wait(3000)
    cy.get(pe.HomeScreen.incExcButtonMin).eq(5).click().wait(2000)
    cy.get(pe.commons.checkedRow).eq(0).rightclick().wait(3000)
    cy.contains('Include/Exclude').click().wait(2000)
    cy.get(pe.HomeScreen.incExcOption).eq(eqVal).click().wait(3000)
    cy.get(pe.HomeScreen.incExcButtonMin).click().wait(3000)
    cy.get(pe.HomeScreen.incExcExpected)
      .eq(1)
      .should(pe.commons.emptyCheck)
      .wait(2000)
      .invoke(pe.commons.invokeText)
      .then((expectedtext) => {
        expect(expectedtext.trim()).not.to.be.empty
      })
    cy.get(pe.HomeScreen.incExcButtonMin).eq(5).click().wait(2000)
    cy.contains('true').rightclick().wait(3000)
    cy.contains('Include/Exclude').click().wait(2000)
    cy.get(pe.HomeScreen.incExcOption).eq(8).click().wait(2000)
    cy.get(pe.HomeScreen.incExcButtonMin).click().wait(3000)
    cy.get(pe.HomeScreen.incExcExpected)
      .eq(1)
      .should(pe.commons.emptyCheck)
      .wait(2000)
      .invoke(pe.commons.invokeText)
      .then((expectedtext) => {
        expect(expectedtext.trim()).not.to.be.empty
      })
    cy.get(pe.HomeScreen.incExcExpected)
      .eq(1)
      .should(pe.commons.emptyCheck)
      .wait(2000)
      .invoke(pe.commons.invokeText)
      .then((expectedtext) => {
        expect(expectedtext.trim()).not.to.be.empty
      })
  }
}
export default new HomeScreenAction()
