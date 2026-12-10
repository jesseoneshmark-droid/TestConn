import React from 'react'
import { render, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import { Provider } from 'react-redux'
import { createStore } from 'redux'
import { MemoryRouter } from 'react-router-dom'
import UnifiedFilters from '../../components/StatDataScreen/UnifiedFilters'

const mockReducer = (state = {}) => state
const store = createStore(mockReducer)

describe('UnifiedFilters route sync', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.cookie = 'defaultTechnology=4G; path=/'
    document.cookie = 'defaultRegion=NA; path=/'
  })

  it('applies a pending STATSECTORDETAILS carrier value and clears storage', async () => {
    const onFilterChange = jest.fn()
    const baseFilterState = {
      '4G': {
        mktEnbSectorCarrier: '',
        groupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      '5G': {
        mktGnbDUSectorCarrier: '',
        groupGNBsBy: '5GMkt.gNB.DU.5GSector.5GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      common: {
        setSelectedGroupTimeBy: 'hour',
        setSelectedTimeFrame: 'today',
        maxRecords: '5000',
        setTimeInterval: ['', ''],
        setSelectedHours: [],
        setSelectedDays: [],
        fwaData: false
      }
    }

    window.localStorage.setItem('STATSECTORDETAILS', JSON.stringify({ carrier_key: '300.40.12.8' }))

    render(
      <Provider store={store}>
        <MemoryRouter>
          <UnifiedFilters
            filterState={baseFilterState}
            onFilterChange={onFilterChange}
            onSubmit={jest.fn()}
            onClear={jest.fn()}
            currentView={{ viewname: '', technology: '4G', view: {} } as any}
            updateView={jest.fn()}
            isViewLoaded={false}
            selectedDefaultMarkets={[101, 102]}
            region='NA'
          />
        </MemoryRouter>
      </Provider>
    )

    await waitFor(() => {
      expect(onFilterChange).toHaveBeenCalledWith(
        expect.objectContaining({
          '4G': expect.objectContaining({ mktEnbSectorCarrier: '300.40.12.8' })
        })
      )
    })

    expect(window.localStorage.getItem('STATSECTORDETAILS')).toBeNull()
  })

  it('puts a 4 part drilldown on 4G KPIs and a 5 part drilldown on 5G KPIs', async () => {
    const onFilterChange = jest.fn()
    const onSubmit = jest.fn()
    const baseFilterState = {
      '4G': {
        mktEnbSectorCarrier: '',
        groupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      '5G': {
        mktGnbDUSectorCarrier: '',
        groupGNBsBy: '5GMkt.gNB.DU.5GSector.5GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      common: {
        setSelectedGroupTimeBy: 'hour',
        setSelectedTimeFrame: 'today',
        maxRecords: '5000',
        setTimeInterval: ['', ''],
        setSelectedHours: [],
        setSelectedDays: [],
        fwaData: false
      }
    }

    window.localStorage.setItem('STATSECTORDETAILS', JSON.stringify({ carrier_key: '154.102.1.1' }))
    window.localStorage.setItem('KpiBundling', 'RRC SF LTE#')

    const { rerender } = render(
      <Provider store={store}>
        <MemoryRouter>
          <UnifiedFilters
            filterState={baseFilterState}
            onFilterChange={onFilterChange}
            onSubmit={onSubmit}
            onClear={jest.fn()}
            currentView={{ viewname: '', technology: '4G', view: {} } as any}
            updateView={jest.fn()}
            isViewLoaded={false}
            selectedDefaultMarkets={[101, 102]}
            region='NA'
          />
        </MemoryRouter>
      </Provider>
    )

    await waitFor(() => {
      expect(onFilterChange).toHaveBeenCalledWith(
        expect.objectContaining({
          '4G': expect.objectContaining({
            mktEnbSectorCarrier: '154.102.1.1',
            clientSelectedKPIs: ['RRC SF LTE#']
          }),
          common: expect.objectContaining({ setSelectedTimeFrame: '7d', fwaData: false })
        })
      )
    })

    const applied4G = onFilterChange.mock.calls[onFilterChange.mock.calls.length - 1][0]
    rerender(
      <Provider store={store}>
        <MemoryRouter>
          <UnifiedFilters
            filterState={applied4G}
            onFilterChange={onFilterChange}
            onSubmit={onSubmit}
            onClear={jest.fn()}
            currentView={{ viewname: '', technology: '4G', view: {} } as any}
            updateView={jest.fn()}
            isViewLoaded={false}
            selectedDefaultMarkets={[101, 102]}
            region='NA'
          />
        </MemoryRouter>
      </Provider>
    )

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalled()
    })

    onFilterChange.mockClear()
    onSubmit.mockClear()
    window.localStorage.setItem('STATSECTORDETAILS', JSON.stringify({ carrier_key: '154.158.1.2.1' }))
    window.localStorage.setItem('KpiBundling', 'RRC Setup LTE# FWA')

    render(
      <Provider store={store}>
        <MemoryRouter>
          <UnifiedFilters
            filterState={baseFilterState}
            onFilterChange={onFilterChange}
            onSubmit={onSubmit}
            onClear={jest.fn()}
            currentView={{ viewname: '', technology: '5G', view: {} } as any}
            updateView={jest.fn()}
            isViewLoaded={false}
            selectedDefaultMarkets={[101, 102]}
            region='NA'
          />
        </MemoryRouter>
      </Provider>
    )

    await waitFor(() => {
      expect(onFilterChange).toHaveBeenCalledWith(
        expect.objectContaining({
          '4G': expect.objectContaining({
            mktEnbSectorCarrier: '154.158.1.2.1'
          }),
          '5G': expect.objectContaining({
            mktGnbDUSectorCarrier: '154.158.1.2.1',
            clientSelectedKPIs: ['RRC Setup LTE# FWA']
          }),
          common: expect.objectContaining({ fwaData: true, setSelectedTimeFrame: '7d' })
        })
      )
    })
  })

  it('reloads a newly selected saved view after a prior carrier route has already been applied', async () => {
    const onFilterChange = jest.fn()
    const baseFilterState = {
      '4G': {
        mktEnbSectorCarrier: '',
        groupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      '5G': {
        mktGnbDUSectorCarrier: '',
        groupGNBsBy: '5GMkt.gNB.DU.5GSector.5GCarrier',
        clientSelectedKPIs: [],
        selectedChartKPIs: []
      },
      common: {
        setSelectedGroupTimeBy: 'hour',
        setSelectedTimeFrame: 'today',
        maxRecords: '5000',
        setTimeInterval: ['', ''],
        setSelectedHours: [],
        setSelectedDays: [],
        fwaData: false
      }
    }

    const routePayload = { carrier_key: '300.40.12.8', name: 'GoToCarrier' }
    window.localStorage.setItem('STATSECTORDETAILS', JSON.stringify(routePayload))

    const firstView = {
      viewname: 'initial-view',
      technology: '4G',
      view: {
        setMktEnbSectorCarrier: '300.40.12.8',
        setGroupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
        clientSelectedKPIs: ['KPI1'],
        selectedChartKPIs: ['KPI1']
      }
    } as any

    const secondView = {
      viewname: 'saved-view',
      technology: '4G',
      view: {
        setMktEnbSectorCarrier: '300.50.11.20',
        setGroupENBsBy: '4GMkt.eNB.4GSector.4GCarrier',
        clientSelectedKPIs: ['KPI2'],
        selectedChartKPIs: ['KPI2']
      }
    } as any

    const { rerender } = render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[{ pathname: '/Statistics', state: { STATSECTORDETAILS: routePayload } }]}>
          <UnifiedFilters
            filterState={baseFilterState}
            onFilterChange={onFilterChange}
            onSubmit={jest.fn()}
            onClear={jest.fn()}
            currentView={firstView}
            updateView={jest.fn()}
            isViewLoaded={true}
            selectedDefaultMarkets={[101, 102]}
            region='NA'
          />
        </MemoryRouter>
      </Provider>
    )

    // route data is consumed and ignored once a saved view is already active
    await waitFor(() => {
      expect(window.localStorage.getItem('STATSECTORDETAILS')).toBeNull()
    })

    rerender(
      <Provider store={store}>
        <MemoryRouter initialEntries={[{ pathname: '/Statistics', state: { STATSECTORDETAILS: routePayload } }]}>
          <UnifiedFilters
            filterState={baseFilterState}
            onFilterChange={onFilterChange}
            onSubmit={jest.fn()}
            onClear={jest.fn()}
            currentView={secondView}
            updateView={jest.fn()}
            isViewLoaded={true}
            selectedDefaultMarkets={[101, 102]}
            region='NA'
          />
        </MemoryRouter>
      </Provider>
    )

    await waitFor(() => {
      expect(onFilterChange).toHaveBeenLastCalledWith(
        expect.objectContaining({
          '4G': expect.objectContaining({ mktEnbSectorCarrier: '300.50.11.20' })
        })
      )
    })
  })
})
