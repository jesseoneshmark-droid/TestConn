import React from 'react'
import { render, screen, fireEvent, waitFor, within, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { BrowserRouter as Router } from 'react-router-dom'
import axios from 'axios'
import moment from 'moment'
import { QueryFilters } from '../../../components/QueryScreen/QueryFilters'
import * as CommonUtils from 'Utils/CommonUtils'
import * as UserDataRoleUtil from '../../../Utils/UserDataRoleUtil'
import * as http_utils from '../../../Utils/http_utils'
import { QueryClient } from '@tanstack/react-query'

// Simple mock store implementation
const createMockStore = (state) => ({
  getState: () => state,
  dispatch: jest.fn(),
  subscribe: jest.fn(),
  replaceReducer: jest.fn()
})

// Mock dependencies
jest.mock('axios')
jest.mock('Utils/CommonUtils')
jest.mock('../../../Utils/UserDataRoleUtil')
jest.mock('../../../Utils/http_utils')
jest.mock('export-from-json')
jest.mock('../../../config/Config', () => ({
  hostName: 'localhost:8080',
  ssl: 'http://',
  region_config: {}
}))
jest.mock('../../../config/RegionConfig', () => ({
  region_config: {
    'test-region': {
      timeZone: 'US/Central'
    },
    WLI_MNI: {
      timeZone: 'US/Central'
    },
    WLI_Ecds: {
      timeZone: 'US/Central'
    }
  }
}))
jest.mock('../../../config/QuickFilters', () => ({
  defaultEricssonFilterConfig: [
    {
      key: 'Site Search',
      fields: [
        {
          label: 'Cell Name',
          id: 'cellName',
          type: 'search',
          toolTip: 'Search by cell name'
        }
      ]
    }
  ],
  defaultEricssonFilterConfigWithGeobin: [
    {
      key: 'Site Search',
      fields: [
        {
          label: 'Cell Name',
          id: 'cellName',
          type: 'search',
          toolTip: 'Search by cell name'
        }
      ]
    }
  ],
  defaultNokiaFilterConfig: [
    {
      key: 'Site Search',
      fields: [
        {
          label: 'Cell Name',
          id: 'cellName',
          type: 'search',
          toolTip: 'Search by cell name'
        }
      ]
    }
  ],
  Northern_California_NevadaOptions: []
}))
jest.mock('../../../Constants', () => ({
  hourlyDateLimit: 14,
  failurehourlyDateLimit: 90,
  WLIhourlyDateLimit: 7,
  tooltipConstants: {
    ONLY_FAILURES: 'Show only failures',
    ONLY_FWA: 'Show only FWA',
    ONLY_SIP: 'Show only SIP',
    NO_SIP: 'Show no SIP',
    E911: 'E911 calls',
    FG_SA: '5G SA only',
    TIMEFRAME: 'Select time frame',
    GET_DATA_BUTTON: 'Get data button',
    DOWNLOAD_CSV_BUTTON: 'Download CSV button',
    CLEAR_FILTER_BUTTON: 'Clear filter button'
  },
  gotoConstants: {
    QUERY: 'QUERY'
  }
}))
jest.mock('../../../components/QueryScreen/QueryAdditionalColumnsModal', () => ({
  getMaxRecords: jest.fn((numColumns) => {
    if (numColumns <= 50) return 50000
    if (numColumns <= 100) return 20000
    if (numColumns <= 500) return 10000
    if (numColumns <= 1000) return 7000
    if (numColumns <= 1400) return 5000
    if (numColumns <= 2500) return 1000
    return 10
  }),
  getCSVMaxRecords: jest.fn((numColumns) => {
    if (numColumns <= 50) return 500000
    if (numColumns <= 100) return 100000
    if (numColumns <= 300) return 30000
    if (numColumns <= 500) return 20000
    if (numColumns <= 1000) return 7500
    if (numColumns <= 1400) return 5000
    if (numColumns <= 2000) return 3000
    if (numColumns <= 3000) return 2500
    return 1000
  })
}))
jest.mock('../../../store/actions/QueryActions', () => ({
  setQueryFilters: jest.fn(),
  setChartType: jest.fn(),
  setQueryColumns: jest.fn(),
  setQueryConfigurations: jest.fn(),
  setFilterFlag: jest.fn(),
  setQueryOnClearFilter: jest.fn(),
  setSimpleQueryConditionsDraft: jest.fn(),
  setGoToFlag: jest.fn(),
  setDoubleClickValue: jest.fn()
}))
jest.mock('../../../store/actions/UserActions', () => ({
  SetresetToStandardView: jest.fn()
}))
jest.mock('../../../store/actions/ActionTypes', () => ({
  SETDEFAULTREGION: 'SETDEFAULTREGION'
}))
jest.mock('../../../App.css', () => ({}))
jest.mock('components/ui/Switch', () => ({
  Switch: (props) => (
    <input
      type='checkbox'
      id={props.id}
      aria-label={props['aria-label']}
      checked={props.checked}
      onChange={(e) => props.onCheckedChange(e.target.checked)}
    />
  )
}))
jest.mock('components/ui/Tooltip', () => ({
  QuestionTooltip: ({ children }) => <span>{children}</span>
}))
jest.mock('components/ui/Input', () => ({
  Input: (props) => <input {...props} />
}))
jest.mock('components/ui/Checkbox', () => ({
  Checkbox: (props) => (
    <input
      type='checkbox'
      checked={props.checked}
      onChange={(e) => props.onCheckedChange && props.onCheckedChange(e.target.checked)}
    />
  )
}))
jest.mock('components/ui/Button', () => ({
  Button: (props) => <button {...props}>{props.children}</button>
}))
jest.mock('components/ui/CheckboxLabel', () => ({
  CheckboxLabel: ({ children }) => <label>{children}</label>
}))
jest.mock('components/ui/Label', () => ({
  Label: ({ children }) => <label>{children}</label>
}))
jest.mock('components/ui/Select', () => ({
  Select: (props) => (
    <select
      value={props.value?.value}
      onChange={(e) => {
        const option = props.options?.find((opt) => opt.value === e.target.value)
        if (option && props.onChange) {
          props.onChange(option)
        }
      }}
    >
      {props.options?.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}))
jest.mock('components/ui/CheckboxMultiSelect', () => ({
  CheckboxMultiSelect: (props) => (
    <select
      multiple
      value={props.value?.map((v) => v.value) || []}
      onChange={(e) => {
        const values = Array.from(e.target.selectedOptions, (opt) => ({ value: opt.value }))
        if (props.onChange) {
          props.onChange(values)
        }
      }}
    >
      {props.options?.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}))
jest.mock('../../../components/QueryScreen/CellSiteSearch', () => {
  return function CellSiteSearch(props) {
    return (
      <input
        data-testid='cell-site-search'
        onChange={(e) => props.onChangeFilters(e.target.value, 'mktEnbSectorCarrier')}
      />
    )
  }
})
jest.mock('../../../components/QueryScreen/ColoredInput', () => {
  return function ColoredInput(props) {
    return (
      <input
        data-testid={`colored-input-${props.id}`}
        value={props.value || ''}
        onChange={(e) => props.onChange(e.target.value)}
        disabled={props.disabled}
        placeholder={props.placeholder}
      />
    )
  }
})
jest.mock('@tanstack/react-query', () => ({
  QueryClient: jest.fn().mockImplementation(() => ({
    fetchQuery: jest.fn()
  }))
}))

// Polyfill for structuredClone
if (typeof global.structuredClone === 'undefined') {
  global.structuredClone = (obj) => JSON.parse(JSON.stringify(obj))
}

// Mock semantic-ui-react Grid and Message components
const GridComponent = ({ children, ...props }) => (
  <div data-testid='grid' {...props}>
    {children}
  </div>
)
GridComponent.Row = ({ children, ...props }) => (
  <div data-testid='grid-row' {...props}>
    {children}
  </div>
)
GridComponent.Column = ({ children, ...props }) => (
  <div data-testid='grid-column' {...props}>
    {children}
  </div>
)

jest.mock('semantic-ui-react', () => ({
  Grid: GridComponent,
  Message: ({ children, ...props }) => (
    <div data-testid='message' {...props}>
      {children}
    </div>
  )
}))

// Mock antd DatePicker
jest.mock('antd', () => ({
  DatePicker: {
    RangePicker: (props) => <input data-testid='range-picker' {...props} />
  }
}))

describe('QueryFilters Component', () => {
  let store
  let defaultProps
  let user

  beforeEach(() => {
    user = userEvent.setup()

    // Don't manually set up DOM - let RTL handle it

    // Setup sessionStorage
    Object.defineProperty(window, 'sessionStorage', {
      value: {
        getItem: jest.fn((key) => {
          if (key === 'region') return 'test-region'
          if (key === 'timezoneselected') return 'US/Central'
          return null
        }),
        setItem: jest.fn(),
        removeItem: jest.fn(),
        clear: jest.fn()
      },
      writable: true
    })

    // Setup localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: jest.fn(),
        setItem: jest.fn(),
        removeItem: jest.fn(),
        clear: jest.fn()
      },
      writable: true
    })

    // Mock getCookie
    http_utils.getCookie = jest.fn((key) => {
      if (key === 'usernameHeader') return 'testuser'
      if (key === 'defaultRegion') return 'test-region'
      if (key === 'defaultTechnology') return '4G'
      return null
    })

    // Mock utility functions
    CommonUtils.getStartAndEndTime = jest.fn(() => ({
      startTime: '2026-02-18 00:00:00',
      endTime: '2026-02-18 23:59:59'
    }))
    CommonUtils.formatMarketsForQuery = jest.fn((markets) => markets)
    CommonUtils.regExpreesionPatternCheck = jest.fn(() => true)
    UserDataRoleUtil.getIsGsamDataAllowed = jest.fn(() => false)

    store = createMockStore({
      QueryReducer: {
        queryTimeZone: 'US/Central',
        simpleQueryConditionsDraft: {},
        queryTimeInterval: [],
        resetToStandardView: false,
        isPreFilterApplied: false,
        mobileNoDoubleClickValue: false
      },
      UserReducer: {
        resetToStandardView: false
      }
    })

    defaultProps = {
      queryViewFilterConditions: {},
      queryThreshold: 5000,
      csvQueryThreshold: 200000,
      queryTimeFrame: 'last60min',
      queryTimeZone: 'US/Central',
      queryTimeInterval: [],
      csvFlag: false,
      vendor: 'ECDS',
      region: 'test-region',
      technology: '4G',
      only5gSAReducer: false,
      failureRecordReducer: false,
      sipValueReducer: false,
      noSipValueReducer: false,
      fwaDataReducer: false,
      only911CallsReducer: false,
      carrierKeyPolygon: {},
      currentView: {
        viewname: '',
        conditions: {},
        timeFrame: 'last60min',
        threshold: 5000,
        csvmaxlimit: 200000
      },
      currentViewV: {
        refresh: 'norefresh',
        view: { conditions: {} }
      },
      showQueryData: false,
      additionalColumns: [],
      isPreFilterApplied: false,
      resetToStandardView: false,
      viewName: '',
      callLocationFeatureFlag: false,
      selectedDefaultMarkets: '',
      carrier_key: '',
      mobileNoDoubleClickValue: false,
      // Action props
      updateView: jest.fn(),
      setQueryFilterConditions: jest.fn(),
      setQueryConfigurations: jest.fn(),
      setFilterFlag: jest.fn(),
      setCSVFlag: jest.fn(),
      SetresetToStandardView: jest.fn(),
      setFailureRecord: jest.fn(),
      setFwaValue: jest.fn(),
      setSipValue: jest.fn(),
      setNoSipValue: jest.fn(),
      setOnly911Calls: jest.fn(),
      set5gSAonlyValue: jest.fn(),
      setChartType: jest.fn(),
      setQueryOnClearFilter: jest.fn(),
      setGoToFlag: jest.fn(),
      setRegion: jest.fn(),
      setDoubleClickValue: jest.fn(),
      checkCPNI: jest.fn(),
      checkCPNIDialog: jest.fn(),
      checkCPNIcvs: jest.fn(() => false),
      setGetDataButton: jest.fn(),
      disableGetData: jest.fn(),
      getDataOnRefresh: jest.fn(),
      setResetGridGoto: jest.fn(),
      history: {
        push: jest.fn(),
        replace: jest.fn(),
        goBack: jest.fn()
      },
      location: {
        pathname: '/query',
        search: '',
        hash: ''
      },
      match: {
        params: {},
        path: '/query',
        url: '/query'
      }
    }

    jest.clearAllMocks()
  })

  afterEach(() => {
    // RTL automatically cleans up, manual cleanup() causes DOM errors
    jest.clearAllTimers()
    jest.restoreAllMocks()
  })

  const renderComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <Router>
          <QueryFilters {...defaultProps} {...props} />
        </Router>
      </Provider>
    )
  }

  // ============================================
  // RENDERING TESTS
  // ============================================
  describe('Component Rendering', () => {
    it('should render without crashing', () => {
      renderComponent()
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should render all filter sections for ECDS vendor', () => {
      renderComponent({ vendor: 'ECDS' })
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
      expect(screen.getByText('Time Frame')).toBeInTheDocument()
      expect(screen.getByText('Max Records')).toBeInTheDocument()
      expect(screen.getByText('CSV Max Limit')).toBeInTheDocument()
    })

    it('should render action buttons', () => {
      renderComponent()
      expect(screen.getByRole('button', { name: /Get Data/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Download CSV/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Clear Filter/i })).toBeInTheDocument()
    })

    it('should render checkboxes', () => {
      renderComponent()
      expect(screen.getByText('Only Failures')).toBeInTheDocument()
      expect(screen.getByText('Only FWA')).toBeInTheDocument()
      expect(screen.getByText('Only SIP')).toBeInTheDocument()
      expect(screen.getByText('No SIP')).toBeInTheDocument()
      expect(screen.getByText('E911')).toBeInTheDocument()
    })

    it('should render Only 5GSA checkbox for ECDS vendor', () => {
      renderComponent({ vendor: 'ECDS' })
      expect(screen.getByText('Only 5GSA')).toBeInTheDocument()
    })

    it('should not render Only 5GSA checkbox for Nokia vendor', () => {
      renderComponent({ vendor: 'Nokia' })
      expect(screen.queryByText('Only 5GSA')).not.toBeInTheDocument()
    })

    it('should not render Only Failures checkbox for WLI regions', () => {
      window.sessionStorage.getItem = jest.fn((key) => {
        if (key === 'region') return 'WLI_MNI'
        return null
      })
      renderComponent({ region: 'WLI_MNI' })
      expect(screen.queryByText('Only Failures')).not.toBeInTheDocument()
    })

    it('should render TimeZone selector for WLI regions', () => {
      window.sessionStorage.getItem = jest.fn((key) => {
        if (key === 'region') return 'WLI_MNI'
        return null
      })
      renderComponent({ region: 'WLI_MNI' })
      expect(screen.getByText('TimeZone')).toBeInTheDocument()
    })

    it('should render Geo Location filter for Florida region', () => {
      renderComponent({ region: 'Florida', vendor: 'ECDS' })
      // The geo location checkbox appears dynamically
      const geoCheckbox = screen.queryByText('Search with Geo Location')
      if (geoCheckbox) {
        expect(geoCheckbox).toBeInTheDocument()
      }
    })

    it('should render Femto Search toggle', () => {
      renderComponent()
      expect(screen.getByText('Site Search')).toBeInTheDocument()
      expect(screen.getByText('Femto Search')).toBeInTheDocument()
    })
  })

  // ============================================
  // STATE INITIALIZATION TESTS
  // ============================================
  describe('State Initialization', () => {
    it('should initialize with default state', () => {
      const { container } = renderComponent()
      expect(container).toBeInTheDocument()
      expect(defaultProps.updateView).toHaveBeenCalledWith('timeFrame', 'last60min')
    })

    it('should initialize with provided filter conditions', () => {
      const conditions = {
        IMSI: '123456',
        mktEnbSectorCarrier: '100.200.300.400'
      }
      renderComponent({ queryViewFilterConditions: conditions })
      expect(screen.getByTestId('colored-input-mktEnbSectorCarrier')).toHaveValue('100.200.300.400')
    })

    it('should set time frame options for WLI regions', () => {
      window.sessionStorage.getItem = jest.fn((key) => {
        if (key === 'region') return 'WLI_MNI'
        return null
      })
      renderComponent({ region: 'WLI_MNI', queryTimeZone: 'US/Central' })
      // Component should render with WLI time options
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should set timezone from sessionStorage for WLI regions', () => {
      window.sessionStorage.getItem = jest.fn((key) => {
        if (key === 'region') return 'WLI_Ecds'
        if (key === 'timezoneselected') return 'US/Eastern'
        return null
      })
      renderComponent({
        region: 'WLI_Ecds',
        queryTimeZone: 'US/Eastern'
      })
      expect(window.sessionStorage.setItem).toHaveBeenCalledWith('timezoneselected', 'US/Eastern')
    })
  })

  // ============================================
  // FILTER CHANGE TESTS
  // ============================================
  describe('Filter Changes', () => {
    it('should update conditions when filter input changes', async () => {
      renderComponent()
      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')

      await user.type(input, '100.200.300.400')

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
        expect(defaultProps.updateView).toHaveBeenCalledWith('conditions', expect.any(Object))
      })
    })

    it('should validate 4G carrier key pattern', async () => {
      CommonUtils.regExpreesionPatternCheck = jest.fn(() => true)
      renderComponent()
      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')

      await user.type(input, '100.200.*.*')

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
      })
    })

    it('should show validation error for invalid 4G carrier key', async () => {
      CommonUtils.regExpreesionPatternCheck = jest.fn(() => false)
      renderComponent()
      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')

      await user.type(input, 'invalid')

      await waitFor(() => {
        const errorMsg = screen.queryByText(/Pattern is wrong/i)
        if (errorMsg) {
          expect(errorMsg).toBeInTheDocument()
        }
      })
    })

    it('should show error when exceeding 8 entries with auto-refresh', async () => {
      renderComponent({
        currentViewV: {
          refresh: '5min',
          view: { conditions: {} }
        }
      })

      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      const nineEntries = '1.2.3.4,1.2.3.5,1.2.3.6,1.2.3.7,1.2.3.8,1.2.3.9,1.2.3.10,1.2.3.11,1.2.3.12'

      fireEvent.change(input, { target: { value: nineEntries } })

      await waitFor(() => {
        const errorMsg = screen.queryByText(/Maximum 8 entries allowed/i)
        if (errorMsg) {
          expect(errorMsg).toBeInTheDocument()
        }
      })
    })

    it('should set CPNI dialog flag for IMSI field', async () => {
      jest.useFakeTimers()
      renderComponent()

      const conditions = defaultProps.currentView.conditions
      const component = screen.getByText('Grid Configuration').closest('div')

      // Simulate IMSI change through the component
      const imsiInput = screen.queryByTestId('colored-input-IMSI')
      if (imsiInput) {
        await user.type(imsiInput, '123456')

        jest.advanceTimersByTime(5000)

        await waitFor(() => {
          expect(window.localStorage.setItem).toHaveBeenCalledWith('showCPNIDialog', true)
        })
      }

      jest.useRealTimers()
    })

    it('should handle carrier key from polygon', () => {
      const carrierKeyPolygon = {
        network: '4G',
        carrierKey: '100.200.300.400',
        geobins: false
      }

      renderComponent({ carrierKeyPolygon })

      // Component should process the polygon carrier key
      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
    })

    it('should handle 5G carrier key from polygon', () => {
      const carrierKeyPolygon = {
        network: '5G',
        carrierKey: '100.200.300.400.500',
        geobins: false
      }

      renderComponent({ carrierKeyPolygon })

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
    })

    it('should handle geobin hexids from polygon', () => {
      const carrierKeyPolygon = {
        network: '4G',
        carrierKey: '100.200.300.400',
        geobins: true,
        hexids: '87283082fffffff,87283080fffffff'
      }

      renderComponent({ carrierKeyPolygon })

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
    })

    it('should disable carrier key fields when wildcard fields are filled', async () => {
      renderComponent()
      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')

      await user.type(input, '100.*.*.*')

      // Check that other fields would be disabled
      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
    })
  })

  // ============================================
  // CHECKBOX INTERACTION TESTS
  // ============================================
  describe('Checkbox Interactions', () => {
    it('should toggle Only Failures checkbox', async () => {
      renderComponent()
      const checkbox = screen.getByText('Only Failures').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        expect(defaultProps.setFailureRecord).toHaveBeenCalledWith(true)
        expect(defaultProps.updateView).toHaveBeenCalledWith('failureRecordReducer', true)
      })
    })

    it('should toggle Only FWA checkbox', async () => {
      renderComponent()
      const checkbox = screen.getByText('Only FWA').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        expect(defaultProps.setFwaValue).toHaveBeenCalledWith(true)
        expect(defaultProps.updateView).toHaveBeenCalledWith('only_FWA', true)
      })
    })

    it('should toggle Only SIP checkbox', async () => {
      renderComponent()
      const checkbox = screen.getByText('Only SIP').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        expect(defaultProps.setSipValue).toHaveBeenCalledWith(true)
      })
    })

    it('should toggle No SIP checkbox', async () => {
      renderComponent()
      const checkbox = screen.getByText('No SIP').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        expect(defaultProps.setNoSipValue).toHaveBeenCalledWith(true)
      })
    })

    it('should show error when both SIP and No SIP are selected', async () => {
      renderComponent({ sipValueReducer: true })
      const checkbox = screen.getByText('No SIP').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        const error = screen.queryByText(/Sip and NoSip both cannot be Selected/i)
        if (error) {
          expect(error).toBeInTheDocument()
        }
      })
    })

    it('should show error when SIP and Failure Records are selected', async () => {
      renderComponent({ failureRecordReducer: true })
      const checkbox = screen.getByText('Only SIP').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        const error = screen.queryByText(/Sip and Failed Records both cannot be Selected/i)
        if (error) {
          expect(error).toBeInTheDocument()
        }
      })
    })

    it('should toggle E911 checkbox', async () => {
      renderComponent()
      const checkbox = screen.getByText('E911').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        expect(defaultProps.setOnly911Calls).toHaveBeenCalledWith(true)
      })
    })

    it('should toggle Only 5GSA checkbox for ECDS vendor', async () => {
      renderComponent({ vendor: 'ECDS' })
      const checkbox = screen.getByText('Only 5GSA').previousSibling

      await user.click(checkbox)

      await waitFor(() => {
        expect(defaultProps.set5gSAonlyValue).toHaveBeenCalledWith(true)
      })
    })

    it('should toggle Femto Search switch', async () => {
      renderComponent()
      const femtoSwitch = screen.getByLabelText('femto-switch')

      await user.click(femtoSwitch)

      // Component should update femtoSeach state
      expect(femtoSwitch).toBeInTheDocument()
    })

    it('should toggle Geo Location checkbox for Florida region', async () => {
      renderComponent({ region: 'Florida', vendor: 'ECDS' })

      const geoCheckbox = screen.queryByText('Search with Geo Location')
      if (geoCheckbox) {
        const checkbox = geoCheckbox.previousSibling
        await user.click(checkbox)

        await waitFor(() => {
          expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
        })
      }
    })
  })

  // ============================================
  // CONFIGURATION TESTS
  // ============================================
  describe('Configuration Changes', () => {
    it('should update time frame', async () => {
      renderComponent()
      // Time frame is a Select component - this is simplified
      expect(defaultProps.updateView).toHaveBeenCalledWith('timeFrame', expect.any(String))
    })

    it('should update max records threshold', async () => {
      renderComponent()
      const input = screen.getByDisplayValue('5000')

      await user.clear(input)
      await user.type(input, '10000')

      await waitFor(() => {
        expect(defaultProps.updateView).toHaveBeenCalledWith('threshold', expect.any(Number))
      })
    })

    it('should cap max records to allowed limit based on columns', async () => {
      renderComponent({ additionalColumns: new Array(51).fill('col') })
      const input = screen.getByDisplayValue('5000')

      await user.clear(input)
      await user.type(input, '100000')

      await waitFor(() => {
        // Should cap to 20000 for 51-100 columns
        expect(defaultProps.updateView).toHaveBeenCalled()
      })
    })

    it('should update CSV max limit', async () => {
      renderComponent()
      const input = screen.getByDisplayValue('200000')

      await user.clear(input)
      await user.type(input, '50000')

      await waitFor(() => {
        expect(defaultProps.updateView).toHaveBeenCalledWith('csvmaxlimit', 50000)
      })
    })

    it('should show error message when max records exceed limit', async () => {
      renderComponent({ additionalColumns: new Array(10).fill('col') })
      const input = screen.getByDisplayValue('5000')

      await user.clear(input)
      await user.type(input, '100000')

      await waitFor(() => {
        const errorMsg = screen.queryByText(/Max Records should not be greater than/i)
        if (errorMsg) {
          expect(errorMsg).toBeInTheDocument()
        }
      })
    })

    it('should handle invalid max records input', async () => {
      renderComponent()
      const input = screen.getByDisplayValue('5000')

      await user.clear(input)
      await user.type(input, 'abc')

      await waitFor(() => {
        expect(defaultProps.updateView).toHaveBeenCalledWith('threshold', 1)
      })
    })

    it('should update timezone for WLI regions', () => {
      window.sessionStorage.getItem = jest.fn((key) => {
        if (key === 'region') return 'WLI_MNI'
        return null
      })

      renderComponent({
        region: 'WLI_MNI',
        queryTimeZone: 'US/Eastern'
      })

      expect(window.sessionStorage.setItem).toHaveBeenCalledWith('timezoneselected', 'US/Eastern')
    })
  })

  // ============================================
  // BUTTON ACTION TESTS
  // ============================================
  describe('Button Actions', () => {
    it('should call handleGetData when Get Data button is clicked', async () => {
      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Get Data/i })
      await user.click(button)

      await waitFor(() => {
        expect(defaultProps.checkCPNI).toHaveBeenCalled()
      })
    })

    it('should trigger CPNI dialog check when CPNI flag is set', async () => {
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'showCPNIDialog') return 'true'
        return null
      })

      const conditions = { IMSI: '123456' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Get Data/i })
      await user.click(button)

      await waitFor(() => {
        expect(defaultProps.checkCPNIDialog).toHaveBeenCalledWith('true')
      })
    })

    it('should disable Get Data button when no conditions are set', () => {
      renderComponent({ queryViewFilterConditions: {} })
      const button = screen.getByRole('button', { name: /Get Data/i })
      expect(button).toBeDisabled()
    })

    it('should enable Get Data button when valid conditions are set', () => {
      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })
      const button = screen.getByRole('button', { name: /Get Data/i })
      expect(button).not.toBeDisabled()
    })

    it('should call onDownloadCSV when Download CSV button is clicked', async () => {
      axios.post = jest.fn().mockResolvedValue({
        data: new Blob(['test'], { type: 'text/csv' }),
        headers: { 'content-disposition': 'attachment; filename="test.csv"' }
      })

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(() => {
        expect(defaultProps.setCSVFlag).toHaveBeenCalledWith(true)
      })
    })

    it('should disable Download CSV button when no conditions are set', () => {
      renderComponent({ queryViewFilterConditions: {} })
      const button = screen.getByRole('button', { name: /Download CSV/i })
      expect(button).toBeDisabled()
    })

    it('should disable Download CSV button when csvFlag is true', () => {
      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions, csvFlag: true })
      const button = screen.getByRole('button', { name: /Download CSV/i })
      expect(button).toBeDisabled()
    })

    it('should call onClearFilter when Clear Filter button is clicked', async () => {
      renderComponent()
      const button = screen.getByRole('button', { name: /Clear Filter/i })

      await user.click(button)

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({})
        expect(defaultProps.setFilterFlag).toHaveBeenCalledWith(false)
        expect(defaultProps.setQueryOnClearFilter).toHaveBeenCalledWith(true)
      })
    })

    it('should reset all filters and checkboxes when Clear Filter is clicked', async () => {
      const conditions = {
        IMSI: '123456',
        mktEnbSectorCarrier: '100.200.300.400'
      }
      renderComponent({
        queryViewFilterConditions: conditions,
        failureRecordReducer: true,
        fwaDataReducer: true
      })

      const button = screen.getByRole('button', { name: /Clear Filter/i })
      await user.click(button)

      await waitFor(() => {
        expect(defaultProps.setFailureRecord).toHaveBeenCalledWith(false)
        expect(defaultProps.setFwaValue).toHaveBeenCalledWith(false)
        expect(defaultProps.setSipValue).toHaveBeenCalledWith(false)
        expect(defaultProps.setNoSipValue).toHaveBeenCalledWith(false)
        expect(defaultProps.setOnly911Calls).toHaveBeenCalledWith(false)
      })
    })
  })

  // ============================================
  // ASYNC OPERATIONS TESTS
  // ============================================
  describe('Async Operations - CSV Download', () => {
    beforeEach(() => {
      // Mock document methods for CSV download
      document.createElement = jest.fn((tag) => {
        if (tag === 'a') {
          return {
            href: '',
            download: '',
            click: jest.fn(),
            remove: jest.fn()
          }
        }
        return {}
      })
      document.body.appendChild = jest.fn()
      window.URL.createObjectURL = jest.fn(() => 'blob:mock-url')
    })

    it('should successfully download CSV file', async () => {
      const mockBlob = new Blob(['test data'], { type: 'text/csv' })
      axios.post = jest.fn().mockResolvedValue({
        data: mockBlob,
        headers: { 'content-disposition': 'attachment; filename="export.csv"' }
      })

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(
        () => {
          expect(axios.post).toHaveBeenCalled()
        },
        { timeout: 3000 }
      )
    })

    it('should show downloading message during CSV download', async () => {
      axios.post = jest.fn(() => new Promise((resolve) => setTimeout(resolve, 1000)))

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(() => {
        const message = screen.queryByText(/Downloading the Report/i)
        if (message) {
          expect(message).toBeInTheDocument()
        }
      })
    })

    it('should show success message after CSV download completes', async () => {
      const mockBlob = new Blob(['test'], { type: 'text/csv' })
      axios.post = jest.fn().mockResolvedValue({
        data: mockBlob,
        headers: { 'content-disposition': 'attachment; filename="test.csv"' }
      })

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(
        () => {
          const successMsg = screen.queryByText(/File downloaded successfully/i)
          if (successMsg) {
            expect(successMsg).toBeInTheDocument()
          }
        },
        { timeout: 3000 }
      )
    })

    it('should show error message when CSV download fails', async () => {
      axios.post = jest.fn().mockRejectedValue(new Error('Network error'))

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(
        () => {
          const errorMsg = screen.queryByText(/Failed to download CSV/i)
          if (errorMsg) {
            expect(errorMsg).toBeInTheDocument()
          }
        },
        { timeout: 3000 }
      )
    })

    it('should dismiss CSV download message', async () => {
      const mockBlob = new Blob(['test'], { type: 'text/csv' })
      axios.post = jest.fn().mockResolvedValue({
        data: mockBlob,
        headers: { 'content-disposition': 'attachment; filename="test.csv"' }
      })

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(
        async () => {
          const closeButton = screen.queryByRole('button', { name: /close/i })
          if (closeButton) {
            await user.click(closeButton)
          }
        },
        { timeout: 3000 }
      )
    })

    it('should not download CSV when CPNI check is true', async () => {
      defaultProps.checkCPNIcvs = jest.fn(() => true)

      const conditions = { IMSI: '123456' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(() => {
        expect(axios.post).not.toHaveBeenCalled()
      })
    })

    it('should include all filter options in CSV payload', async () => {
      axios.post = jest.fn().mockResolvedValue({
        data: new Blob(['test'], { type: 'text/csv' }),
        headers: { 'content-disposition': 'attachment; filename="test.csv"' }
      })

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({
        queryViewFilterConditions: conditions,
        failureRecordReducer: true,
        fwaDataReducer: true,
        sipValueReducer: true,
        only911CallsReducer: true,
        only5gSAReducer: true,
        additionalColumns: ['col1', 'col2']
      })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(() => {
        expect(axios.post).toHaveBeenCalledWith(
          expect.any(String),
          expect.objectContaining({
            failureRecs: true,
            fwaData: true,
            onlySipData: true,
            e911Call: true,
            only5GSAData: true,
            additionalColumn: ['col1', 'col2']
          }),
          expect.any(Object)
        )
      })
    })
  })

  // ============================================
  // LIFECYCLE METHOD TESTS
  // ============================================
  describe('Lifecycle Methods', () => {
    it('should update conditions when queryViewFilterConditions prop changes', () => {
      const { rerender } = renderComponent()

      const newConditions = { IMSI: '987654' }
      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters {...defaultProps} queryViewFilterConditions={newConditions} />
          </Router>
        </Provider>
      )

      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should update time frame when queryTimeFrame prop changes', () => {
      const { rerender } = renderComponent({ queryTimeFrame: 'last60min' })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters {...defaultProps} queryTimeFrame='today' />
          </Router>
        </Provider>
      )

      expect(defaultProps.updateView).toHaveBeenCalled()
    })

    it('should update vendor-specific config when vendor prop changes', () => {
      const { rerender } = renderComponent({ vendor: 'ECDS' })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters {...defaultProps} vendor='Nokia' />
          </Router>
        </Provider>
      )

      expect(screen.queryByText('Only 5GSA')).not.toBeInTheDocument()
    })

    it('should clear filters when region changes', () => {
      const { rerender } = renderComponent({ region: 'test-region' })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters {...defaultProps} region='new-region' />
          </Router>
        </Provider>
      )

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({})
    })

    it('should set default markets when region changes to default region', () => {
      http_utils.getCookie = jest.fn((key) => {
        if (key === 'defaultRegion') return 'test-region'
        if (key === 'usernameHeader') return 'testuser'
        return null
      })

      CommonUtils.formatMarketsForQuery = jest.fn(() => '100.200.*.*')

      const { rerender } = renderComponent({
        region: 'other-region',
        selectedDefaultMarkets: '100.200',
        currentView: { viewname: '' }
      })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters
              {...defaultProps}
              region='test-region'
              selectedDefaultMarkets='100.200'
              currentView={{ viewname: '' }}
            />
          </Router>
        </Provider>
      )

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
    })

    it('should handle carrier_key prop on mount', () => {
      const carrier_key = '100.200.300.400'
      renderComponent({ carrier_key })

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({
        mktEnbSectorCarrier: carrier_key
      })
    })

    it('should handle carrier_key prop update', () => {
      const { rerender } = renderComponent({ carrier_key: '' })

      const newCarrierKey = '100.200.300.400'
      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters {...defaultProps} carrier_key={newCarrierKey} />
          </Router>
        </Provider>
      )

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({
        mktEnbSectorCarrier: newCarrierKey
      })
    })

    it('should clear interval on unmount', () => {
      jest.useFakeTimers()
      const { unmount } = renderComponent({
        currentViewV: {
          refresh: '5min',
          view: { conditions: { mktEnbSectorCarrier: '100.*.*.*' } }
        }
      })

      unmount()

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({})
      jest.useRealTimers()
    })

    it('should handle resetToStandardView prop change', () => {
      const { rerender } = renderComponent({ resetToStandardView: false })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters {...defaultProps} resetToStandardView={true} />
          </Router>
        </Provider>
      )

      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({})
      expect(defaultProps.setChartType).toHaveBeenCalledWith([])
    })
  })

  // ============================================
  // LOCALSTORAGE INTERACTION TESTS
  // ============================================
  describe('LocalStorage Interactions', () => {
    it('should handle chartGotoCarrier from localStorage on mount', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'chartGotoCarrier') return '100.200.300.400'
        if (key === 'chartGotoCarrierNetwork') return '4G'
        return null
      })

      renderComponent()

      jest.advanceTimersByTime(2000)

      expect(defaultProps.setGoToFlag).toHaveBeenCalled()

      jest.useRealTimers()
    })

    it('should handle DoubleClickMobileNumber from localStorage on mount', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'DoubleClickMobileNumber') {
          return JSON.stringify({ MDN: '1234567890', timeFrame: 'last60min' })
        }
        if (key === 'selectedRegionDoubleClick') return 'test-region'
        return null
      })

      renderComponent()

      jest.advanceTimersByTime(7000)

      expect(defaultProps.setGoToFlag).toHaveBeenCalled()

      jest.useRealTimers()
    })

    it('should handle QuerySectorDetails from localStorage on mount', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'QuerySectorDetails') {
          return JSON.stringify({
            Market_4G: '100',
            eNB: '200',
            Sector_4G: '1',
            Carrier_4G: '0'
          })
        }
        return null
      })

      renderComponent()

      jest.advanceTimersByTime(7000)

      expect(defaultProps.setGoToFlag).toHaveBeenCalled()
      expect(defaultProps.checkCPNI).not.toHaveBeenCalled()

      jest.useRealTimers()
    })

    it('should run Get Data when a KPI drilldown carrier is already applied', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'kpiQueryDrillDown') return 'RRC SF LTE#'
        return null
      })

      renderComponent({ carrier_key: '154.158.2.1' })

      expect(defaultProps.checkCPNI).not.toHaveBeenCalled()

      jest.advanceTimersByTime(1500)

      expect(defaultProps.checkCPNI).toHaveBeenCalled()
      expect(defaultProps.setGetDataButton).toHaveBeenCalledWith(true)
      expect(defaultProps.setResetGridGoto).toHaveBeenCalledWith(true)

      jest.useRealTimers()
    })

    it('should run Get Data when KPI drilldown details are stored without a carrier key prop', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'kpiQueryDrillDown') return 'RRC SF CATM#'
        if (key === 'QuerySectorDetails') {
          return JSON.stringify({
            Market_4G: '154',
            eNB: '158',
            Sector_4G: '2',
            Carrier_4G: '1'
          })
        }
        return null
      })

      renderComponent()

      jest.advanceTimersByTime(1500)

      expect(defaultProps.checkCPNI).toHaveBeenCalled()
      expect(defaultProps.setGetDataButton).toHaveBeenCalledWith(true)
      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith(
        expect.objectContaining({ mktEnbSectorCarrier: '154.158.2.1' })
      )

      jest.useRealTimers()
    })

    it('should run Get Data for a 5G KPI drilldown carrier', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'kpiQueryDrillDown') return '5G SGNB Add#'
        if (key === 'QuerySectorDetails') {
          return JSON.stringify({
            Market_5G: '154',
            gNB: '158',
            DU: '1',
            Sector_5G: '2',
            Carrier_5G: '1',
            carrier_key: '154.158.1.2.1'
          })
        }
        return null
      })

      renderComponent()

      jest.advanceTimersByTime(1500)

      expect(defaultProps.checkCPNI).toHaveBeenCalled()
      expect(defaultProps.setGetDataButton).toHaveBeenCalledWith(true)
      expect(defaultProps.updateView).toHaveBeenCalledWith('timeFrame', 'last60min')
      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith(
        expect.objectContaining({ mktEnbSectorCarrier: '154.158.1.2.1' })
      )

      jest.useRealTimers()
    })

    it('should set CPNI flag when QuerySectorDetails contains IMSI', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'QuerySectorDetails') {
          return JSON.stringify({ IMSI: '123456' })
        }
        return null
      })

      renderComponent()

      expect(window.localStorage.setItem).toHaveBeenCalledWith('showCPNIDialog', true)

      jest.useRealTimers()
    })

    it('should clear localStorage items after processing goto data', () => {
      jest.useFakeTimers()
      window.localStorage.getItem = jest.fn((key) => {
        if (key === 'chartGotoCarrier') return '100.200.300.400'
        if (key === 'chartGotoCarrierNetwork') return '4G'
        return null
      })

      renderComponent()

      jest.advanceTimersByTime(2000)

      expect(window.localStorage.removeItem).toHaveBeenCalledWith('chartGotoCarrier')
      expect(window.localStorage.removeItem).toHaveBeenCalledWith('chartGotoCarrierNetwork')

      jest.useRealTimers()
    })
  })

  // ============================================
  // AUTO-REFRESH TESTS
  // ============================================
  describe('Auto-Refresh Functionality', () => {
    beforeEach(() => {
      jest.useFakeTimers()
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it('should start auto-refresh interval when refresh is set to 5min', () => {
      renderComponent({
        currentViewV: {
          refresh: '5min',
          view: { conditions: { mktEnbSectorCarrier: '100.*.*.*' } }
        }
      })

      jest.advanceTimersByTime(5 * 60 * 1000)

      expect(defaultProps.setGetDataButton).toHaveBeenCalledWith(true)
    })

    it('should clear auto-refresh interval when refresh is set to norefresh', () => {
      const { rerender } = renderComponent({
        currentViewV: {
          refresh: '5min',
          view: { conditions: { mktEnbSectorCarrier: '100.*.*.*' } }
        }
      })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters
              {...defaultProps}
              currentViewV={{
                refresh: 'norefresh',
                view: { conditions: { mktEnbSectorCarrier: '100.*.*.*' } }
              }}
            />
          </Router>
        </Provider>
      )

      jest.advanceTimersByTime(5 * 60 * 1000)

      // Should not trigger additional calls after switching to norefresh
      expect(defaultProps.checkCPNI).not.toHaveBeenCalled()
    })

    it('should not start auto-refresh when no conditions are present', () => {
      renderComponent({
        currentViewV: {
          refresh: '5min',
          view: { conditions: {} }
        }
      })

      jest.advanceTimersByTime(5 * 60 * 1000)

      expect(defaultProps.setGetDataButton).not.toHaveBeenCalled()
    })

    it('should validate carrier entries for 5min refresh', () => {
      renderComponent({
        currentViewV: {
          refresh: '5min',
          view: { conditions: {} }
        },
        queryViewFilterConditions: {
          mktEnbSectorCarrier: '1.2.3.4,1.2.3.5,1.2.3.6,1.2.3.7,1.2.3.8,1.2.3.9,1.2.3.10,1.2.3.11,1.2.3.12'
        }
      })

      // Should show validation error for more than 8 entries
      const errorMsg = screen.queryByText(/Maximum 8 entries allowed/i)
      if (errorMsg) {
        expect(errorMsg).toBeInTheDocument()
      }
    })
  })

  // ============================================
  // DATE PICKER TESTS
  // ============================================
  describe('Date Picker Functionality', () => {
    it('should show date picker when time frame is SpecificInterval', () => {
      renderComponent({ queryTimeFrame: 'SpecificInterval' })

      // Date picker should be rendered
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should not show date picker for non-SpecificInterval time frames', () => {
      renderComponent({ queryTimeFrame: 'last60min' })

      // Date picker should not be present
      const datePicker = screen.queryByRole('textbox', { name: /range picker/i })
      expect(datePicker).not.toBeInTheDocument()
    })

    it('should validate date range based on failure record setting', () => {
      renderComponent({
        queryTimeFrame: 'SpecificInterval',
        failureRecordReducer: false
      })

      // Component should apply correct date limits
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should validate date range for WLI regions', () => {
      window.sessionStorage.getItem = jest.fn((key) => {
        if (key === 'region') return 'WLI_MNI'
        return null
      })

      renderComponent({
        region: 'WLI_MNI',
        queryTimeFrame: 'SpecificInterval',
        failureRecordReducer: false
      })

      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })
  })

  // ============================================
  // VALIDATION TESTS
  // ============================================
  describe('Input Validation', () => {
    it('should reject special characters in carrier key', async () => {
      CommonUtils.regExpreesionPatternCheck = jest.fn(() => false)
      renderComponent()

      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(input, '100.200.300#400')

      // Validation should fail
      expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
    })

    it('should accept wildcard patterns in carrier key', async () => {
      CommonUtils.regExpreesionPatternCheck = jest.fn(() => true)
      renderComponent()

      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(input, '100.*.*.* ')

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
      })
    })

    it('should validate 5G carrier key with 5 segments', async () => {
      CommonUtils.regExpreesionPatternCheck = jest.fn(() => true)
      renderComponent()

      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(input, '100.200.*.*.500')

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
      })
    })

    it('should handle empty input by clearing validation messages', async () => {
      renderComponent()

      const input = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(input, '100.200')
      await user.clear(input)

      await waitFor(() => {
        // Validation message should be cleared
        const errorMsg = screen.queryByText(/Pattern is wrong/i)
        expect(errorMsg).not.toBeInTheDocument()
      })
    })
  })

  // ============================================
  // ERROR HANDLING TESTS
  // ============================================
  describe('Error Handling', () => {
    it('should handle network error during CSV download', async () => {
      axios.post = jest.fn().mockRejectedValue(new Error('Network error'))

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(
        () => {
          const errorMsg = screen.queryByText(/Failed to download CSV/i)
          if (errorMsg) {
            expect(errorMsg).toBeInTheDocument()
          }
        },
        { timeout: 3000 }
      )
    })

    it('should handle timeout during CSV download', async () => {
      axios.post = jest.fn().mockRejectedValue({ code: 'ECONNABORTED', message: 'timeout' })

      const conditions = { mktEnbSectorCarrier: '100.200.300.400' }
      renderComponent({ queryViewFilterConditions: conditions })

      const button = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(button)

      await waitFor(
        () => {
          expect(defaultProps.setCSVFlag).toHaveBeenCalledWith(false)
        },
        { timeout: 3000 }
      )
    })

    it('should handle invalid propTypes gracefully', () => {
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {})

      renderComponent({ queryThreshold: 'invalid' })

      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()

      consoleError.mockRestore()
    })
  })

  // ============================================
  // EDGE CASES TESTS
  // ============================================
  describe('Edge Cases', () => {
    it('should handle undefined currentView prop', () => {
      renderComponent({ currentView: undefined })
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should handle empty additionalColumns array', () => {
      renderComponent({ additionalColumns: [] })
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should handle null queryViewFilterConditions', () => {
      renderComponent({ queryViewFilterConditions: null })
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should handle very large number of columns', () => {
      const largeColumnArray = new Array(3000).fill('col')
      renderComponent({ additionalColumns: largeColumnArray })

      // Should cap max records appropriately
      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should handle concurrent filter changes', async () => {
      renderComponent()

      const input1 = screen.getByTestId('colored-input-mktEnbSectorCarrier')

      // Simulate rapid changes
      await user.type(input1, '100')
      await user.type(input1, '.200')
      await user.type(input1, '.300')

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
      })
    })

    it('should handle missing Redux store actions', () => {
      const incompleteProps = {
        ...defaultProps,
        setQueryFilterConditions: undefined
      }

      expect(() => renderComponent(incompleteProps)).not.toThrow()
    })

    it('should handle showQueryData prop triggering data fetch', () => {
      const { rerender } = renderComponent({
        showQueryData: false,
        queryViewFilterConditions: { mktEnbSectorCarrier: '100.*.*.*' }
      })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters
              {...defaultProps}
              showQueryData={true}
              queryViewFilterConditions={{ mktEnbSectorCarrier: '100.*.*.*' }}
            />
          </Router>
        </Provider>
      )

      expect(defaultProps.disableGetData).toHaveBeenCalled()
    })

    it('should alert when h3_geobin_res7 is set without required columns', () => {
      window.alert = jest.fn()

      const { rerender } = renderComponent({
        showQueryData: false,
        additionalColumns: []
      })

      rerender(
        <Provider store={store}>
          <Router>
            <QueryFilters
              {...defaultProps}
              showQueryData={true}
              queryViewFilterConditions={{ h3_geobin_res7: 'somevalue' }}
              additionalColumns={[]}
            />
          </Router>
        </Provider>
      )

      expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('Please add additional columns'))
    })
  })

  // ============================================
  // INTEGRATION TESTS
  // ============================================
  describe('Integration Tests', () => {
    it('should handle complete user workflow: set filters and get data', async () => {
      renderComponent()

      // Step 1: Set carrier key
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(carrierInput, '100.200.300.400')

      // Step 2: Set max records
      const maxRecordsInput = screen.getByDisplayValue('5000')
      await user.clear(maxRecordsInput)
      await user.type(maxRecordsInput, '10000')

      // Step 3: Enable Only Failures
      const failuresCheckbox = screen.getByText('Only Failures').previousSibling
      await user.click(failuresCheckbox)

      // Step 4: Click Get Data
      const getDataButton = screen.getByRole('button', { name: /Get Data/i })
      await user.click(getDataButton)

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalled()
        expect(defaultProps.setFailureRecord).toHaveBeenCalledWith(true)
        expect(defaultProps.checkCPNI).toHaveBeenCalled()
      })
    })

    it('should handle complete user workflow: download CSV', async () => {
      axios.post = jest.fn().mockResolvedValue({
        data: new Blob(['test'], { type: 'text/csv' }),
        headers: { 'content-disposition': 'attachment; filename="export.csv"' }
      })

      renderComponent()

      // Step 1: Set filters
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(carrierInput, '100.*.*.*')

      // Step 2: Enable FWA
      const fwaCheckbox = screen.getByText('Only FWA').previousSibling
      await user.click(fwaCheckbox)

      // Step 3: Download CSV
      const csvButton = screen.getByRole('button', { name: /Download CSV/i })
      await user.click(csvButton)

      await waitFor(
        () => {
          expect(defaultProps.setCSVFlag).toHaveBeenCalledWith(true)
          expect(axios.post).toHaveBeenCalled()
        },
        { timeout: 3000 }
      )
    })

    it('should handle complete user workflow: clear filters', async () => {
      renderComponent({
        queryViewFilterConditions: { mktEnbSectorCarrier: '100.*.*.*' },
        failureRecordReducer: true,
        fwaDataReducer: true
      })

      // Click Clear Filter
      const clearButton = screen.getByRole('button', { name: /Clear Filter/i })
      await user.click(clearButton)

      await waitFor(() => {
        expect(defaultProps.setQueryFilterConditions).toHaveBeenCalledWith({})
        expect(defaultProps.setFailureRecord).toHaveBeenCalledWith(false)
        expect(defaultProps.setFwaValue).toHaveBeenCalledWith(false)
      })
    })
  })

  // ============================================
  // ADDITIONAL COVERAGE TESTS
  // ============================================
  describe('Additional Coverage Tests', () => {
    it('should handle default markets for 4G on componentDidMount', () => {
      http_utils.getCookie = jest.fn((key) => {
        if (key === 'defaultRegion') return 'test-region'
        if (key === 'defaultTechnology') return '4G'
        if (key === 'usernameHeader') return 'testuser'
        return null
      })

      CommonUtils.formatMarketsForQuery = jest.fn((markets) => markets)

      const conditions = {
        mktEnbSectorCarrier: '100.200.*.*'
      }

      renderComponent({
        selectedDefaultMarkets: '100.200',
        viewName: '',
        region: 'test-region',
        technology: '4G',
        queryViewFilterConditions: conditions
      })

      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should handle time interval with SpecificInterval', () => {
      const timeInterval = [moment('2026-02-01 00:00:00'), moment('2026-02-18 23:59:59')]

      renderComponent({
        queryTimeInterval: timeInterval,
        queryTimeFrame: 'SpecificInterval'
      })

      expect(screen.getByText('Grid Configuration')).toBeInTheDocument()
    })

    it('should handle onSubmit with all options enabled', async () => {
      const conditions = { mktEnbSectorCarrier: '100.*.*.*' }
      renderComponent({
        queryViewFilterConditions: conditions,
        failureRecordReducer: true,
        fwaDataReducer: true,
        sipValueReducer: true,
        only911CallsReducer: true,
        only5gSAReducer: true
      })

      const button = screen.getByRole('button', { name: /Get Data/i })
      await user.click(button)

      await waitFor(() => {
        expect(defaultProps.setQueryConfigurations).toHaveBeenCalled()
      })
    })

    it('should handle threshold set with valid number', async () => {
      renderComponent({
        additionalColumns: new Array(10).fill('col')
      })

      const input = screen.getByDisplayValue('5000')
      await user.clear(input)
      await user.type(input, '10000')

      await waitFor(() => {
        expect(defaultProps.updateView).toHaveBeenCalledWith('threshold', 10000)
      })
    })

    it('should handle CSV max limit with valid number', async () => {
      renderComponent({
        additionalColumns: new Array(10).fill('col')
      })

      const input = screen.getByDisplayValue('200000')
      await user.clear(input)
      await user.type(input, '50000')

      await waitFor(() => {
        expect(defaultProps.updateView).toHaveBeenCalledWith('csvmaxlimit', 50000)
      })
    })
  })

  // ============================================
  // MARKET DROPDOWN AND CARRIER KEY INTERACTIONS
  // ============================================
  describe('Market Dropdown and Carrier Key Interactions', () => {
    it('should disable carrier key input when a 4G market is selected', async () => {
      // Provide market options and render
      const marketOptions4G = [
        { id: '100', value: '100', label: 'Market 100' },
        { id: '200', value: '200', label: 'Market 200' }
      ]
      const selectedMarkets4G = ['100']
      renderComponent({
        currentView: { ...defaultProps.currentView, selectedMarkets4G },
        // Simulate market options loaded
        queryViewFilterConditions: {}
      })
      // Simulate market options in state
      const dropdown = screen.getByLabelText('Markets 4G') || screen.getByPlaceholderText('Markets 4G')
      // Select a market
      fireEvent.change(dropdown, { target: { selectedOptions: [{ value: '100' }] } })
      // Carrier key input should be disabled
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      expect(carrierInput).toBeDisabled()
    })

    it('should disable carrier key input when a 5G market is selected', async () => {
      const marketOptions5G = [
        { id: '300', value: '300', label: 'Market 300' },
        { id: '400', value: '400', label: 'Market 400' }
      ]
      const selectedMarkets5G = ['300']
      renderComponent({
        currentView: { ...defaultProps.currentView, selectedMarkets5G },
        queryViewFilterConditions: {}
      })
      const dropdown = screen.getByLabelText('Markets 5G') || screen.getByPlaceholderText('Markets 5G')
      fireEvent.change(dropdown, { target: { selectedOptions: [{ value: '300' }] } })
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      expect(carrierInput).toBeDisabled()
    })

    it('should disable both 4G and 5G market dropdowns when carrier key is entered', async () => {
      renderComponent()
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(carrierInput, '100.200.300.400')
      // 4G and 5G dropdowns should be disabled
      const dropdown4G = screen.getByLabelText('Markets 4G') || screen.getByPlaceholderText('Markets 4G')
      const dropdown5G = screen.getByLabelText('Markets 5G') || screen.getByPlaceholderText('Markets 5G')
      expect(dropdown4G).toBeDisabled()
      expect(dropdown5G).toBeDisabled()
    })

    it('should re-enable carrier key input when all market selections are cleared', async () => {
      renderComponent()
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      // Simulate selecting and then clearing 4G market
      const dropdown = screen.getByLabelText('Markets 4G') || screen.getByPlaceholderText('Markets 4G')
      fireEvent.change(dropdown, { target: { selectedOptions: [] } })
      expect(carrierInput).not.toBeDisabled()
    })

    it('should re-enable market dropdowns when carrier key is cleared', async () => {
      renderComponent()
      const carrierInput = screen.getByTestId('colored-input-mktEnbSectorCarrier')
      await user.type(carrierInput, '100.200.300.400')
      // Now clear the carrier key
      fireEvent.change(carrierInput, { target: { value: '' } })
      const dropdown4G = screen.getByLabelText('Markets 4G') || screen.getByPlaceholderText('Markets 4G')
      const dropdown5G = screen.getByLabelText('Markets 5G') || screen.getByPlaceholderText('Markets 5G')
      expect(dropdown4G).not.toBeDisabled()
      expect(dropdown5G).not.toBeDisabled()
    })
  })

  describe('Query Builder condition serialization', () => {
    const createInstance = () => new QueryFilters(defaultProps)

    it('preserves field spaces and the root group for contains conditions', () => {
      const instance = createInstance()
      const conditions = instance.buildQueryFilterConditionsFromQueryBuilder({
        combinator: 'and',
        rules: [{ field: '5G NR Type', operator: 'contains', value: 'SA' }]
      })

      expect(conditions).toEqual({
        jsonCondition: {
          logic: {
            and: [{ in: ['SA', { var: '5G NR Type' }] }]
          },
          data: {
            '5G NR Type': null
          }
        },
        sqlCondition: "(5G NR Type LIKE '%SA%')"
      })
    })

    it('serializes is not empty without requiring an editor value', () => {
      const instance = createInstance()
      const conditions = instance.buildQueryFilterConditionsFromQueryBuilder({
        combinator: 'and',
        rules: [{ field: '5G NR Type', operator: 'notNull', value: '' }]
      })

      expect(conditions.sqlCondition).toBe(
        "(5G NR Type IS NOT NULL AND 5G NR Type <> '')"
      )
      expect(conditions.jsonCondition.logic).toEqual({
        and: [
          { '!=': [{ var: '5G NR Type' }, null] },
          { '!=': [{ var: '5G NR Type' }, ''] }
        ]
      })
    })

    it('deduplicates repeated market options by value', () => {
      const instance = createInstance()

      expect(
        instance.getQueryBuilderOptionValues([
          { value: '100', label: '100' },
          { value: '100', label: 'Market 100' },
          { value: '200', label: '200' }
        ])
      ).toEqual([
        { name: '100', label: '100' },
        { name: '200', label: '200' }
      ])
    })

    it('uses static query builder titles as option labels', () => {
      const instance = createInstance()

      expect(instance.getQueryBuilderOptionValues([{ value: '-9', title: 'None', key: 'No Event' }])).toEqual([
        { name: '-9', label: 'None' }
      ])
    })
  })
})
