import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type PluginOption } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiKey = process.env.APIPEDIA_API_KEY || env.APIPEDIA_API_KEY
  const plugins: PluginOption[] = [react()]

  if (!apiKey) {
    plugins.push({
      name: 'apipedia-local-key-check',
      configureServer(server) {
        for (const path of ['/api/kampus', '/api/pddikti']) {
          server.middlewares.use(path, (_request, response) => {
            response.statusCode = 503
            response.setHeader('Content-Type', 'application/json; charset=utf-8')
            response.end(JSON.stringify({
              is_success: false,
              message: 'APIPEDIA_API_KEY belum diatur. Isi .env.local lalu mulai ulang server Vite.',
              data: null,
            }))
          })
        }
      },
    })
  }

  return {
    plugins,
    server: {
      proxy: {
        '/api/kampus': {
          target: 'https://api.apipedia.id',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/kampus/, '/v1/kampus'),
          configure(proxy) {
            proxy.on('proxyReq', (proxyRequest) => {
              if (apiKey) proxyRequest.setHeader('Authorization', `Bearer ${apiKey}`)
            })
          },
        },
        '/api/pddikti': {
          target: 'https://api.apipedia.id',
          changeOrigin: true,
          rewrite: (path) => {
            const requestUrl = new URL(path, 'http://localhost')
            const action = requestUrl.searchParams.get('action')
            if (action === 'search-prodi') {
              const query = requestUrl.searchParams.get('q') ?? ''
              return `/v1/pddikti/prodi?q=${encodeURIComponent(query)}&limit=10`
            }
            if (action === 'detail-prodi') {
              const id = requestUrl.searchParams.get('id') ?? ''
              return `/v1/pddikti/prodi/${encodeURIComponent(id)}`
            }
            return '/v1/pddikti/prodi'
          },
          configure(proxy) {
            proxy.on('proxyReq', (proxyRequest) => {
              if (apiKey) proxyRequest.setHeader('Authorization', `Bearer ${apiKey}`)
            })
          },
        },
      },
    },
  }
})
