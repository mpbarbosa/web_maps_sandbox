export interface MapViewConfig {
  center: [number, number]
  zoom: number
  tileUrl: string
  tileAttribution: string
}

export const defaultMapView: MapViewConfig = {
  center: [-14.235, -51.9253],
  zoom: 4,
  tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  tileAttribution: '&copy; OpenStreetMap contributors',
}
