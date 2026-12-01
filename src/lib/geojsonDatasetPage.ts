import {
  CircleMarker,
  GeoJSON,
  Map as LeafletMap,
  Marker,
  Popup,
  TileLayer,
  type LatLngExpression,
} from 'leaflet'
import type { GeoJsonObject } from 'geojson'

export interface GeoJsonDatasetPageConfig {
  datasetLabel: string
  datasetUrl: string
  description: string
  mapElementId: string
  statusElementId: string
  center: [number, number]
  zoom: number
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function formatValue(value: unknown): string {
  if (typeof value === 'number') {
    return Number.isInteger(value)
      ? value.toLocaleString('en-US')
      : value.toLocaleString('en-US', { maximumFractionDigits: 3 })
  }

  if (typeof value === 'string') {
    return value
  }

  if (typeof value === 'boolean') {
    return value ? 'true' : 'false'
  }

  if (value === null) {
    return 'null'
  }

  return JSON.stringify(value)
}

function hashColor(source: string): string {
  let hash = 0

  for (const character of source) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0
  }

  const hue = hash % 360

  return `hsl(${hue} 65% 42%)`
}

function deriveFeatureColor(properties: Record<string, unknown> | undefined): string {
  if (!properties) {
    return '#2b8a3e'
  }

  const explicitColorKeys = ['COLOR', 'COR', 'color', 'stroke', 'fill']

  for (const key of explicitColorKeys) {
    const value = properties[key]

    if (typeof value === 'string' && value.trim() !== '') {
      return value
    }
  }

  const nameSource = ['NOME', 'LAYER', 'NAME', 'DESCRICAO']
    .map((key) => properties[key])
    .find((value): value is string => typeof value === 'string' && value.trim() !== '')

  return hashColor(nameSource ?? JSON.stringify(properties))
}

function buildPopupContent(properties: Record<string, unknown> | undefined): string {
  if (!properties) {
    return '<p>No properties available for this feature.</p>'
  }

  const rows = Object.entries(properties).map(
    ([key, value]) =>
      `<tr><th>${escapeHtml(key)}</th><td>${escapeHtml(formatValue(value))}</td></tr>`,
  )

  return `
    <table>
      <tbody>
        ${rows.join('')}
      </tbody>
    </table>
  `
}

function setStatus(statusElement: Element | null, message: string): void {
  if (statusElement) {
    statusElement.textContent = message
  }
}

export async function initializeGeoJsonDatasetPage(
  config: GeoJsonDatasetPageConfig,
): Promise<void> {
  const statusElement = document.querySelector(`#${config.statusElementId}`)
  const popup = new Popup()
  const map = new LeafletMap(config.mapElementId).setView(config.center, config.zoom)

  new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map)

  new Marker(config.center as LatLngExpression)
    .addTo(map)
    .bindPopup(`<strong>Pátio do Colégio</strong><br>${escapeHtml(config.description)}`)
    .openPopup()

  const response = await fetch(config.datasetUrl)

  if (!response.ok) {
    throw new Error(`Unable to load ${config.datasetLabel} (${response.status}).`)
  }

  const data = (await response.json()) as GeoJsonObject & {
    features?: Array<{ properties?: Record<string, unknown> }>
  }

  const featureCount = data.features?.length ?? 1

  new GeoJSON(data, {
    style(feature) {
      const color = deriveFeatureColor(feature?.properties)

      return {
        color,
        weight: 3,
        opacity: 0.95,
        fillColor: color,
        fillOpacity: 0.25,
      }
    },
    pointToLayer(feature, latlng) {
      const color = deriveFeatureColor(feature?.properties)

      return new CircleMarker(latlng, {
        radius: 7,
        color,
        weight: 2,
        opacity: 1,
        fillColor: color,
        fillOpacity: 0.75,
      })
    },
    onEachFeature(feature, layer) {
      const title =
        typeof feature.properties?.NOME === 'string'
          ? feature.properties.NOME
          : config.datasetLabel

      layer.bindPopup(
        `<p><strong>${escapeHtml(title)}</strong></p>${buildPopupContent(feature.properties)}`,
      )
    },
  }).addTo(map)

  popup
    .setLatLng(config.center)
    .setContent(
      `${escapeHtml(config.datasetLabel)} loaded successfully with ${featureCount.toLocaleString('en-US')} feature${featureCount === 1 ? '' : 's'}.`,
    )
    .openOn(map)

  setStatus(
    statusElement,
    `${config.datasetLabel} loaded successfully with ${featureCount.toLocaleString('en-US')} feature${featureCount === 1 ? '' : 's'}.`,
  )
}
