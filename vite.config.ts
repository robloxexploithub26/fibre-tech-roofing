import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        quote: 'quote.html',
        grpRoofing: 'grp-fibreglass-roofing.html',
        feltRoofing: 'felt-roofing.html',
        epdmRoofing: 'epdm-rubber-roofing.html',
      },
    },
  },
})
