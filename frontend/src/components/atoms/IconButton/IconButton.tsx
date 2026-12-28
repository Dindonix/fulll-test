import type { ReactNode } from 'react'
import styles from './IconButton.module.css'

type IconButtonProps = {
  label: string
  icon: ReactNode
  disabled?: boolean
  onClick: () => void
}

export function IconButton({ label, icon, disabled, onClick }: IconButtonProps) {
  return (
    <button className={styles.button} type="button" aria-label={label} disabled={disabled} onClick={onClick}>
      {icon}
    </button>
  )
}
