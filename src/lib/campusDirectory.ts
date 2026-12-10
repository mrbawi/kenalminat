export type CampusDirectoryItem = {
  nama: string
  domains: string[]
  web_pages: string[]
  provinsi: string | null
}

type DirectoryPage = {
  page: number
  total_pages: number
  universitas: CampusDirectoryItem[]
}

type ApiEnvelope = {
  is_success: boolean
  message?: string
  data: DirectoryPage | null
}

function parseCampus(value: unknown): CampusDirectoryItem | null {
  if (typeof value !== 'object' || value === null || !('nama' in value) || typeof value.nama !== 'string') return null
  const item = value as Record<string, unknown>
  const nama = item.nama
  if (typeof nama !== 'string') return null
  const domains = Array.isArray(item.domains) ? item.domains.filter((domain): domain is string => typeof domain === 'string') : []
  const webPages = Array.isArray(item.web_pages) ? item.web_pages.filter((page): page is string => typeof page === 'string' && /^https?:\/\//i.test(page)) : []
  const provinsi = typeof item.provinsi === 'string' ? item.provinsi : null
  return { nama, domains, web_pages: webPages, provinsi }
}

async function fetchPage(page: number, signal?: AbortSignal): Promise<DirectoryPage> {
  const response = await fetch(`/api/kampus?page=${page}&limit=100`, { signal })
  let payload: unknown
  try {
    payload = await response.json()
  } catch {
    throw new Error('Respons direktori kampus tidak dapat dibaca.')
  }

  if (typeof payload !== 'object' || payload === null || !('is_success' in payload) || !('data' in payload)) {
    throw new Error('Format respons direktori kampus tidak sesuai.')
  }
  const envelope = payload as ApiEnvelope
  if (response.status === 401 || response.status === 403) {
    throw new Error('Token APIPedia belum valid atau belum memiliki akses. Periksa APIPEDIA_API_KEY di environment server.')
  }
  if (!response.ok || envelope.is_success !== true || !envelope.data || !Array.isArray(envelope.data.universitas)) {
    throw new Error(envelope.message || 'Direktori kampus gagal dimuat. Coba lagi beberapa saat lagi.')
  }

  const universitas = envelope.data.universitas.map(parseCampus)
  if (universitas.some((item) => item === null)) throw new Error('Format data direktori kampus tidak sesuai.')
  return { ...envelope.data, universitas: universitas as CampusDirectoryItem[] }
}

export async function fetchCampusDirectory(signal?: AbortSignal): Promise<CampusDirectoryItem[]> {
  const firstPage = await fetchPage(1, signal)
  if (!Number.isInteger(firstPage.total_pages) || firstPage.total_pages < 1) throw new Error('Informasi halaman direktori kampus tidak valid.')

  const remainingPages = await Promise.all(
    Array.from({ length: firstPage.total_pages - 1 }, (_, index) => fetchPage(index + 2, signal)),
  )
  const allCampuses = [firstPage, ...remainingPages].flatMap(({ universitas }) => universitas)
  const unique = new Map(allCampuses.map((campus) => [campus.nama, campus]))
  return [...unique.values()].sort((first, second) => first.nama.localeCompare(second.nama, 'id'))
}
