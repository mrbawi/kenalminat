import type { ReactNode } from 'react'
import styles from '../../styles/app.module.css'

type SurfaceCardProps = {
  children: ReactNode
  as?: 'article' | 'div'
  variant?: 'raised' | 'plain'
  className?: string
}

export function SurfaceCard({ children, as = 'div', variant = 'plain', className = '' }: SurfaceCardProps) {
  const Element = as
  const variantClass = variant === 'raised' ? styles.surfaceRaised : styles.surfacePlain
  return <Element className={`${styles.surfaceCard} ${variantClass} ${className}`}>{children}</Element>
}
