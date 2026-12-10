import type { ReactNode } from 'react'
import styles from '../../styles/app.module.css'

type SectionHeadingProps = {
  title: ReactNode
  eyebrow?: string
  description?: string
  align?: 'left' | 'center'
  level?: 'h1' | 'h2'
  headingId?: string
  children?: ReactNode
  className?: string
}

export function SectionHeading({ title, eyebrow, description, align = 'left', level = 'h2', headingId, children, className = '' }: SectionHeadingProps) {
  const Heading = level
  const alignmentClass = align === 'center' ? styles.headingCentered : ''

  return (
    <header className={`${styles.sharedSectionHeading} ${alignmentClass} ${className}`}>
      {eyebrow && <p className={styles.sharedEyebrow}>{eyebrow}</p>}
      <Heading id={headingId} className={styles.sharedHeadingTitle}>{title}</Heading>
      {description && <p className={styles.sharedHeadingDescription}>{description}</p>}
      {children}
    </header>
  )
}
