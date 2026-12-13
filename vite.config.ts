import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    // `@/components/ui/...` resolves to `src/components/ui/...` (shadcn convention)
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      // The portfolio, plus a standalone demo page for the Elias author hero
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        elias: fileURLToPath(new URL('./elias.html', import.meta.url)),
      },
    },
  },
})
