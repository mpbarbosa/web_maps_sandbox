import { describe, expect, it } from 'vitest'

import { createAppMarkup } from '../src/app.ts'
import { allGuidePages } from '../src/config/guidePages.ts'
import { defaultMapView } from '../src/config/map.ts'

describe('createAppMarkup', () => {
  it('renders the scaffold sections and default map values', () => {
    const markup = createAppMarkup(defaultMapView)

    expect(markup).toContain('Web Maps Sandbox')
    expect(markup).toContain('Leaflet 2.0.0-alpha.1')
    expect(markup).toContain('src/config/map.ts')
    expect(markup).toContain(defaultMapView.center[0].toFixed(4))
    expect(markup).toContain(defaultMapView.center[1].toFixed(4))
    expect(markup).toContain(String(defaultMapView.zoom))

    for (const { htmlFile, label } of allGuidePages) {
      expect(markup).toContain(label)
      expect(markup).toContain(`./${htmlFile}`)
    }
  })
})
