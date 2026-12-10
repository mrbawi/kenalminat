import styles from '../../styles/app.module.css'
import { SurfaceCard } from '../ui/SurfaceCard'
import { SectionHeading } from '../ui/SectionHeading'

const reportParts = [
  { title: 'Ketertarikan eksplorasi', description: 'Bidang yang ingin kamu coba atau pelajari.' },
  { title: 'Pilihan situasional', description: 'Respons yang terasa alami pada sejumlah skenario.' },
  { title: 'Preferensi belajar', description: 'Konteks belajar yang kamu rasa nyaman.' },
  { title: 'Pengalaman', description: 'Frekuensi, kenikmatan, dan keinginan mengulang kegiatan.' },
  { title: 'Motivasi dan nilai', description: 'Hal yang kamu anggap penting untuk kegiatan atau pekerjaan.' },
] as const

export function ResultsPreview() {
  return (
    <div className={styles.resultsRoot}><section className={styles.section} id="hasil-contoh">
      <SectionHeading title="Isi ringkasan hasil" description="Skor minat aktivitas RIASEC ditampilkan pada skala 1–5. Lima bagian lain tetap dilaporkan terpisah." />
      <div className={styles.grid}>
        <SurfaceCard as="article" variant="raised" className={`${styles.card} ${styles.scoreCard}`}>
          <h3>Minat aktivitas RIASEC</h3>
          <p>Rata-rata enam jawaban untuk masing-masing dimensi R, I, A, S, E, dan C. Belum ada label tinggi, sedang, atau rendah.</p>
          <strong>Skala jawaban: 1–5</strong>
        </SurfaceCard>
        <div className={styles.examples}>
          {reportParts.map((part) => <SurfaceCard as="article" variant="raised" className={styles.card} key={part.title}><h3>{part.title}</h3><p>{part.description}</p></SurfaceCard>)}
        </div>
      </div>
    </section></div>
  )
}
