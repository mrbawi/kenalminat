import { Link } from 'react-router'
import styles from '../../styles/app.module.css'

export function HomeFooter() {
  return (
    <div className={styles.homeFooterRoot}><footer className={styles.footer}>
      <div className={styles.inner}>
        <strong>KenalMinat</strong>
        <p>KenalMinat membantu kamu mulai mengenal minat dan mengeksplorasi pilihan jurusan.</p>
        <p>Bank soal ini masih draf untuk eksplorasi minat, bukan diagnosis, ukuran bakat, atau penentu masa depan.</p>
        <Link to="/tentang">Tentang privasi dan hasil tes</Link>
      </div>
    </footer></div>
  )
}
