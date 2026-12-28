import { Checkbox } from '../Checkbox/Checkbox.tsx'
import { DeleteIcon, DuplicateIcon } from './icons.tsx'
import styles from './Toolbar.module.css'

type ToolbarProps = {
  selectedCount: number
  totalCount: number
  allSelected: boolean
  onToggleAll: () => void
  onDuplicate: () => void
  onDelete: () => void
}

export function Toolbar(props: ToolbarProps) {
  const { selectedCount, totalCount, allSelected } = props
  const hasSelection = selectedCount > 0

  return (
    <div className={styles.toolbar} role="group" aria-label="Selection">
      <Checkbox
        label="Select all users"
        checked={allSelected}
        indeterminate={hasSelection && !allSelected}
        disabled={totalCount === 0}
        onChange={props.onToggleAll}
      />
      <p className={styles.count} aria-live="polite">
        <strong>{selectedCount}</strong> {selectedCount === 1 ? 'element' : 'elements'} selected
      </p>
      <button
        className={styles.iconButton}
        type="button"
        aria-label="Duplicate selected users"
        disabled={!hasSelection}
        onClick={props.onDuplicate}
      >
        <DuplicateIcon />
      </button>
      <button
        className={styles.iconButton}
        type="button"
        aria-label="Delete selected users"
        disabled={!hasSelection}
        onClick={props.onDelete}
      >
        <DeleteIcon />
      </button>
    </div>
  )
}
