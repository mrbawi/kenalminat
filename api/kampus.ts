type ApiRequest = {
  method?: string
  query?: Record<string, string | string[] | undefined>
}

type ApiResponse = {
  setHeader(name: string, value: string): void
  status(code: number): ApiResponse
  json(body: unknown): void
}

function queryNumber(value: string | string[] | undefined, fallback: number): number | null {
  const raw = Array.isArray(value) ? value[0] : value
  if (raw === undefined) return fallback
  const parsed = Number(raw)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null
}

export default async function handler(request: ApiRequest, response: ApiResponse) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ is_success: false, message: 'Method not allowed.', data: null })
  }

  const apiKey = process.env.APIPEDIA_API_KEY
  if (!apiKey) {
    return response.status(503).json({
      is_success: false,
      message: 'Direktori kampus belum dikonfigurasi. Tambahkan APIPEDIA_API_KEY di environment server.',
      data: null,
    })
  }

  const page = queryNumber(request.query?.page, 1)
  const requestedLimit = queryNumber(request.query?.limit, 100)
  if (page === null || requestedLimit === null) {
    return response.status(400).json({ is_success: false, message: 'Parameter page dan limit harus berupa bilangan positif.', data: null })
  }

  const limit = Math.min(requestedLimit, 100)
  const upstreamUrl = new URL('https://api.apipedia.id/v1/kampus')
  upstreamUrl.searchParams.set('page', String(page))
  upstreamUrl.searchParams.set('limit', String(limit))

  try {
    const upstream = await fetch(upstreamUrl, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(10_000),
    })
    const payload: unknown = await upstream.json()
    if (upstream.ok && typeof payload === 'object' && payload !== null && 'is_success' in payload && payload.is_success === true) {
      response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    }
    return response.status(upstream.status).json(payload)
  } catch {
    return response.status(502).json({ is_success: false, message: 'Tidak dapat menghubungi layanan direktori kampus.', data: null })
  }
}
