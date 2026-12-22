describe('Distance Histogram Screen 4G ECDS', () => {
  before(() => {
    cy.login2()
    cy.visit('/DistanceHistogram')
    cy.url().should('include', '/DistanceHistogram')
    cy.isECDS()
  })
  it('Select the X2HO Success, Fail In, Fail Out from Kpis Drop Down', () => {
    cy.get('.sixteen > .flex').type('*.*.*.*')
    cy.get('span > .inline-flex').click()
    cy.get('.justify-around > :nth-child(2) > .flex').click()
    cy.get(':nth-child(29) > .mb-0').click().should('have.text', 'X2HO Fail Out')
    cy.get(':nth-child(30) > .mb-0').click().should('have.text', 'X2HO Fail In')
    cy.get(':nth-child(31) > .mb-0').click().should('have.text', 'X2HO Success')
    cy.get(':nth-child(1) > .px-7').click()
    cy.wait(3000)
    cy.get(
      '.ag-column-last > .ag-header-cell-comp-wrapper > .ag-cell-label-container > .ag-header-cell-label > .ag-header-cell-text'
    ).should('have.text', 'Total Record Count')
  })
})

describe('Distance Histogram Screen test center to sector-carrier functionality', () => {
  before(() => {
    cy.login2()
  })
  beforeEach(() => {
    cy.visit('/DistanceHistogram')
    cy.url().should('include', '/DistanceHistogram')
  })

  it('Center on sector carrier 4G ECDS', () => {
    cy.is4G()
    cy.isECDS()

    cy.intercept('POST', '**/ecdsdistancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_4G: '154',
          eNB: '1',
          Sector_4G: '1',
          Carrier_4G: '1',
          eNB_latitude: '34.019444',
          eNB_longitude: '-81.091599',
          '1.00 (miles)': 12839,
          '2.00 (miles)': 163,
          '3.00 (miles)': 6,
          '4.00 (miles)': 21,
          '5.00 (miles)': 0,
          TotalCount: 13029,
          cell_name: 'GRACERN ROAD',
          Chart: '',
          'CDF 90% (miles)': '1.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'not.have.class',
      'ag-menu-option-disabled'
    )
  })

  it('Center on sector carrier 5G ECDS', () => {
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isECDS()

    cy.intercept('POST', '**/ecdsdistancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_5G: '154',
          gNB: '0002',
          DU: '0001',
          Sector_5G: '2',
          Carrier_5G: '1',
          gNB_latitude: '34.0670629999976',
          gNB_longitude: '-80.929584',
          '1.00 (miles)': 2,
          '2.00 (miles)': 0,
          '3.00 (miles)': 0,
          TotalCount: 2,
          cell_name: 'SMC_ARCADIA_5G_001',
          Chart: '',
          'CDF 90% (miles)': '1.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'not.have.class',
      'ag-menu-option-disabled'
    )
  })

  it('Center on sector carrier 4G MNI', () => {
    cy.setRegionMNI()
    cy.wait(1000)
    cy.is4G()
    cy.isMNI()

    cy.intercept('POST', '**/distancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_4G: '71',
          eNB: '1',
          Sector_4G: '1',
          Carrier_4G: '1',
          eNB_latitude: '0',
          eNB_longitude: '0',
          '1.00 (miles)': 8800,
          '2.00 (miles)': 18,
          '3.00 (miles)': 0,
          TotalCount: 8818,
          cell_name: 'EMPIRE PLAZA DAS',
          Chart: '',
          'CDF 90% (miles)': '1.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'not.have.class',
      'ag-menu-option-disabled'
    )
  })

  it('Center on sector carrier 5G MNI', () => {
    cy.setRegionMNI()
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isMNI()

    cy.intercept('POST', '**/distancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_5G: '70',
          gNB: '9001',
          DU: '2004',
          Sector_5G: '119',
          Carrier_5G: '7',
          gNB_latitude: '0',
          gNB_longitude: '0',
          '1.00 (miles)': 133.0,
          '2.00 (miles)': 226.0,
          '3.00 (miles)': 5.0,
          TotalCount: 364,
          cell_name: 'JUNIPER_BLVD',
          Chart: '',
          'CDF 90% (miles)': '2.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'not.have.class',
      'ag-menu-option-disabled'
    )
  })
})

