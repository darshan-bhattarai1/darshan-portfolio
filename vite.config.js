import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { projects } from './src/projectData.js'
import { siteIdentity } from './src/siteIdentity.js'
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

const stripBrokenVgpuSourcemaps = {
  name: 'strip-broken-vgpu-sourcemaps',
  apply: 'serve',
  enforce: 'pre',
  load(id) {
    const sourcePath = id.split('?')[0]
    const isVgpuPackage =
      id.includes('/node_modules/vgpu/') ||
      id.includes('/node_modules/@vgpu/')
    if (!isVgpuPackage || !sourcePath.endsWith('.js')) {
      return null
    }

    const code = readFileSync(sourcePath, 'utf8')
    const mapReference = code.match(/\/\/# sourceMappingURL=([^\r\n]+)\s*$/)
    if (!mapReference || mapReference[1].startsWith('data:')) {
      return null
    }

    const mapPath = resolve(dirname(sourcePath), mapReference[1])
    if (!existsSync(mapPath)) {
      return null
    }

    const sourceMap = JSON.parse(readFileSync(mapPath, 'utf8'))
    const hasMissingSources = Array.isArray(sourceMap.sources) &&
      sourceMap.sources.some((source, index) => {
        const sourceContent = sourceMap.sourcesContent?.[index]
        if (sourceContent !== undefined && sourceContent !== null) {
          return false
        }

        return !existsSync(
          resolve(dirname(mapPath), sourceMap.sourceRoot ?? '', source),
        )
      })

    return hasMissingSources
      ? code.replace(/\n?\/\/# sourceMappingURL=[^\r\n]*\s*$/, '')
      : null
  },
}

export default defineConfig({
  optimizeDeps: {
    exclude: ['vgpu', '@vgpu/wgsl/prepare'],
  },
  plugins: [
    stripBrokenVgpuSourcemaps,
    react(),
    tailwindcss(),
    developmentProjectPages,
    {
      name: 'portfolio-site-url',
      transformIndexHtml(html) {
        return html
          .replaceAll('__SITE_URL__', siteUrl.origin)
          .replaceAll('__PERSON_NAME__', siteIdentity.name)
          .replaceAll('__JOB_TITLE__', siteIdentity.jobTitle)
          .replaceAll('__EMPLOYER__', siteIdentity.employer)
          .replaceAll('__SEO_TITLE__', siteIdentity.seoTitle)
          .replaceAll('__META_DESCRIPTION__', siteIdentity.metaDescription)
          .replaceAll('__PERSON_BIO__', siteIdentity.bio)
      },
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})