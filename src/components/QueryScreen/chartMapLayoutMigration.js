import { Model } from 'flexlayout-react'

export const MAP_TABSET_ID = 'mapTabset'
const CHART_TABSET_ID = 'chartMap'
const REMOVED_BORDER_TAB_IDS = ['configureChart']
const MAP_COMPONENTS = ['event_map', 'eventMap']

const findNodeWithParent = (node, id, parent = null) => {
  if (!node || typeof node !== 'object') return null
  if (node.id === id) return { node, parent }
  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      const found = findNodeWithParent(child, id, node)
      if (found) return found
    }
  }
  return null
}

const removeChartBorderTab = (layoutJson) => {
  let changed = false
  ;(layoutJson.borders || []).forEach((border) => {
    if (!Array.isArray(border?.children)) return
    const selectedId = border.selected >= 0 ? border.children[border.selected]?.id : undefined
    const filtered = border.children.filter((tab) => !REMOVED_BORDER_TAB_IDS.includes(tab?.id))
    if (filtered.length === border.children.length) return
    changed = true
    border.children = filtered
    if (border.selected !== undefined && border.selected >= 0) {
      const newIndex = filtered.findIndex((tab) => tab.id === selectedId)
      border.selected = newIndex
    }
  })
  return changed
}

const splitMapFromChartTabset = (layoutJson) => {
  if (!layoutJson.layout) return false
  if (findNodeWithParent(layoutJson.layout, MAP_TABSET_ID)) return false
  const found = findNodeWithParent(layoutJson.layout, CHART_TABSET_ID)
  if (!found || found.node.type !== 'tabset' || !Array.isArray(found.parent?.children)) return false

  const chartTabset = found.node
  const children = chartTabset.children || []
  const mapTabs = children.filter((tab) => MAP_COMPONENTS.includes(tab?.component))
  const chartTabs = children.filter((tab) => !MAP_COMPONENTS.includes(tab?.component))
  if (mapTabs.length === 0 || chartTabs.length === 0) return false

  const selectedId = chartTabset.selected >= 0 ? children[chartTabset.selected]?.id : undefined
  chartTabset.children = chartTabs
  const chartSelected = chartTabs.findIndex((tab) => tab.id === selectedId)
  chartTabset.selected = chartSelected >= 0 ? chartSelected : 0

  const mapSelected = mapTabs.findIndex((tab) => tab.id === selectedId)
  const mapTabset = {
    type: 'tabset',
    id: MAP_TABSET_ID,
    weight: chartTabset.weight ?? 40,
    enableDrop: chartTabset.enableDrop,
    enableDrag: chartTabset.enableDrag,
    enableClose: true,
    enableTabStrip: true,
    selected: mapSelected >= 0 ? mapSelected : 0,
    children: mapTabs
  }
  const parentChildren = found.parent.children
  parentChildren.splice(parentChildren.indexOf(chartTabset) + 1, 0, mapTabset)
  return true
}

const normalizeQueryOrientations = (layoutJson) => {
  let changed = false
  const verticalIds = ['#13', '#16', '#55']
  verticalIds.forEach((id) => {
    const found = findNodeWithParent(layoutJson.layout, id)
    if (!found?.node) return
    if (found.node.type !== 'column') {
      const existingChildren = found.node.children || []
      const analyticsTab = existingChildren.find((child) => child?.id === 'Analytics')
      found.node.type = 'column'
      if (analyticsTab) {
        found.node.children = [
          {
            type: 'tabset',
            id: 'analyticsTabset',
            weight: 70,
            children: existingChildren,
            active: true
          }
        ]
      }
      changed = true
    }
  })
  const chartRow = findNodeWithParent(layoutJson.layout, '#34')
  if (chartRow?.node && chartRow.node.type !== 'row') {
    chartRow.node.type = 'row'
    changed = true
  }

  const analyticsContainer = ['#16', '#55']
    .map((id) => findNodeWithParent(layoutJson.layout, id)?.node)
    .find(Boolean)
  const networkElements = findNodeWithParent(layoutJson.layout, 'ne_table')
  if (analyticsContainer && networkElements?.node && networkElements.parent !== analyticsContainer) {
    networkElements.parent.children = networkElements.parent.children.filter((child) => child !== networkElements.node)
    networkElements.node.weight = 30
    analyticsContainer.children = analyticsContainer.children || []
    analyticsContainer.children.push(networkElements.node)
    changed = true
  }
  return changed
}

export const migrateChartMapLayout = (layoutJson) => {
  if (!layoutJson || typeof layoutJson !== 'object') return layoutJson
  const clone = JSON.parse(JSON.stringify(layoutJson))
  const borderChanged = removeChartBorderTab(clone)
  const mapChanged = splitMapFromChartTabset(clone)
  const orientationChanged = normalizeQueryOrientations(clone)
  return borderChanged || mapChanged || orientationChanged ? clone : layoutJson
}

export const migrateChartMapModel = (model) => {
  if (!model?.toJson) return model
  const config = model.toJson()
  const migrated = migrateChartMapLayout(config)
  return migrated === config ? model : Model.fromJson(migrated)
}

export const filterRemovedTabsHistory = (history) =>
  Array.isArray(history) ? history.filter((entry) => !REMOVED_BORDER_TAB_IDS.includes(entry?.tabJson?.id)) : []
