import type { MapViewConfig } from './config/map.ts'
import { allGuidePages } from './config/guidePages.ts'

const guideLinksMarkup = allGuidePages
  .map(
    ({ htmlFile, label }) =>
      `<li><a href="./${htmlFile}">${label}</a></li>`,
  )
  .join('')

export function createAppMarkup(config: MapViewConfig): string {
  const [latitude, longitude] = config.center

  return `
    <main class="layout">
      <aside class="panel">
        <header>
          <p>TypeScript + Leaflet 2.0.0-alpha.1</p>
          <h1>Web Maps Sandbox</h1>
        </header>

        <section>
          <h2>Local guides</h2>
          <ul class="meta-list">
            ${guideLinksMarkup}
          </ul>
        </section>

        <section>
          <p>
            This starter keeps the first mapping page intentionally small: one
            map container, one shared config module, and one Leaflet
            2.0.0-alpha.1 bootstrap function.
          </p>
        </section>

        <section>
          <h2>Scaffolded folders</h2>
          <div class="meta-grid">
            <div class="meta-card">
              <strong>src/</strong>
              <span>Application entry point, markup, config, and map helpers.</span>
            </div>
            <div class="meta-card">
              <strong>tests/</strong>
              <span>Unit tests for UI and config logic.</span>
            </div>
            <div class="meta-card">
              <strong>docs/</strong>
              <span>Reserved for architecture notes, diagrams, and examples.</span>
            </div>
          </div>
        </section>

        <section>
          <h2>Default map view</h2>
          <ul class="meta-list">
            <li>Latitude: <code>${latitude.toFixed(4)}</code></li>
            <li>Longitude: <code>${longitude.toFixed(4)}</code></li>
            <li>Zoom: <code>${config.zoom}</code></li>
          </ul>
        </section>

        <section>
          <h2>Next edits</h2>
          <ol class="next-steps">
            <li>Adjust <code>src/config/map.ts</code> for a new region or basemap.</li>
            <li>Add map overlays in <code>src/lib/map.ts</code>.</li>
            <li>Expand coverage in <code>tests/</code> as features are added.</li>
          </ol>
        </section>


      </aside>

      <section class="map-section" aria-label="Map view">
        <div id="map" role="presentation" aria-hidden="true"></div>
        <div class="map-footer">
          Leaflet 2.0.0-alpha.1 uses OpenStreetMap tiles in the default
          scaffold. Replace the tile source in <code>src/config/map.ts</code>
          when project requirements change.
        </div>
      </section>
    </main>
  `
}
