import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const siteConfig = JSON.parse(
  readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'),
)
const siteUrl = new URL(siteConfig.url)

if (siteUrl.protocol !== 'https:' || siteUrl.pathname !== '/') {
  throw new Error('site.config.json must contain an HTTPS origin URL.')
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-site-url',
      transformIndexHtml(html) {
        return html.replaceAll('__SITE_URL__', siteUrl.origin)
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})