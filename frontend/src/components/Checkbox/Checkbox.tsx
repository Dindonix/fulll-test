import styles from './Checkbox.module.css'

type CheckboxProps = {
  label: string
  checked: boolean
  indeterminate?: boolean
  disabled?: boolean
  onChange: () => void
}

export function Checkbox({ label, checked, indeterminate = false, disabled, onChange }: CheckboxProps) {
  return (
    <input
      className={styles.checkbox}
      type="checkbox"
      aria-label={label}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
      ref={(element) => {
        // `indeterminate` only exists as a DOM property, not as an attribute.
        if (element) element.indeterminate = indeterminate
      }}
    />
  )
}
