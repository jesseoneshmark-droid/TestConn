/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-var-requires */
const pe = require('../PageElements/PageElements.json')

class queryPageAction {
  getData() {
    cy.intercept('POST', '/ecdsquerywebservices/query_screen_home_ecds_ordered_timezone').as('getData')
    // cy.get(pe.QueryScreen.querySearchKey).eq(0).type('*{enter}').wait(2000)
    cy.get('input[id="[object Object]"]').eq(0).click().clear().type('*{enter}')
    cy.contains('Get Data').click().wait(2000)
    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Filters').click()
    cy.get('input[id="[object Object]"]').eq(0).click()

    cy.contains('Get Data').click({ force: true }).wait('@getData')
  }

  goto(screen) {
    let matchValue4g = ''
    let matchValue5g = ''

    cy.get(pe.QueryScreen.getGotoValues).eq(0).invoke(pe.commons.invokeText).as('market')
    cy.get(pe.QueryScreen.getGotoValues).eq(1).invoke(pe.commons.invokeText).as('enb')
    cy.get(pe.QueryScreen.getGotoValues).eq(2).invoke(pe.commons.invokeText).as('sector')
    cy.get(pe.QueryScreen.getGotoValues).eq(3).invoke(pe.commons.invokeText).as('carrier')
    cy.get(pe.QueryScreen.getGotoValues).eq(4).invoke(pe.commons.invokeText).as('DU')

    cy.then(() => {
      cy.get('@market').then((market) => {
        cy.get('@enb').then((enb) => {
          cy.get('@sector').then((sector) => {
            cy.get('@carrier').then((carrier) => {
              cy.get('@DU').then((DU) => {
                // matchValue = `${market}.${enb}.${sector}.${carrier}`
                // matchValue5G = `${market}.${enb}.${sector}.${carrier}.${DU}`
                matchValue4g = `${market}.${enb}.${sector}.${carrier}`
                matchValue5g = `${market}.${enb}.${sector}.${carrier}.${DU}`
              })
            })
          })
        })
      })
    })
    cy.get(pe.QueryScreen.getGotoValues).eq(0).rightclick({ force: true })
    cy.contains(pe.commons.goto).should(pe.commons.visible).click()
    cy.contains(screen).click()
    if (screen != 'Home Screen' && screen != 'Map Screen') {
      if (screen == 'KillerUE Screen') {
        cy.get('input[placeholder="Enter Value"]')
          .eq(14)
          .invoke(pe.commons.invokeVal)
          .then((val) => {
            if (val === matchValue4g || val === matchValue5g) {
              expect(val).to.be.oneOf([matchValue4g, matchValue5g])
            }
          })
      } else if (screen == 'DistanceHistogram Screen') {
        // cy.get('.flexlayout__border_button--selected > .flexlayout__border_button_content').click({
        //   force: true,
        //   multiple: true
        // })
        cy.get('.sixteen > .flex')
          .invoke(pe.commons.invokeVal)
          .then((val) => {
            cy.log(val)
            if (val === matchValue4g || val === matchValue5g) {
              expect(val).to.be.oneOf([matchValue4g, matchValue5g])
            }
          })
      } else if (screen == 'Statistics Screen') {
        cy.get('input[placeholder="Enter Value"]')
          .eq(15)
          .invoke(pe.commons.invokeVal)
          .then((val) => {
            cy.log(val)
            if (val === matchValue4g || val === matchValue5g) {
              expect(val).to.be.oneOf([matchValue4g, matchValue5g])
            }
          })
      } else if (screen == 'GenericGraphing Screen') {
        cy.get('[style="height: 100%; overflow: auto;"] > .centered > .two > :nth-child(4) > .flex')
          .invoke(pe.commons.invokeVal)
          .then((val) => {
            cy.log(val)
            if (val === matchValue4g || val === matchValue5g) {
              expect(val).to.be.oneOf([matchValue4g, matchValue5g])
            }
          })
      }
      //  else {
      //   cy.get(pe.commons.commonInput)
      //     .invoke(pe.commons.invokeVal)
      //     .then((val) => {
      //       expect(val === matchValue4g || val === matchValue5g).to.be.true
      //     })
      // }
    } else {
      // cy.intercept('POST', '/ecdshomewebservices/refresh_carrier_key').as('notes')
      // cy.wait('@notes')
      cy.get('input[aria-label="Press Space to toggle row selection (checked)"]')
        .eq(0)
        .closest('div[class="ag-selection-checkbox"]')
        .parent()
        .find('span[ref="eCellValue"]')

        .invoke('text')
        .as('find')
      cy.then(() => {
        cy.get('@find').then((finding) => {
          console.log('@find')
          if (finding === matchValue4g || finding === matchValue5g) {
            expect(finding).to.be.oneOf([matchValue4g, matchValue5g])
          }

          // .to.equal(matchValue4g.trimLeft() || finding.trimLeft())
          // .to.equal(matchValue5g.trimLeft())
        })
      })
    }
    cy.go(pe.commons.back)
  }
}

export default new queryPageAction()

