import styles from './ToggleButton.module.css'

type ToggleButtonProps = {
  label: string
  pressed: boolean
  onToggle: () => void
}

export function ToggleButton({ label, pressed, onToggle }: ToggleButtonProps) {
  return (
    <button className={styles.button} type="button" aria-pressed={pressed} onClick={onToggle}>
      {label}
    </button>
  )
}
