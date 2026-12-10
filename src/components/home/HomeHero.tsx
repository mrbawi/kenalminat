import { ActionLink } from '../ui/ActionLink'
import { StudentIllustration } from './StudentIllustration'
import styles from '../../styles/app.module.css'

export function HomeHero() {
  return (
    <div className={styles.homeHeroRoot}>
    <section className={styles.hero}>
      <div className={styles.copy}>
        <h1>Bingung pilih<br /><span>jurusan?</span> Kenali<br />minatmu dulu</h1>
        <p>Jawab pertanyaan soal kegiatan yang kamu suka, lalu lihat jurusan yang searah dengan minatmu.</p>
        <div className={styles.actions}>
          <ActionLink className={styles.primary} to="/tes">Mulai tes gratis</ActionLink>
          <ActionLink className={styles.secondary} href="#hasil-contoh" variant="secondary">Lihat contoh hasil</ActionLink>
        </div>
      </div>
      <StudentIllustration />
    </section>
    </div>
  )
}
