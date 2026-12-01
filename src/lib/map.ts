import * as L from 'leaflet'

import type { MapViewConfig } from '../config/map.ts'

export function initializeMap(containerId: string, config: MapViewConfig): L.Map {
  const map = new L.Map(containerId, {
    zoomControl: true,
  }).setView(config.center, config.zoom)

  new L.TileLayer(config.tileUrl, {
    attribution: config.tileAttribution,
  }).addTo(map)

  new L.CircleMarker(config.center, {
    radius: 10,
    color: '#0d6efd',
    fillColor: '#4dabf7',
    fillOpacity: 0.85,
    weight: 2,
  })
    .addTo(map)
    .bindPopup('Default sandbox location')

  return map
}
