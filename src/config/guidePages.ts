import { spMapGeoDataPages } from './spMapGeoData.ts'

export interface GuidePage {
  htmlFile: string
  label: string
}

export const staticGuidePages: GuidePage[] = [
  { htmlFile: 'quick_start_guide.html', label: 'Quick start guide' },
  { htmlFile: 'mobile.html', label: 'Mobile tutorial' },
  { htmlFile: 'geojson.html', label: 'GeoJSON tutorial' },
]

export const spMapGuidePages: GuidePage[] = spMapGeoDataPages.map(
  ({ htmlFile, label }) => ({
    htmlFile,
    label,
  }),
)

export const allGuidePages: GuidePage[] = [
  ...staticGuidePages,
  ...spMapGuidePages,
]

export const standaloneHtmlFiles = allGuidePages.map(({ htmlFile }) => htmlFile)
