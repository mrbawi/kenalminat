import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router'
import styles from '../styles/app.module.css'

const currentYear = new Date().getFullYear()

type SiteLayoutProps = { children: ReactNode }

export function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useLocation()
  const motionRoot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = motionRoot.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const selector = `section, article, aside, .${styles.surfaceCard}, .${styles.programCard}, .${styles.directoryCard}, .${styles.recommendationCard}`
    const reveal = (scope: ParentNode) => {
      const matches = [...scope.querySelectorAll<HTMLElement>(selector)]
      if (scope instanceof HTMLElement && scope.matches(selector)) matches.unshift(scope)
      for (const element of matches) {
        if (element.classList.contains(styles.scrollReveal)) continue
        element.classList.add(styles.scrollReveal)
        if (!observer) element.classList.add(styles.scrollRevealed)
        else observer.observe(element)
      }
    }
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add(styles.scrollRevealed)
        observer?.unobserve(entry.target)
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' })

    reveal(root)
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof HTMLElement) reveal(node)
        }
      }
    })
    mutations.observe(root, { childList: true, subtree: true })
    return () => {
      observer?.disconnect()
      mutations.disconnect()
    }
  }, [pathname])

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
      <main className={styles.main}>
        <div key={pathname} ref={motionRoot} className={styles.routeMotion}>{children}</div>
      </main>
      {pathname !== '/' && <footer className={styles.footer}>
        <span>© {currentYear} Kenalminat</span>
        <span>Kenali minatmu, mulai langkahmu.</span>
      </footer>}
    </div>
  )
}
