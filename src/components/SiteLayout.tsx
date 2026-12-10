import type { ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router'
import styles from '../styles/app.module.css'

type SiteLayoutProps = { children: ReactNode }

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useLocation()

  return (
    <div className={`${styles.shell} ${pathname === '/' ? styles.homeShell : ''}`}>
      <header className={styles.header}>
        <NavLink className={styles.brand} to="/" aria-label="Kenalminat, beranda">
          <span className={styles.brandMark} aria-hidden="true">K</span>
          <span className={styles.brandName}>Kenal<span>Minat</span></span>
        </NavLink>
        <nav className={styles.nav} aria-label="Navigasi utama">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/kampus">Kampus</NavLink>
          <NavLink to="/tentang">Tentang</NavLink>
          <NavLink className={styles.navCta} to="/tes">Mulai tes</NavLink>
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      {pathname !== '/' && <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Kenalminat</span>
        <span>Kenali minatmu, mulai langkahmu.</span>
      </footer>}
    </div>
  )
}
