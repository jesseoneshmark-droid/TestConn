import { distanceBinColors } from '../config/SummaryReportConfig'

const sipColumnPrefixes = {
  SipDrop: 'SipDrop',
  SipFailures: 'SipFail',
  SipSetupFailure: 'SipSetupFailure',
  SipSetupTimeout: 'SipSetupTimeout'
}

export const voiceKpiColumns = [
  'VoLTE_VoNR_Category',
  'VoLTE_Category',
  ...Object.keys(sipColumnPrefixes)
]

const volteCallAttemptCategories = ['VOLTE_YES', 'VOLTE_SF', 'VOLTE_LC', 'VOLTE_GOOD']

const toSipKpi = (column, value) => {
  const prefix = sipColumnPrefixes[column]
  const text = `${value ?? ''}`.trim()
  if (distanceBinColors[text] !== undefined && text.startsWith(prefix)) return text

  const flag = text.toUpperCase()
  if (['Y', 'YES', 'TRUE', '1'].includes(flag)) return `${prefix}_Yes`
  if (['N', 'NO', 'FALSE', '0'].includes(flag)) return `${prefix}_No`
  return undefined
}

export const getVoiceKpis = (record) => {
  const kpis = Object.keys(sipColumnPrefixes)
    .map((column) => toSipKpi(column, record?.[column]))
    .filter(Boolean)
  const sipSetupFailure = toSipKpi('SipSetupFailure', record?.SipSetupFailure)

  if (sipSetupFailure) kpis.push('SIP Call Attempts')
  if (sipSetupFailure === 'SipSetupFailure_Yes') kpis.push('SIP Setup Failures')

  const rawVolteCategory = `${[record?.VoLTE_VoNR_Category, record?.VoLTE_Category].find(
    (value) => value !== undefined && value !== null && `${value}`.trim() !== ''
  ) ?? ''}`.trim()
  const volteCategory = ({ 0: 'VOLTE_YES', 1: 'VOLTE_SF', 2: 'VOLTE_LC', 3: 'VOLTE_GOOD' })[
    rawVolteCategory
  ] ?? rawVolteCategory.toUpperCase()

  if (volteCallAttemptCategories.includes(volteCategory)) kpis.push('VoLTE Call Attempts')
  if (volteCategory === 'VOLTE_LC') kpis.push('VoLTE Drops')

  return [...new Set(kpis)]
}
