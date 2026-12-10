import type { ReactNode } from 'react'
import styles from '../../styles/app.module.css'

type PageContainerProps = {
  children: ReactNode
  className?: string
  width?: 'wide' | 'standard' | 'narrow'
}

export function PageContainer({ children, className = '', width = 'standard' }: PageContainerProps) {
  const widthClass = width === 'wide' ? styles.containerWide : width === 'narrow' ? styles.containerNarrow : styles.containerStandard
  return <div className={`${styles.pageContainer} ${widthClass} ${className}`}>{children}</div>
}
