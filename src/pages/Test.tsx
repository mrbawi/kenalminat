import { useState } from 'react'
import { useNavigate } from 'react-router'
import { questionSections, questions, riaSecLabels, type ExperienceAnswer, type Question, type QuestionAnswer, type RiaSecCode, type TestAnswers } from '../data/questions'
import { calculateResult, saveResult } from '../lib/scoring'
import { ActionLink } from '../components/ui/ActionLink'
import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SurfaceCard } from '../components/ui/SurfaceCard'
import styles from '../styles/app.module.css'

const interestScale = ['Sangat tidak tertarik', 'Tidak tertarik', 'Netral / ragu-ragu', 'Tertarik', 'Sangat tertarik']
const agreementScale = ['Sangat tidak sesuai', 'Tidak sesuai', 'Netral / ragu-ragu', 'Sesuai', 'Sangat sesuai']
const frequencyScale = ['Belum pernah', 'Pernah satu kali', 'Beberapa kali', 'Sering']

function answerIsComplete(question: Question, answer: QuestionAnswer | undefined): boolean {
  if (question.kind === 'experience') {
    if (typeof answer !== 'object' || answer === null || !('frequency' in answer)) return false
    return answer.frequency === 0 || (answer.enjoyment !== null && answer.repeat !== null)
  }
  if (question.kind === 'scenario') return typeof answer === 'object' && answer !== null && 'choice' in answer
  return typeof answer === 'number'
}

function LikertChoices({ value, labels, onChange, name }: { value: number | null; labels: string[]; onChange: (value: number) => void; name: string }) {
  return (
    <div className={styles.options} role="group" aria-label={name}>
      {labels.map((label, index) => {
        const score = index + (labels.length === 4 ? 0 : 1)
        return <button className={`${styles.option} ${value === score ? styles.selected : ''}`} key={score} type="button" aria-pressed={value === score} onClick={() => onChange(score)}>
          <span className={styles.optionKey}>{score}</span>{label}<span className={styles.check} aria-hidden="true">✓</span>
        </button>
      })}
    </div>
  )
}

