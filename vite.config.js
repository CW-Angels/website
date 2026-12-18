import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function normalizeBasePath(raw) {
  const cleaned = (raw || '/').trim().replace(/\/+/g, '/')
  if (!cleaned || cleaned === '/') return '/'
  return `/${cleaned.replace(/^\/+|\/+$/g, '')}/`
}

function clockworkLaunchGuard(mode) {
  let launchMode = 'preview'
  let siteUrl = ''
  let basePath = '/'

  return {
    name: 'clockwork-launch-guard',
    configResolved(config) {
      const env = loadEnv(mode, config.envDir, '')
      launchMode = (env.VITE_LAUNCH_MODE || process.env.VITE_LAUNCH_MODE || 'preview').trim()
      siteUrl = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
      basePath = config.base || '/'

      if (config.command === 'build' && launchMode === 'live') {
        const kitAction = (env.VITE_KIT_FORM_ACTION || process.env.VITE_KIT_FORM_ACTION || '').trim()
        const volEndpoint = (env.VITE_VOLUNTEER_ENDPOINT || process.env.VITE_VOLUNTEER_ENDPOINT || '').trim()
        const missing = []
        if (!siteUrl) missing.push('VITE_SITE_URL')
        if (!kitAction) missing.push('VITE_KIT_FORM_ACTION')
        if (!volEndpoint) missing.push('VITE_VOLUNTEER_ENDPOINT')
        if (missing.length > 0) {
          throw new Error(
            `Clockwork Angels live build blocked: set ${missing.join(', ')} when VITE_LAUNCH_MODE=live.`,
          )
        }
      }
    },
    transformIndexHtml(html) {
      let next = html
      if (siteUrl) {
        next = next.replaceAll(
          `content="${basePath}brand/og-share.jpg"`,
          `content="${siteUrl}/brand/og-share.jpg"`,
        )
        next = next.replaceAll('content="/brand/og-share.jpg"', `content="${siteUrl}/brand/og-share.jpg"`)
        next = next.replace(
          '</head>',
          `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`,
        )
      }
      if (launchMode !== 'live') {
        next = next.replace(
          '</head>',
          '    <meta name="robots" content="noindex, nofollow" />\n  </head>',
        )
      }
      return next
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = normalizeBasePath(env.VITE_BASE_PATH || process.env.VITE_BASE_PATH || '/')
  return {
    base,
    plugins: [react(), tailwindcss(), clockworkLaunchGuard(mode)],
    server: {
      host: true,
      port: 5173,
      strictPort: true,
    },
  }
})
