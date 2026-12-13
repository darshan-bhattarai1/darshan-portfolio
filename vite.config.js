import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/projectData.js'
import { createProjectPage } from './scripts/project-page-template.mjs'

const siteConfig = JSON.parse(
  readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'),
)
const siteUrl = new URL(siteConfig.url)

if (siteUrl.protocol !== 'https:' || siteUrl.pathname !== '/') {
  throw new Error('site.config.json must contain an HTTPS origin URL.')
}

const projectsBySlug = new Map(projects.map((project) => [project.slug, project]))

const resolveProjectRequest = (request) => {
  if (request.method !== 'GET') {
    return undefined
  }

  const url = request.url ?? ''
  const path = url.split('?')[0]
  const match = path.match(/^\/projects\/([a-z0-9-]+)\/?$/)
  const project = match ? projectsBySlug.get(match[1]) : undefined

  return project ? { project, query: url.slice(path.length) } : undefined
}

const developmentProjectPages = {
  name: 'portfolio-project-pages-development',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use((request, response, next) => {
      const route = resolveProjectRequest(request)
      if (!route) {
        return next()
      }

      const { project } = route
      const html = createProjectPage(project, {
        siteUrl: siteUrl.origin,
        stylesheetLinks: '<link rel="stylesheet" href="/src/index.css" />',
      })

      server
        .transformIndexHtml(request.url ?? `/projects/${project.slug}`, html)
        .then((transformedHtml) => {
          response.statusCode = 200
          response.setHeader('Content-Type', 'text/html; charset=utf-8')
          response.end(transformedHtml)
        })
        .catch(next)
    })
  },
  configurePreviewServer(server) {
    server.middlewares.use((request, _response, next) => {
      const route = resolveProjectRequest(request)
      if (!route) {
        return next()
      }

      request.url = `/projects/${route.project.slug}/index.html${route.query}`
      return next()
    })
  },
}

export default defineConfig({
  optimizeDeps: {
    exclude: ['vgpu', '@vgpu/wgsl/prepare'],
  },
  plugins: [
    react(),
    tailwindcss(),
    developmentProjectPages,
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