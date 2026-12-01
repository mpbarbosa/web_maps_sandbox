import { defineConfig } from 'vitest/config'

import { standaloneHtmlFiles } from './src/config/guidePages.ts'

const standaloneInputs = Object.fromEntries(
  standaloneHtmlFiles.map((htmlFile) => [
    htmlFile.replace('.html', '').replace(/[^a-zA-Z0-9]+(.)/g, (_, char: string) =>
      char.toUpperCase(),
    ),
    new URL(`./${htmlFile}`, import.meta.url).pathname,
  ]),
)

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: new URL('./index.html', import.meta.url).pathname,
        ...standaloneInputs,
      },
    },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
  },
})
