import type { RiaSecCode } from './questions'

export type JenisKampus = 'PTN' | 'PTS'

export type ProdiKampus = {
  kampus: string
  prodi: string
  jurusanId: string
  jalur: 'SNBP' | 'SNBT'
  tahunKuota: number
  dayaTampung: number
  tahunPeminat: number
  peminat: number
  sumber: string
  provinsi?: string
  jenisKampus?: JenisKampus
}

export type MappingRIASECProdi = {
  jurusanId: string
  kategori: RiaSecCode[]
  alasan: Partial<Record<RiaSecCode, string>>
  sumber: string
}

// Isi hanya dengan data resmi yang menyertakan sumber dan tahun seleksi.
export const programStudi: ProdiKampus[] = []

// Mapping jurusan sengaja kosong sampai tersedia sumber yang bisa diverifikasi.
export const mappingRIASECProdi: MappingRIASECProdi[] = []
