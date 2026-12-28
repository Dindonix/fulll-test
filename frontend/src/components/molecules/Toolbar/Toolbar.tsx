import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import { DeleteIcon, DuplicateIcon } from '../../atoms/Icon/icons.tsx'
import { IconButton } from '../../atoms/IconButton/IconButton.tsx'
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
      <IconButton
        label="Duplicate selected users"
        icon={<DuplicateIcon />}
        disabled={!hasSelection}
        onClick={props.onDuplicate}
      />
      <IconButton
        label="Delete selected users"
        icon={<DeleteIcon />}
        disabled={!hasSelection}
        onClick={props.onDelete}
      />
    </div>
  )
}
