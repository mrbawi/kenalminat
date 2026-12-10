import { Link, type To } from 'react-router'
import type { ReactNode } from 'react'
import styles from '../../styles/app.module.css'

type ActionLinkProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'text'
  className?: string
} & ({ to: To; href?: never } | { href: string; to?: never })

export function ActionLink({ children, variant = 'primary', className = '', ...destination }: ActionLinkProps) {
  const variantClass = variant === 'primary' ? styles.actionPrimary : variant === 'secondary' ? styles.actionSecondary : styles.actionText
  const classes = `${styles.uiActionLink} ${variantClass} ${className}`

  if ('to' in destination && destination.to !== undefined) {
    return <Link className={classes} to={destination.to}>{children}</Link>
  }

  return <a className={classes} href={destination.href}>{children}</a>
}
