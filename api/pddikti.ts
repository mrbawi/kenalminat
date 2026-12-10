type PddiktiRequest = {
  method?: string
  query?: Record<string, string | string[] | undefined>
}

type PddiktiResponse = {
  setHeader(name: string, value: string): void
  status(code: number): PddiktiResponse
  json(body: unknown): void
}

function queryValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? '' : value ?? ''
}

export default async function handler(request: PddiktiRequest, response: PddiktiResponse) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ is_success: false, message: 'Method not allowed.', data: null })
  }

  const apiKey = process.env.APIPEDIA_API_KEY
  if (!apiKey) {
    return response.status(503).json({ is_success: false, message: 'Direktori PDDikti belum dikonfigurasi.', data: null })
  }

  const action = queryValue(request.query?.action)
  let endpoint = new URL('https://api.apipedia.id/v1/pddikti/prodi')
  if (action === 'search-prodi') {
    const query = queryValue(request.query?.q).trim()
    if (query.length < 3 || query.length > 100) {
      return response.status(400).json({ is_success: false, message: 'Kata kunci prodi harus berisi 3 sampai 100 karakter.', data: null })
    }
    endpoint.searchParams.set('q', query)
    endpoint.searchParams.set('limit', '10')
  } else if (action === 'detail-prodi') {
    const id = queryValue(request.query?.id).trim()
    if (!id || id.length > 256) {
      return response.status(400).json({ is_success: false, message: 'ID program studi PDDikti tidak valid.', data: null })
    }
    endpoint = new URL(`${endpoint.href}/${encodeURIComponent(id)}`)
  } else {
    return response.status(400).json({ is_success: false, message: 'Jenis permintaan PDDikti tidak dikenal.', data: null })
  }

  try {
    const upstream = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(10_000),
    })
    const payload: unknown = await upstream.json()
    if (upstream.ok && typeof payload === 'object' && payload !== null && 'is_success' in payload && payload.is_success === true) {
      response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    }
    return response.status(upstream.status).json(payload)
  } catch {
    return response.status(502).json({ is_success: false, message: 'Tidak dapat menghubungi layanan PDDikti.', data: null })
  }
}
