import { useEffect, useMemo, useState } from 'react'
import {
  mappingRIASECProdi,
  programStudi,
  type ProdiKampus,
} from '../data/kampus'
import { recommendProgramStudi, filterProgramStudi, formatCompetitionRatio, programKey, type CampusFilters } from '../lib/campus'
import { readResult } from '../lib/scoring'
import { ActionLink } from '../components/ui/ActionLink'
import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SurfaceCard } from '../components/ui/SurfaceCard'
import styles from '../styles/app.module.css'

type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; programs: ProdiKampus[] }
  | { status: 'error'; message: string }

const favoriteStorageKey = 'arahminat-campus-favorites-v1'

const initialFilters: CampusFilters = {
  query: '',
  kampus: '',
  provinsi: '',
  jenisKampus: '',
  jalur: '',
  tahunKuota: null,
  tahunPeminat: null,
  prodi: '',
}

function readFavorites(): string[] {
  try {
    const saved: unknown = window.localStorage.getItem(favoriteStorageKey)
    if (typeof saved !== 'string') return []
    const parsed: unknown = JSON.parse(saved)
    return Array.isArray(parsed) && parsed.every((value): value is string => typeof value === 'string') ? parsed : []
  } catch {
    return []
  }
}

function formatCount(value: number): string {
  return value.toLocaleString('id-ID')
}

function CampusDetails({ program, onClose }: { program: ProdiKampus; onClose: () => void }) {
  const ratio = formatCompetitionRatio(program)
  const capacityWidth = program.peminat > 0 ? Math.min(100, (program.dayaTampung / program.peminat) * 100) : 0

  return (
    <div className={styles.campusOverlay} role="presentation" onClick={onClose}>
      <section className={styles.campusDialog} role="dialog" aria-modal="true" aria-labelledby="campus-detail-title" onClick={(event) => event.stopPropagation()}>
        <button className={styles.dialogClose} type="button" onClick={onClose} aria-label="Tutup detail">×</button>
        <p className={styles.campusEyebrow}>{program.kampus} · {program.jalur}</p>
        <h2 id="campus-detail-title">{program.prodi}</h2>
        <dl className={styles.detailGrid}>
          <div><dt>Daya tampung</dt><dd>{formatCount(program.dayaTampung)} kursi · kuota {program.tahunKuota}</dd></div>
          <div><dt>Jumlah peminat</dt><dd>{formatCount(program.peminat)} orang · data {program.tahunPeminat}</dd></div>
          <div><dt>Rasio peminat per kursi</dt><dd>{ratio}</dd></div>
          {program.provinsi && <div><dt>Lokasi</dt><dd>{program.provinsi}</dd></div>}
          {program.jenisKampus && <div><dt>Jenis kampus</dt><dd>{program.jenisKampus}</dd></div>}
        </dl>
        {program.tahunKuota === program.tahunPeminat && program.dayaTampung > 0 && (
          <div className={styles.capacityChart} aria-label="Perbandingan daya tampung dan peminat">
            <div><span>Daya tampung</span><strong>{formatCount(program.dayaTampung)}</strong><i><b style={{ width: `${capacityWidth}%` }} /></i></div>
            <div><span>Peminat</span><strong>{formatCount(program.peminat)}</strong><i><b style={{ width: '100%' }} /></i></div>
          </div>
        )}
        <p className={styles.ratioNote}>Rasio ini hanya membandingkan data yang tersedia. Ini bukan probabilitas atau jaminan diterima.</p>
        <a className={styles.sourceLink} href={program.sumber} target="_blank" rel="noreferrer">Buka sumber data ↗</a>
      </section>
    </div>
  )
}