export function Test() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<TestAnswers>({})
  const [previewArea, setPreviewArea] = useState<RiaSecCode>('R')
  const question = questions[step]
  const answer = answers[question.id]
  const section = questionSections.find(({ key }) => key === question.section)!

  function updateAnswer(id: number, value: QuestionAnswer) {
    setAnswers((current) => ({ ...current, [id]: value }))
  }

  function updateExperience(field: 'frequency' | 'enjoyment' | 'repeat', value: number) {
    const current = answers[question.id]
    const experience: ExperienceAnswer = typeof current === 'object' && current !== null && 'frequency' in current
      ? current
      : { frequency: 0, enjoyment: null, repeat: null }
    if (field === 'frequency') {
      const frequency = value as ExperienceAnswer['frequency']
      updateAnswer(question.id, { frequency, enjoyment: frequency === 0 ? null : experience.enjoyment, repeat: frequency === 0 ? null : experience.repeat })
      return
    }
    if (field === 'enjoyment') updateAnswer(question.id, { ...experience, enjoyment: value })
    else updateAnswer(question.id, { ...experience, repeat: value })
  }

  function continueTest() {
    if (!answerIsComplete(question, answer)) return
    if (step < questions.length - 1) {
      setStep((current) => current + 1)
      return
    }
    saveResult(calculateResult(answers))
    navigate('/hasil')
  }

  async function openPreviewResult() {
    if (!import.meta.env.DEV) return
    const { createDevelopmentPreview } = await import('../lib/devPreviewResults')
    navigate('/hasil', { state: { developmentPreview: createDevelopmentPreview(previewArea) } })
  }

  const experienceAnswer = typeof answer === 'object' && answer !== null && 'frequency' in answer ? answer : null
  const selectedScenario = typeof answer === 'object' && answer !== null && 'choice' in answer ? answer.choice : null

  return (
    <PageContainer width="narrow" className={styles.testFrame}>
      <section className={styles.page}>
        <ActionLink className={styles.backLink} to="/" variant="text">← Kembali ke beranda</ActionLink>
        <SurfaceCard className={styles.card} variant="plain">
          <div className={styles.topline}><span>TES MINAT · DRAF EKSPLORASI</span><span>{step + 1} / {questions.length}</span></div>
          <div className={styles.progress} aria-label={`Pertanyaan ${step + 1} dari ${questions.length}`}><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></div>
          <p className={styles.questionSection}>{section.title} · Butir {section.start}–{section.end}</p>
          <p className={styles.questionInstruction}>{section.instruction}</p>
          <SectionHeading eyebrow={`PERTANYAAN ${question.id}`} title={question.prompt} level="h1" />

          {question.kind === 'likert' && <LikertChoices
            value={typeof answer === 'number' ? answer : null}
            labels={question.scale === 'interest' ? interestScale : agreementScale}
            name="Pilih skor 1 sampai 5"
            onChange={(value) => updateAnswer(question.id, value)}
          />}

          {question.kind === 'scenario' && <div className={styles.options} role="group" aria-label="Pilih respons yang paling menggambarkan preferensimu">
            {question.options.map((option) => <button className={`${styles.option} ${selectedScenario === option.area ? styles.selected : ''}`} key={option.letter} type="button" aria-pressed={selectedScenario === option.area} onClick={() => updateAnswer(question.id, { choice: option.area })}>
              <span className={styles.optionKey}>{option.letter}</span>{option.label}<span className={styles.check} aria-hidden="true">✓</span>
            </button>)}
          </div>}

          {question.kind === 'experience' && <div className={styles.experienceFields}>
            <fieldset className={styles.experienceFieldset}>
              <legend>Seberapa sering kamu mengalaminya dalam enam bulan terakhir?</legend>
              <LikertChoices value={experienceAnswer?.frequency ?? null} labels={frequencyScale} name="Frekuensi pengalaman" onChange={(value) => updateExperience('frequency', value)} />
            </fieldset>
            {experienceAnswer && experienceAnswer.frequency > 0 && <>
              <fieldset className={styles.experienceFieldset}>
                <legend>Jika pernah, seberapa kamu menikmati kegiatan tersebut?</legend>
                <LikertChoices value={experienceAnswer.enjoyment} labels={agreementScale} name="Tingkat menikmati kegiatan" onChange={(value) => updateExperience('enjoyment', value)} />
              </fieldset>
              <fieldset className={styles.experienceFieldset}>
                <legend>Apakah kamu ingin melakukannya kembali?</legend>
                <LikertChoices value={experienceAnswer.repeat} labels={agreementScale} name="Keinginan mengulang kegiatan" onChange={(value) => updateExperience('repeat', value)} />
              </fieldset>
            </>}
          </div>}

          <div className={styles.controls}>
            <button className={styles.previous} type="button" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}>← Sebelumnya</button>
            <button className={styles.next} type="button" disabled={!answerIsComplete(question, answer)} onClick={continueTest}>{step === questions.length - 1 ? 'Lihat hasil' : 'Lanjut'} <span aria-hidden="true">→</span></button>
          </div>
        </SurfaceCard>
        {import.meta.env.DEV && <aside className={styles.devPreviewPanel} aria-label="Pratinjau hasil untuk pengembangan">
          <div>
            <strong>Mode pengembangan</strong>
            <p>Buka hasil contoh tanpa mengisi tes. Skor RIASEC dibuat melalui kalkulasi hasil yang sama.</p>
          </div>
          <label htmlFor="dev-preview-area">Kategori dominan
            <select id="dev-preview-area" value={previewArea} onChange={(event) => setPreviewArea(event.target.value as RiaSecCode)}>
              {['R', 'I', 'A', 'S', 'E', 'C'].map((area) => <option key={area} value={area}>{riaSecLabels[area as RiaSecCode]}</option>)}
            </select>
          </label>
          <button type="button" onClick={openPreviewResult}>Preview Hasil Tes</button>
        </aside>}
        <p className={styles.privacy}>Jawaban dan hasil disimpan di perangkat ini setelah kamu menyelesaikan tes. Instrumen ini masih draf eksplorasi, bukan diagnosis atau tes bakat yang tervalidasi.</p>
      </section>
    </PageContainer>
  )
}
