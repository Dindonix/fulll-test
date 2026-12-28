import { ToggleButton } from '../../atoms/ToggleButton/ToggleButton.tsx'
import styles from './Header.module.css'

type HeaderProps = {
  title: string
  editMode: boolean
  onToggleEditMode: () => void
}

export function Header({ title, editMode, onToggleEditMode }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1>{title}</h1>
      <div className={styles.action}>
        <ToggleButton label="Edit mode" pressed={editMode} onToggle={onToggleEditMode} />
      </div>
    </header>
  )
}
