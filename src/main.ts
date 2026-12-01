import 'leaflet/dist/leaflet.css'
import './style.css'
import { createAppMarkup } from './app.ts'
import { defaultMapView } from './config/map.ts'
import { initializeMap } from './lib/map.ts'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('App root element "#app" was not found.')
}

app.innerHTML = createAppMarkup(defaultMapView)
initializeMap('map', defaultMapView)
