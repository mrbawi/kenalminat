import { Link } from 'react-router'
import styles from '../../styles/app.module.css'

const socialLinks = [
  {
    name: 'GitHub',
    username: '@mrbawi-github',
    url: 'https://github.com/mrbawi',
  },
  {
    name: 'Instagram',
    username: '@mhmdhamm_26-instagram',
    url: 'https://instagram.com/mhmdhamm_26',
  },
  {
    name: 'TikTok',
    username: '@pakebawww-tiktok',
    url: 'https://tiktok.com/@pakebawww-tiktok',
  },
]

export function HomeFooter() {
  return (
    <div className={styles.homeFooterRoot}>
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <div className={styles.footerMain}>
            <div className={styles.footerBrand}>
              <strong>KenalMinat</strong>
              <p>
                KenalMinat membantu kamu mulai mengenal minat dan
                mengeksplorasi pilihan jurusan.
              </p>
              <p>
                Bank soal ini masih draf untuk eksplorasi minat,
                bukan diagnosis, ukuran bakat, atau penentu masa depan.
              </p>
            </div>

            <div className={styles.footerSocial}>
              <h3>Temukan Saya</h3>

              <div className={styles.socialLinks}>
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name}: ${social.username}`}
                  >
                    <span>{social.name}</span>
                    <span>{social.username}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>© 2026 KenalMinat. Dibuat untuk eksplorasi minat.</span>
            <Link to="/tentang">Tentang, privasi & hasil tes</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}