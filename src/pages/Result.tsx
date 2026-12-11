import { Navigate } from 'react-router'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { questions, questionSections, riaSecLabels, riaSecOrder, type ExperienceAnswer, type RiaSecCode, type ScenarioQuestion } from '../data/questions'
import { readResult } from '../lib/scoring'
import type { DevelopmentPreview } from '../lib/devPreviewResults'
import { recommendMajors } from '../lib/majorRecommendations'
import { findCampusRecommendations, type PddiktiCampusRecommendation } from '../lib/pddiktiRecommendations'
import { ActionLink } from '../components/ui/ActionLink'
import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SurfaceCard } from '../components/ui/SurfaceCard'
import styles from '../styles/app.module.css'

function formatScore(score: number): string {
  return `${score.toLocaleString('id-ID', { maximumFractionDigits: 2 })} / 5`
}

type CampusSuggestionState =
  | { status: 'loading' }
  | { status: 'ready'; campuses: PddiktiCampusRecommendation[] }
  | { status: 'error'; message: string }

export function Result() {
  const location = useLocation()
  const resultRef = useRef<HTMLDivElement>(null)
  const [storedResult] = useState(readResult)
  const developmentPreview = import.meta.env.DEV
    ? (location.state as { developmentPreview?: DevelopmentPreview } | null)?.developmentPreview
    : undefined
  const result = developmentPreview?.result ?? storedResult
  const majorRecommendations = useMemo(() => result ? recommendMajors(result.scores).slice(0, 3) : [], [result])
  const [retryKey, setRetryKey] = useState(0)
  const [campusSuggestions, setCampusSuggestions] = useState<Record<string, CampusSuggestionState>>({})
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState('')

  useEffect(() => {
    if (majorRecommendations.length === 0) return
    const controller = new AbortController()
    Promise.all(majorRecommendations.map(async (major) => {
      try {
        const campuses = await findCampusRecommendations(major.queryPddikti, controller.signal)
        return [major.id, { status: 'ready', campuses }] as const
      } catch (error) {
        return [major.id, { status: 'error', message: error instanceof Error ? error.message : 'Data kampus belum dapat dimuat.' }] as const
      }
    })).then((entries) => {
      if (!controller.signal.aborted) setCampusSuggestions(Object.fromEntries(entries))
    })
    return () => controller.abort()
  }, [majorRecommendations, retryKey])

  function retryCampusSuggestions() {
    setCampusSuggestions(Object.fromEntries(majorRecommendations.map(({ id }) => [id, { status: 'loading' as const }])))
    setRetryKey((key) => key + 1)
  }

  async function downloadResult() {
    if (!resultRef.current || isDownloading) return
    setIsDownloading(true)
    setDownloadError('')

    try {
      const { default: html2pdf } = await import('html2pdf.js')
      const date = new Intl.DateTimeFormat('sv-SE').format(new Date())
      await html2pdf()
        .set({
          margin: [10, 10, 12, 10],
          filename: `hasil-eksplorasi-minat-${date}.pdf`,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollY: 0 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(resultRef.current)
        .save()
    } catch {
      setDownloadError('PDF belum berhasil dibuat. Coba unduh sekali lagi.')
    } finally {
      setIsDownloading(false)
    }
  }

  if (!result) return <Navigate to="/tes" replace />

  const rankedAreas = riaSecOrder.map((area) => ({ area, score: result.scores[area] })).sort((a, b) => b.score - a.score)
  const scenarioCounts: Record<RiaSecCode, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }
  for (let id = 49; id <= 60; id += 1) {
    const answer = result.answers[id]
    if (typeof answer === 'object' && answer !== null && 'choice' in answer) scenarioCounts[answer.choice] += 1
  }

  const exploration = questions.filter((question) => question.section === 'exploration').map((question) => ({
    prompt: question.prompt,
    score: result.answers[question.id] as number,
  }))
  const scenarioResponses = questions.filter((question): question is ScenarioQuestion => question.kind === 'scenario').map((question) => {
    const selected = result.answers[question.id]
    const choice = typeof selected === 'object' && selected !== null && 'choice' in selected ? selected.choice : null
    return { id: question.id, prompt: question.prompt, selected: question.options.find((option) => option.area === choice) }
  })
  const learning = questions.filter((question) => question.section === 'learning').map((question) => ({
    prompt: question.prompt,
    score: result.answers[question.id] as number,
  }))
  const experiences = questions.filter((question) => question.section === 'experience').map((question) => ({
    prompt: question.prompt,
    answer: result.answers[question.id] as ExperienceAnswer,
  }))
  const values = questions.filter((question) => question.section === 'values').map((question) => ({
    id: question.id,
    prompt: question.prompt,
    score: result.answers[question.id] as number,
  })).sort((a, b) => b.score - a.score)
  const experienced = experiences.filter(({ answer }) => answer.frequency > 0)
  const averageEnjoyment = experienced.length ? experienced.reduce((sum, item) => sum + (item.answer.enjoyment ?? 0), 0) / experienced.length : null
  const averageRepeat = experienced.length ? experienced.reduce((sum, item) => sum + (item.answer.repeat ?? 0), 0) / experienced.length : null
  const sectionTitle = (key: (typeof questionSections)[number]['key']) => questionSections.find((section) => section.key === key)?.title

  return (
    <PageContainer width="wide" className={styles.resultFrame}>
      <div ref={resultRef} className={`${styles.page} ${styles.pdfExport} ${isDownloading ? styles.pdfExporting : ''}`}>
        <div className={styles.downloadToolbar} data-html2canvas-ignore="true">
          <button type="button" onClick={downloadResult} disabled={isDownloading}>
            {isDownloading ? 'Menyiapkan PDF…' : 'Unduh hasil PDF'}
          </button>
          {downloadError && <p role="status">{downloadError}</p>}
        </div>
        {developmentPreview && <aside className={styles.devPreviewBanner}>
          <span>Preview development</span>
          <div><strong>{developmentPreview.userName}</strong><p>Dominan: {riaSecLabels[developmentPreview.dominantArea]}</p><p>{developmentPreview.description}</p></div>
        </aside>}
        <SectionHeading
          className={styles.resultHeading}
          level="h1"
          title={<>Ini <span className={styles.resultHighlight}>hasil</span> eksplorasi minatmu</>}
          description="Gunakan jawaban ini untuk mengenali hal yang menarik bagimu dan menentukan bidang yang ingin kamu coba lebih lanjut."
        />

        <section className={styles.resultSection} aria-labelledby="riasec-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="riasec-title" className={styles.resultSectionTitle}>Minat aktivitas RIASEC</h2>
            <p className={styles.resultIntro}>Skor adalah rata-rata dari enam jawaban aktivitas untuk tiap dimensi, pada rentang 1–5. Urutan ini hanya merangkum jawabanmu dan belum memakai norma atau batas kategori.</p>
            <div className={styles.riaSecSummary}>{rankedAreas.slice(0, 3).map(({ area, score }, index) => <div className={styles.riaSecSummaryItem} key={area}><span>{index + 1}</span><strong>{area}</strong><p>{riaSecLabels[area]}</p><b>{formatScore(score)}</b></div>)}</div>
            <div className={styles.chartHeading}>
              <h3 className={styles.resultSectionTitle}>Semua dimensi</h3>
              <span className={styles.chartLegend}><i aria-hidden="true" /> Rata-rata jawaban</span>
            </div>
            <div className={styles.chart} role="img" aria-label="Grafik rata-rata enam dimensi minat RIASEC">
              <div className={styles.axisLabels} aria-hidden="true"><span>5</span><span>4</span><span>3</span><span>2</span><span>1</span></div>
              <div className={styles.bars}>
                {riaSecOrder.map((area) => {
                  const score = result.scores[area]
                  return <div className={styles.barColumn} key={area}><strong>{score.toLocaleString('id-ID', { maximumFractionDigits: 1 })}</strong><div className={styles.barTrack}><span className={styles.barFill} style={{ height: `${(score / 5) * 100}%` }} /></div><span className={styles.barLabel}>{area}<small>{riaSecLabels[area].split(' (')[0]}</small></span></div>
                })}
              </div>
            </div>
          </SurfaceCard>
        </section>

        <section className={styles.resultSection} data-pdf-recommendations aria-labelledby="major-recommendations-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="major-recommendations-title" className={styles.resultSectionTitle}>Jurusan untuk kamu telusuri</h2>
            <p className={styles.resultIntro}>Urutan ini membandingkan rata-rata skor pada dimensi RIASEC yang dipetakan ke aktivitas tiap bidang. Alasan di bawah menunjukkan hubungan aktivitas bidang dengan jawaban tesmu; skor ini bukan probabilitas keberhasilan.</p>
            <div className={styles.majorRecommendationList}>{majorRecommendations.map((major, index) => {
              const campusState = campusSuggestions[major.id]
              return <article className={styles.majorRecommendationCard} key={major.id}>
                <div className={styles.majorRecommendationHeader}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{major.nama}</h3><p>{major.bidang}</p></div>
                  <strong>{formatScore(major.score)}<small> rata-rata dimensi terkait</small></strong>
                </div>
                <div className={styles.majorRelatedScores}>{major.relatedScores.map(({ area, score }) => <span key={area}><b>{area}</b> {score.toLocaleString('id-ID', { maximumFractionDigits: 1 })}/5</span>)}</div>
                <ul className={styles.majorReasons}>{major.relatedScores.map(({ area, score, alasan }) => <li key={area}><strong>{riaSecLabels[area]} ({score.toLocaleString('id-ID', { maximumFractionDigits: 1 })}/5):</strong> {alasan}</li>)}</ul>
                <div className={styles.majorCampusSuggestions}>
                  <h4>Saran kampus berdasarkan akreditasi prodi</h4>
                  <p className={styles.campusSuggestionNote}>Diurutkan dari status akreditasi tertinggi di tiga hasil pencarian PDDikti yang diperiksa untuk prodi ini. Ini bukan ranking keseluruhan kampus.</p>
                  {!campusState || campusState.status === 'loading' ? <p role="status">Mencari program studi dan memeriksa akreditasinya…</p> : campusState.status === 'error' ? <><p role="status">{campusState.message}</p><button className={styles.campusRetryButton} type="button" onClick={retryCampusSuggestions}>Coba lagi</button></> : campusState.campuses.length === 0 ? <p role="status">Belum ada status akreditasi prodi yang dapat dipastikan dari hasil pencarian ini.</p> : <ol>{campusState.campuses.map((campus) => <li key={`${campus.kampus}-${campus.namaProdi}-${campus.jenjang}`}><div><strong>{campus.kampus}</strong><span>{campus.namaProdi}{campus.jenjang ? ` · ${campus.jenjang}` : ''}</span></div><b>{campus.akreditasi}</b></li>)}</ol>}
                  <a href="https://pddikti.kemdiktisaintek.go.id/" target="_blank" rel="noreferrer">Periksa data di PDDikti ↗</a>
                </div>
              </article>
            })}</div>
            <p className={styles.campusSuggestionNote}>Pemetaan jurusan ini adalah rancangan awal untuk eksplorasi, bukan hasil validasi psikometrik. Cek kurikulum, biaya, lokasi, dan persyaratan masuk sebelum memilih.</p>
          </SurfaceCard>
        </section>

        <section className={styles.resultSection} aria-labelledby="exploration-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="exploration-title" className={styles.resultSectionTitle}>{sectionTitle('exploration')}</h2>
            <p className={styles.resultIntro}>Ketertarikan pada bidang yang ingin kamu coba. Skor bagian ini tidak dicampur ke RIASEC.</p>
            <div className={styles.responseList}>{exploration.map(({ prompt, score }, index) => <div className={styles.responseRow} key={prompt}><span>{index + 37}</span><p>{prompt}</p><strong>{formatScore(score)}</strong></div>)}</div>
          </SurfaceCard>
        </section>

        <section className={styles.resultSection} aria-labelledby="scenario-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="scenario-title" className={styles.resultSectionTitle}>{sectionTitle('scenario')}</h2>
            <p className={styles.resultIntro}>Pilihan situasional ditampilkan terpisah. Ini preferensi respons, bukan skor kemampuan dan tidak digabung ke skor RIASEC.</p>
            <div className={styles.scenarioSummary}>{riaSecOrder.map((area) => <div key={area}><strong>{area}</strong><span>{riaSecLabels[area]}</span><b>{scenarioCounts[area]} dari 12 pilihan</b></div>)}</div>
            <div className={styles.responseList}>{scenarioResponses.map(({ id, prompt, selected }) => <div className={styles.responseRow} key={id}><span>{id}</span><p>{prompt}<small>{selected ? `${selected.letter}. ${selected.label}` : 'Belum dijawab'}</small></p></div>)}</div>
          </SurfaceCard>
        </section>

        <section className={styles.resultSection} aria-labelledby="learning-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="learning-title" className={styles.resultSectionTitle}>{sectionTitle('learning')}</h2>
            <p className={styles.resultIntro}>Ini preferensi konteks belajar yang kamu laporkan, bukan gaya belajar tetap atau batas kemampuan.</p>
            <div className={styles.responseList}>{learning.map(({ prompt, score }, index) => <div className={styles.responseRow} key={prompt}><span>{index + 61}</span><p>{prompt}</p><strong>{formatScore(score)}</strong></div>)}</div>
          </SurfaceCard>
        </section>

        <section className={styles.resultSection} aria-labelledby="experience-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="experience-title" className={styles.resultSectionTitle}>{sectionTitle('experience')}</h2>
            <p className={styles.resultIntro}>Frekuensi, kenikmatan, dan keinginan mengulang dilaporkan terpisah. Belum pernah mendapat kesempatan bukan berarti tidak berminat.</p>
            <div className={styles.experienceSummary}>
              <div><span>Belum pernah</span><strong>{experiences.filter(({ answer }) => answer.frequency === 0).length} kegiatan</strong></div>
              <div><span>Rata-rata menikmati</span><strong>{averageEnjoyment === null ? 'Belum ada data' : formatScore(averageEnjoyment)}</strong></div>
              <div><span>Rata-rata ingin mengulang</span><strong>{averageRepeat === null ? 'Belum ada data' : formatScore(averageRepeat)}</strong></div>
            </div>
            <div className={styles.responseList}>{experiences.map(({ prompt, answer }, index) => <div className={styles.responseRow} key={prompt}><span>{index + 73}</span><p>{prompt}<small>Frekuensi: {['Belum pernah', 'Pernah satu kali', 'Beberapa kali', 'Sering'][answer.frequency]}{answer.frequency > 0 ? ` · Menikmati: ${answer.enjoyment}/5 · Ingin mengulang: ${answer.repeat}/5` : ''}</small></p><strong>{answer.frequency}/3</strong></div>)}</div>
          </SurfaceCard>
        </section>

        <section className={styles.resultSection} aria-labelledby="values-title">
          <SurfaceCard className={styles.resultPanel} variant="plain">
            <h2 id="values-title" className={styles.resultSectionTitle}>{sectionTitle('values')}</h2>
            <p className={styles.resultIntro}>Pernyataan yang paling sesuai dengan jawabanmu ditampilkan lebih dulu. Ini nilai dan pendorong yang kamu anggap penting, bukan rekomendasi keputusan akhir.</p>
            <div className={styles.responseList}>{values.map(({ id, prompt, score }) => <div className={styles.responseRow} key={prompt}><span>{id}</span><p>{prompt}</p><strong>{formatScore(score)}</strong></div>)}</div>
          </SurfaceCard>
        </section>

        <SurfaceCard className={styles.resultDisclaimer} variant="plain">
          <strong>Tentang hasil ini</strong>
          <p>Bank pertanyaan ini masih berupa draf dan belum memiliki bukti validitas, reliabilitas, norma, atau titik potong. Hasilnya untuk refleksi dan eksplorasi minat saja, bukan diagnosis, ukuran bakat atau kemampuan, maupun penentu jurusan dan pekerjaan.</p>
        </SurfaceCard>

        <div className={styles.resultActions}>
          <ActionLink to="/tes">Ulangi tes <span aria-hidden="true">↻</span></ActionLink>
          <p>Diskusikan hasil ini dengan orang dewasa tepercaya atau guru BK saat mengeksplorasi pilihan pendidikan.</p>
        </div>
      </div>
    </PageContainer>
  )
}
