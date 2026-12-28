import type { ReactNode } from 'react'
import styles from './PageLayout.module.css'

type PageLayoutProps = {
  header: ReactNode
  children: ReactNode
}

export function PageLayout({ header, children }: PageLayoutProps) {
  return (
    <div className={styles.page}>
      {header}
      <main className={styles.main}>{children}</main>
    </div>
  )
}
