import { Navigate } from 'react-router'
import { questions, questionSections, riaSecLabels, riaSecOrder, type ExperienceAnswer, type RiaSecCode, type ScenarioQuestion } from '../data/questions'
import { readResult } from '../lib/scoring'
import { ActionLink } from '../components/ui/ActionLink'
import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SurfaceCard } from '../components/ui/SurfaceCard'
import styles from '../styles/app.module.css'

function formatScore(score: number): string {
  return `${score.toLocaleString('id-ID', { maximumFractionDigits: 2 })} / 5`
}

export function Result() {
  const result = readResult()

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
      <div className={styles.page}>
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
