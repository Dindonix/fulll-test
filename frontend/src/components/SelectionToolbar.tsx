import { Checkbox } from './Checkbox.tsx'
import { DeleteIcon, DuplicateIcon } from './icons.tsx'

type SelectionToolbarProps = {
  selectedCount: number
  totalCount: number
  allSelected: boolean
  onToggleAll: () => void
  onDuplicate: () => void
  onDelete: () => void
}

export function SelectionToolbar(props: SelectionToolbarProps) {
  const { selectedCount, totalCount, allSelected } = props
  const hasSelection = selectedCount > 0

  return (
    <div className="toolbar" role="group" aria-label="Selection">
      <Checkbox
        label="Select all users"
        checked={allSelected}
        indeterminate={hasSelection && !allSelected}
        disabled={totalCount === 0}
        onChange={props.onToggleAll}
      />
      <p className="toolbar__count" aria-live="polite">
        <strong>{selectedCount}</strong> {selectedCount === 1 ? 'element' : 'elements'} selected
      </p>
      <button
        className="icon-button"
        type="button"
        aria-label="Duplicate selected users"
        disabled={!hasSelection}
        onClick={props.onDuplicate}
      >
        <DuplicateIcon />
      </button>
      <button
        className="icon-button"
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