describe('Distance Histogram Screen Grid Data - Center option disabled', () => {
  before(() => {
    cy.login2()
  })
  beforeEach(() => {
    cy.visit('/DistanceHistogram')
    cy.url().should('include', '/DistanceHistogram')
  })

  it('Option disabled - missing lat/long 4G ECDS', () => {
    cy.is4G()
    cy.isECDS()

    cy.intercept('POST', '**/ecdsdistancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_4G: '154',
          eNB: '1',
          Sector_4G: '1',
          Carrier_4G: '1',
          eNB_latitude: '',
          eNB_longitude: '',
          '1.00 (miles)': 12839,
          '2.00 (miles)': 163,
          '3.00 (miles)': 6,
          TotalCount: 13029,
          cell_name: 'GRACERN ROAD',
          Chart: '',
          'CDF 90% (miles)': '1.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'have.class',
      'ag-menu-option-disabled'
    )
  })

  it('Option disabled - missing lat/long 5G ECDS', () => {
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isECDS()

    cy.intercept('POST', '**/ecdsdistancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_5G: '154',
          gNB: '0002',
          DU: '0001',
          Sector_5G: '2',
          Carrier_5G: '1',
          gNB_latitude: '',
          gNB_longitude: '',
          '1.00 (miles)': 2,
          '2.00 (miles)': 0,
          '3.00 (miles)': 0,
          TotalCount: 2,
          cell_name: 'SMC_ARCADIA_5G_001',
          Chart: '',
          'CDF 90% (miles)': '1.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'have.class',
      'ag-menu-option-disabled'
    )
  })

  it('Option disabled - missing cell_name 4G MNI', () => {
    cy.setRegionMNI()
    cy.wait(1000)
    cy.is4G()
    cy.isMNI()

    cy.intercept('POST', '**/distancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_4G: '71',
          eNB: '1',
          Sector_4G: '1',
          Carrier_4G: '1',
          eNB_latitude: '43.1234',
          eNB_longitude: '-74.5678',
          '1.00 (miles)': 8800,
          '2.00 (miles)': 18,
          '3.00 (miles)': 0,
          TotalCount: 8818,
          Chart: '',
          'CDF 90% (miles)': '1.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'have.class',
      'ag-menu-option-disabled'
    )
  })

  it('Option disabled - missing cell_name 5G MNI', () => {
    cy.setRegionMNI()
    cy.changeNetwork()
    cy.wait(1000)
    cy.is5G()
    cy.isMNI()

    cy.intercept('POST', '**/distancehistogramwebservices/distance_histogram_grid_data', {
      responseCode: 200,
      responseMessage: 'Success',
      resultType: 'Count',
      data: [
        {
          Market_5G: '70',
          gNB: '9001',
          DU: '2004',
          Sector_5G: '119',
          Carrier_5G: '7',
          gNB_latitude: '43.1234',
          gNB_longitude: '-74.5678',
          '1.00 (miles)': 133.0,
          '2.00 (miles)': 226.0,
          '3.00 (miles)': 5.0,
          TotalCount: 364,
          Chart: '',
          'CDF 90% (miles)': '2.00'
        }
      ]
    }).as('gridData')

    cy.get('[data-cy="carrier-key-input"] input').clear().type('*.*.*.*.*')
    cy.get('[data-cy="get-data-btn"]').click()
    cy.wait('@gridData')

    cy.get('[row-index="0"] [col-id="Chart"]').rightclick()
    cy.contains('.ag-menu-option', 'Center to this Sector-Carrier in Map').should(
      'have.class',
      'ag-menu-option-disabled'
    )
  })
})
