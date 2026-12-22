class queryGetDataPageAction {
  getData() {
    cy.intercept('POST', '/ecdsquerywebservices/ecds_query_screen_additional_column').as('columns')
    cy.intercept('POST', '/ecdsquerywebservices/query_screen_home_ecds_ordered_timezone').as('getData')
    cy.get('[class="dropdown icon"]').click()
    cy.contains('Carolina_Tennessee').click({ force: true })
    cy.contains('Query').click()
    // cy.get('div[class="flexlayout__border_button_content"]').eq(4).click().wait(2000)
    // cy.get('div[class="_3oD-Gl_HoTSO8ZrvvH6X_S _2iVEpZ4e2g_1xNDUOfl0Cz"]').eq(0).type('*{enter}')
    cy.get('input[id="[object Object]"]').eq(0).type('*{enter}')

    cy.contains('Get Data').click().wait(2000)

    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Filters').click()
    cy.get('input[id="[object Object]"]').eq(0).click()
    cy.contains('Get Data').click({ force: true }).wait('@columns').wait('@getData')
  }

  validateChart() {
    // cy.get('div[class="flexlayout__border_button_content"]').eq(2).click()
    cy.get(
      ':nth-child(2) > .tab-pane > [style="width: 100%; height: 100%; display: flex; flex-direction: column;"] > [style="position: absolute; inset: 74px 15px 0px 0px;"] > .flexlayout__layout > .flexlayout__border > .flexlayout__border_inner > [title="Used to configure Charts pane"] > .flexlayout__border_button_leading > span > img'
    ).click({ force: true })
    cy.get('button[role="checkbox"]').eq(5).click({ force: true })
    cy.get('button[role="checkbox"]').eq(6).click({ force: true })
    cy.get('canvas[class="ag-charts-canvas"]').should('be.visible')
  }

  validateMap() {
    cy.intercept('POST', '/ecdsmapwebservices/geoJson_regionwise_data_V2').as('mapGeoJSON')
    // cy.get('div[class="flexlayout__border_button_content"]').eq(1).click()
    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Map').click()
    cy.get('#Layer\\ Details').click({ force: true })
    cy.get('button[id="map sector markets"]').click()
    cy.get('button[id="option-1024"]').click({ force: true })
    cy.get('button[id="map sector markets"]').click()
    cy.contains('Plot').click({ force: true }).wait('@mapGeoJSON')
    cy.get('.leaflet-container').should('not.be.empty')
    // cy.get('div[class="leaflet-control-zoom leaflet-bar leaflet-control"]').should('be.visible')
  }

  validateMapMNI() {
    cy.intercept('POST', '/mapwebservices/geoJson_regionwise_data_V2').as('map')
    // cy.get('div[class="flexlayout__border_button_content"]').eq(1).click()
    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Map').click()
    cy.get('button[role="checkbox"]').eq(5).click({ force: true })
    cy.get('button[role="checkbox"]').eq(5).click({ force: true })
    cy.get('button[id="map sector markets"]').click()
    cy.get('#option-1028').click({ force: true })
    cy.get('button[id="map sector markets"]').click()
    cy.contains('Plot').click({ force: true }).wait('@map')
    cy.get('.leaflet-container').should('not.be.empty')
    // cy.get('.leaflet-overlay-pane > .leaflet-zoom-animated').should('be.visible')
  }

  getDataMNI() {
    cy.intercept('POST', '/querywebservices/query_screen_home_nokia_ordered_timezone').as('data')
    cy.get('[class="dropdown icon"]').click()
    cy.contains('Upstate_New_York_MNI').click({ force: true })
    cy.contains('Query').click()
    // cy.get('div[class="flexlayout__border_button_content"]').eq(4).click().wait(2000)
    // cy.get('div[class="_3oD-Gl_HoTSO8ZrvvH6X_S _2iVEpZ4e2g_1xNDUOfl0Cz"]').eq(0).type('*{enter}')
    cy.get('input[id="[object Object]"]').eq(0).type('*{enter}')
    cy.contains('Get Data').click({ force: true }).wait(2000)
    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Filters').click()
    cy.get('input[id="[object Object]"]').eq(0).click()
    cy.contains('Get Data').click({ force: true }).wait('@data')
  }

  getSinrMNI() {
    cy.get('[class="dropdown icon"]').click()
    cy.contains('Upstate_New_York_MNI').click({ force: true })
    cy.contains('Query').click()
    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Columns').click()
    cy.get('input[placeholder="Search..."]').eq(14).type('SAM__Initial_UL_SINR_VZW{enter}')
    cy.contains('SAM__Initial_UL_SINR_VZW').dblclick()
    cy.get('input[placeholder="Search..."]').eq(14).clear().type('SAM__Final_UL_SINR_VZW{enter}')
    cy.contains('SAM__Final_UL_SINR_VZW').dblclick()
    cy.get('input[placeholder="Search..."]').eq(14).clear().type('AVG_SINR_DB_VZW{enter}')
    cy.contains('AVG_SINR_DB_VZW').dblclick()
    cy.get('svg[class="inline-block h-10 w-10"]').eq(1).click()
    // cy.get('div[class="flexlayout__border_button_content"]').eq(4).click()
    cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Filters').click()
    cy.get('input[id="[object Object]"]').eq(0).type('*{enter}')
    cy.get('input[autocomplete="on"]').eq(14).clear()
    cy.get('input[autocomplete="on"]').eq(14).type('500{enter}')
    cy.contains('Get Data').click().wait(2000)
    cy.contains('SAM__Initial_UL_SINR_VZW').should('exist')
    cy.contains('SAM__Final_UL_SINR_VZW').should('exist')
    cy.contains('AVG_SINR_DB_VZW').should('exist')
    for (let i = 1; i <= 16; i = i + 5) {
      cy.get('div[col-id="SAM__Initial_UL_SINR_VZW"]')
        .eq(i)
        .invoke('text')
        .then((textValue) => {
          cy.log(textValue)
          if (textValue <= 0) {
            cy.get('div[col-id="SAM__Initial_UL_SINR_VZW"]')
              .eq(i)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'red')
              })
          } else if (textValue > 0 && textValue <= 4) {
            cy.get('div[col-id="SAM__Initial_UL_SINR_VZW"]')
              .eq(i)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'amber')
              })
          } else if (textValue > 4 && textValue < 10) {
            cy.get('div[col-id="SAM__Initial_UL_SINR_VZW"]')
              .eq(i)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'yellow')
              })
          } else if (textValue >= 10) {
            cy.get('div[col-id="SAM__Initial_UL_SINR_VZW"]')
              .eq(i)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'green')
              })
          }
        })
    }
    for (let j = 1; j <= 16; j = j + 5) {
      cy.get('div[col-id="SAM__Final_UL_SINR_VZW"]')
        .eq(j)
        .invoke('text')
        .then((textValue) => {
          cy.log(textValue)
          if (textValue <= 0) {
            cy.get('div[col-id="SAM__Final_UL_SINR_VZW"]')
              .eq(j)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'red')
              })
          } else if (textValue > 0 && textValue <= 4) {
            cy.get('div[col-id="SAM__Final_UL_SINR_VZW"]')
              .eq(j)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'amber')
              })
          } else if (textValue > 4 && textValue < 10) {
            cy.get('div[col-id="SAM__Final_UL_SINR_VZW"]')
              .eq(j)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'yellow')
              })
          } else if (textValue >= 10) {
            cy.get('div[col-id="SAM__Final_UL_SINR_VZW"]')
              .eq(j)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'green')
              })
          }
        })
    }
    for (let k = 1; k <= 16; k = k + 5) {
      cy.get('div[col-id="AVG_SINR_DB_VZW"]')
        .eq(k)
        .invoke('text')
        .then((textValue) => {
          cy.log(textValue)
          if (textValue <= 0) {
            cy.get('div[col-id="AVG_SINR_DB_VZW"]')
              .eq(k)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'red')
              })
          } else if (textValue > 0 && textValue <= 4) {
            cy.get('div[col-id="AVG_SINR_DB_VZW"]')
              .eq(k)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'amber')
              })
          } else if (textValue > 4 && textValue < 10) {
            cy.get('div[col-id="AVG_SINR_DB_VZW"]')
              .eq(k)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'yellow')
              })
          } else if (textValue >= 10) {
            cy.get('div[col-id="AVG_SINR_DB_VZW"]')
              .eq(k)
              .invoke('attr', 'class')
              .then((className) => {
                cy.log(className)
                cy.wrap(className).should('contains', 'green')
              })
          }
        })
    }
    // .invoke('attr','class').then((className)=>{
    //     classNam
    // })
  }

  getDataMNIFromFilters(carrierKey = '*') {
    cy.intercept('POST', '/querywebservices/query_screen_home_nokia_ordered_timezone/v2').as('queryData')
    cy.get('body').then(($body) => {
      const input = $body.find('div[id="coloredInput"]')
      if (input.length === 0 && !input.is(':visible')) {
        cy.get('div[class="flexlayout__border flexlayout__border_left"]').contains('Filters').click()
      }
      cy.get('div[id="coloredInput"]').eq(0).type(`${carrierKey}{enter}`)
      cy.contains('Get Data').click({ force: true }).wait('@queryData')
    })
  }
}

module.exports = new queryGetDataPageAction()
