import styles from '../../styles/app.module.css'
import { SurfaceCard } from '../ui/SurfaceCard'
import { SectionHeading } from '../ui/SectionHeading'

const steps = [
  { title: 'Jawab 100 butir', description: 'Jawab enam bagian tentang minat aktivitas, eksplorasi, skenario, preferensi belajar, pengalaman, dan nilai pribadi.' },
  { title: 'Tinjau ringkasanmu', description: 'Skor aktivitas RIASEC dihitung terpisah dari jawaban bagian lainnya.' },
  { title: 'Pakai untuk eksplorasi', description: 'Jadikan hasil sebagai bahan refleksi dan diskusi, bukan keputusan mutlak tentang jurusan atau pekerjaan.' },
] as const

export function HowItWorks() {
  return (
    <div className={styles.howRoot}><section className={styles.section}>
      <SectionHeading title="Cara kerjanya" />
      <div className={styles.grid}>
        {steps.map((step, index) => <SurfaceCard as="article" variant="raised" className={styles.card} key={step.title}><h3><span>{index + 1}.</span> {step.title}</h3><p>{step.description}</p></SurfaceCard>)}
      </div>
    </section></div>
  )
}