function ComparisonPanel({ programs, onRemove, onClose }: { programs: ProdiKampus[]; onRemove: (key: string) => void; onClose: () => void }) {
  return (
    <div className={styles.campusOverlay} role="presentation" onClick={onClose}>
      <section className={`${styles.campusDialog} ${styles.comparisonDialog}`} role="dialog" aria-modal="true" aria-labelledby="comparison-title" onClick={(event) => event.stopPropagation()}>
        <button className={styles.dialogClose} type="button" onClick={onClose} aria-label="Tutup perbandingan">×</button>
        <SectionHeading title="Bandingkan program studi" description={`Kamu memilih ${programs.length} dari maksimal 3 program studi.`} headingId="comparison-title" />
        <div className={styles.comparisonTableWrap}>
          <table className={styles.comparisonTable}>
            <thead><tr><th>Informasi</th>{programs.map((program) => <th key={programKey(program)}>{program.prodi}<small>{program.kampus}</small><button type="button" onClick={() => onRemove(programKey(program))}>Hapus</button></th>)}</tr></thead>
            <tbody>
              <tr><th>Jalur</th>{programs.map((program) => <td key={programKey(program)}>{program.jalur}</td>)}</tr>
              <tr><th>Tahun kuota</th>{programs.map((program) => <td key={programKey(program)}>{program.tahunKuota}</td>)}</tr>
              <tr><th>Daya tampung</th>{programs.map((program) => <td key={programKey(program)}>{formatCount(program.dayaTampung)}</td>)}</tr>
              <tr><th>Peminat (tahun)</th>{programs.map((program) => <td key={programKey(program)}>{formatCount(program.peminat)} ({program.tahunPeminat})</td>)}</tr>
              <tr><th>Peminat per kursi</th>{programs.map((program) => <td key={programKey(program)}>{formatCompetitionRatio(program)}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <p className={styles.ratioNote}>Rasio hanya dihitung saat tahun data peminat dan tahun kuota sama. Nilainya bukan peluang pasti diterima.</p>
      </section>
    </div>
  )
}

export function Campus() {
  const [catalog, setCatalog] = useState<CatalogState>({ status: 'loading' })
  const [filters, setFilters] = useState<CampusFilters>(initialFilters)
  const [favorites, setFavorites] = useState<string[]>(readFavorites)
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [comparedKeys, setComparedKeys] = useState<string[]>([])
  const [showComparison, setShowComparison] = useState(false)
  const [selectedProgram, setSelectedProgram] = useState<ProdiKampus | null>(null)
  const [notice, setNotice] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    try {
      setCatalog({ status: 'ready', programs: programStudi })
    } catch {
      setCatalog({ status: 'error', message: 'Data kampus gagal dibaca. Coba muat ulang daftar.' })
    }
  }, [retryCount])

  let testResult = null
  try {
    testResult = readResult()
  } catch {
    testResult = null
  }

  const programs = catalog.status === 'ready' ? catalog.programs : []
  const campuses = useMemo(() => [...new Set(programs.map(({ kampus }) => kampus))].sort(), [programs])
  const provinces = useMemo(() => [...new Set(programs.flatMap(({ provinsi }) => provinsi ? [provinsi] : []))].sort(), [programs])
  const years = useMemo(() => [...new Set(programs.map(({ tahunKuota }) => tahunKuota))].sort((a, b) => b - a), [programs])
  const applicantYears = useMemo(() => [...new Set(programs.map(({ tahunPeminat }) => tahunPeminat))].sort((a, b) => b - a), [programs])
  const visiblePrograms = useMemo(() => {
    const filtered = filterProgramStudi(programs, filters)
    return favoritesOnly ? filtered.filter((program) => favorites.includes(programKey(program))) : filtered
  }, [programs, filters, favoritesOnly, favorites])
  const selectedForComparison = programs.filter((program) => comparedKeys.includes(programKey(program)))
  const recommendations = recommendProgramStudi(programs, testResult, mappingRIASECProdi)
  const campusCount = new Set(programs.map(({ kampus }) => kampus)).size

  function updateFilter<Key extends keyof CampusFilters>(key: Key, value: CampusFilters[Key]) {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  function resetFilters() {
    setFilters(initialFilters)
    setFavoritesOnly(false)
  }

  function toggleFavorite(program: ProdiKampus) {
    const key = programKey(program)
    const next = favorites.includes(key) ? favorites.filter((item) => item !== key) : [...favorites, key]
    setFavorites(next)
    try {
      window.localStorage.setItem(favoriteStorageKey, JSON.stringify(next))
      setNotice('')
    } catch {
      setNotice('Favorit tidak bisa disimpan di browser ini.')
    }
  }

  function toggleComparison(program: ProdiKampus) {
    const key = programKey(program)
    if (comparedKeys.includes(key)) {
      setComparedKeys((current) => current.filter((item) => item !== key))
      return
    }
    if (comparedKeys.length >= 3) {
      setNotice('Perbandingan maksimal berisi 3 program studi.')
      return
    }
    setComparedKeys((current) => [...current, key])
    setNotice('')
  }

  return (
    <PageContainer width="wide" className={styles.campusFrame}>
      <div className={styles.campusPage}>
        <section className={styles.campusHero}>
          <SectionHeading
            eyebrow="PETA PILIHAN KULIAHMU"
            level="h1"
            title="Temukan kampus dan jurusan impianmu"
            description="Cari program studi, cek data seleksinya, lalu bandingkan pilihanmu sebelum menentukan langkah berikutnya."
          />
          {catalog.status === 'ready' && programs.length > 0 && <div className={styles.campusStats}><strong>{formatCount(campusCount)} kampus</strong><strong>{formatCount(programs.length)} program studi</strong></div>}
          <div className={styles.searchField}><label htmlFor="campus-search">Cari kampus atau program studi</label><input id="campus-search" value={filters.query} onChange={(event) => updateFilter('query', event.target.value)} placeholder="Contoh: Universitas atau Informatika" /></div>
          <SurfaceCard className={styles.recommendationNotice} variant="plain">
            <div><strong>Rekomendasi dari hasil tes</strong><p>{!testResult ? 'Selesaikan tes minat untuk melihat rekomendasi yang relevan.' : mappingRIASECProdi.length === 0 ? 'Skor RIASEC sudah tersedia dari tes, tetapi mapping yang bersumber untuk program studi belum tersedia. Rekomendasi belum ditampilkan.' : recommendations.length > 0 ? `${recommendations.length} program studi cocok dengan mapping minat yang tersedia.` : 'Belum ada program studi yang cocok dengan mapping dan hasil tes yang tersedia.'}</p></div>
            {!testResult && <ActionLink to="/tes" variant="text">Mulai tes →</ActionLink>}
          </SurfaceCard>
          {recommendations.length > 0 && <section className={styles.recommendationSection} aria-labelledby="campus-recommendations-title">
            <h2 id="campus-recommendations-title">Program studi yang bisa kamu telusuri</h2>
            <div className={styles.recommendationList}>{recommendations.slice(0, 5).map(({ program, alasan, score }) => <article className={styles.recommendationCard} key={programKey(program)}>
              <div><p>{program.kampus} | {program.jalur}</p><h3>{program.prodi}</h3></div>
              <strong className={styles.recommendationMatch}>Rata-rata dimensi terkait {score.toLocaleString('id-ID', { maximumFractionDigits: 1 })} / 5</strong>
              <p className={styles.recommendationReason}>{alasan}</p>
              <button type="button" onClick={() => setSelectedProgram(program)}>Lihat data program</button>
            </article>)}</div>
            <p className={styles.recommendationCaveat}>Kecocokan minat bukan jaminan keberhasilan akademik atau kepastian diterima.</p>
          </section>}
        </section>

        <SurfaceCard className={styles.filterPanel} variant="plain">
          <div className={styles.filterGrid}>
            <label>Kampus<select value={filters.kampus} onChange={(event) => updateFilter('kampus', event.target.value)} disabled={campuses.length === 0}><option value="">Semua kampus</option>{campuses.map((campus) => <option key={campus} value={campus}>{campus}</option>)}</select></label>
            <label>Provinsi<select value={filters.provinsi} onChange={(event) => updateFilter('provinsi', event.target.value)} disabled={provinces.length === 0}><option value="">Semua lokasi</option>{provinces.map((province) => <option key={province} value={province}>{province}</option>)}</select></label>
            <label>Jenis kampus<select value={filters.jenisKampus} onChange={(event) => updateFilter('jenisKampus', event.target.value as CampusFilters['jenisKampus'])} disabled={!programs.some(({ jenisKampus }) => jenisKampus)}><option value="">PTN dan PTS</option><option value="PTN">PTN</option><option value="PTS">PTS</option></select></label>
            <label>Jalur seleksi<select value={filters.jalur} onChange={(event) => updateFilter('jalur', event.target.value as CampusFilters['jalur'])}><option value="">Semua jalur</option><option value="SNBP">SNBP</option><option value="SNBT">SNBT</option></select></label>
            <label>Tahun kuota<select value={filters.tahunKuota ?? ''} onChange={(event) => updateFilter('tahunKuota', event.target.value ? Number(event.target.value) : null)} disabled={years.length === 0}><option value="">Semua tahun</option>{years.map((year) => <option key={year} value={year}>{year}</option>)}</select></label>
            <label>Tahun data peminat<select value={filters.tahunPeminat ?? ''} onChange={(event) => updateFilter('tahunPeminat', event.target.value ? Number(event.target.value) : null)} disabled={applicantYears.length === 0}><option value="">Semua tahun</option>{applicantYears.map((year) => <option key={year} value={year}>{year}</option>)}</select></label>
            <label>Program studi<input value={filters.prodi} onChange={(event) => updateFilter('prodi', event.target.value)} placeholder="Cari nama prodi" /></label>
          </div>
          <div className={styles.filterActions}><label className={styles.favoriteFilter}><input type="checkbox" checked={favoritesOnly} onChange={(event) => setFavoritesOnly(event.target.checked)} /> Tampilkan favorit saja ({favorites.length})</label><button type="button" className={styles.resetButton} onClick={resetFilters}>Reset filter</button></div>
          {notice && <p className={styles.campusNotice} role="status">{notice}</p>}
        </SurfaceCard>

        <section className={styles.programSection}>
          <div className={styles.programHeading}><SectionHeading title="Program studi" description={catalog.status === 'ready' ? `${visiblePrograms.length} hasil sesuai filter` : 'Daftar program studi akan tampil di sini.'} /><button type="button" className={styles.resetButton} onClick={resetFilters}>Bersihkan pencarian</button></div>
          {catalog.status === 'loading' && <SurfaceCard className={styles.catalogState} variant="plain"><span className={styles.loadingSpinner} aria-hidden="true" />Menyiapkan daftar kampus…</SurfaceCard>}
          {catalog.status === 'error' && <SurfaceCard className={styles.catalogState} variant="plain"><p>{catalog.message}</p><button type="button" className={styles.resetButton} onClick={() => setRetryCount((count) => count + 1)}>Coba lagi</button></SurfaceCard>}
          {catalog.status === 'ready' && programs.length === 0 && <SurfaceCard className={styles.catalogState} variant="plain"><h3>Data kampus belum tersedia</h3><p>Belum ada dataset resmi program studi yang dimasukkan. Kami tidak menampilkan angka contoh sebagai data seleksi.</p><p>Data dapat ditambahkan ke <code>src/data/kampus.ts</code> beserta jalur, tahun, dan tautan sumbernya.</p></SurfaceCard>}
          {catalog.status === 'ready' && programs.length > 0 && visiblePrograms.length === 0 && <SurfaceCard className={styles.catalogState} variant="plain"><h3>Belum ada hasil yang cocok</h3><p>Ubah kata pencarian atau filter, atau tampilkan semua program studi lagi.</p><button type="button" className={styles.resetButton} onClick={resetFilters}>Reset semua filter</button></SurfaceCard>}
          {catalog.status === 'ready' && visiblePrograms.length > 0 && <div className={styles.programList}>{visiblePrograms.map((program) => {
            const key = programKey(program)
            const isFavorite = favorites.includes(key)
            const isCompared = comparedKeys.includes(key)
            const compareDisabled = !isCompared && comparedKeys.length >= 3
            return <SurfaceCard as="article" className={styles.programCard} variant="plain" key={key}>
              <div className={styles.programIdentity}><p>{program.kampus} {program.jenisKampus && <span>{program.jenisKampus}</span>}</p><h3>{program.prodi}</h3><span>{program.jalur} · Kuota {program.tahunKuota}</span></div>
              <div className={styles.programMetric}><span>Daya tampung</span><strong>{formatCount(program.dayaTampung)}</strong></div>
              <div className={styles.programMetric}><span>Peminat · {program.tahunPeminat}</span><strong>{formatCount(program.peminat)}</strong></div>
              <div className={styles.programRatio}><span>Rasio</span><strong>{formatCompetitionRatio(program)}</strong></div>
              <div className={styles.programActions}>
                <button type="button" onClick={() => setSelectedProgram(program)}>Lihat detail</button>
                <button type="button" onClick={() => toggleComparison(program)} disabled={compareDisabled}>{isCompared ? 'Dipilih' : 'Bandingkan'}</button>
                <button type="button" onClick={() => toggleFavorite(program)} aria-pressed={isFavorite}>{isFavorite ? 'Tersimpan' : 'Simpan favorit'}</button>
              </div>
            </SurfaceCard>
          })}</div>}
        </section>

        {selectedForComparison.length > 0 && <div className={styles.compareDock}><span>{selectedForComparison.length} / 3 prodi dipilih</span><button type="button" onClick={() => setShowComparison(true)}>Bandingkan pilihan</button><button type="button" onClick={() => setComparedKeys([])}>Kosongkan</button></div>}
        {selectedProgram && <CampusDetails program={selectedProgram} onClose={() => setSelectedProgram(null)} />}
        {showComparison && selectedForComparison.length > 0 && <ComparisonPanel programs={selectedForComparison} onRemove={(key) => setComparedKeys((current) => current.filter((item) => item !== key))} onClose={() => setShowComparison(false)} />}
        <p className={styles.dataDisclaimer}>Data seleksi dapat berasal dari tahun yang berbeda. Rasio hanya dihitung jika tahun kuota dan tahun peminat sama, dan tidak bisa dianggap sebagai peluang pasti diterima.</p>
      </div>
    </PageContainer>
  )
}
