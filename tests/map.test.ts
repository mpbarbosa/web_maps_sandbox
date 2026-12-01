import * as L from 'leaflet'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'

import { defaultMapView } from '../src/config/map.ts'
import { initializeMap } from '../src/lib/map.ts'

let activeMap: L.Map | undefined
const originalResizeObserver = globalThis.ResizeObserver

class MockResizeObserver {
  observe(): void {}

  unobserve(): void {}

  disconnect(): void {}
}

describe('initializeMap', () => {
  beforeAll(() => {
    globalThis.ResizeObserver =
      MockResizeObserver as unknown as typeof ResizeObserver
  })

  afterEach(() => {
    activeMap?.remove()
    activeMap = undefined
    document.body.innerHTML = ''
  })

  afterAll(() => {
    if (originalResizeObserver) {
      globalThis.ResizeObserver = originalResizeObserver
      return
    }

    Reflect.deleteProperty(globalThis, 'ResizeObserver')
  })

  it('bootstraps the default Leaflet 2.0.0-alpha.1 map', () => {
    document.body.innerHTML =
      '<div id="map" style="height: 400px; width: 600px;"></div>'

    activeMap = initializeMap('map', defaultMapView)

    expect(activeMap).toBeInstanceOf(L.Map)
    expect(activeMap.getCenter().lat).toBeCloseTo(defaultMapView.center[0], 4)
    expect(activeMap.getCenter().lng).toBeCloseTo(defaultMapView.center[1], 4)
    expect(activeMap.getZoom()).toBe(defaultMapView.zoom)
    expect(document.querySelector('#map')?.classList.contains('leaflet-container')).toBe(true)

    const layers: L.Layer[] = []

    activeMap.eachLayer((layer) => {
      layers.push(layer)
    })

    expect(layers.some((layer) => layer instanceof L.TileLayer)).toBe(true)
    expect(layers.some((layer) => layer instanceof L.CircleMarker)).toBe(true)
  })
})
