const iconProps = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  'aria-hidden': true,
} as const

export function DuplicateIcon() {
  return (
    <svg {...iconProps}>
      <rect x="8" y="3" width="12" height="15" rx="1" />
      <path d="M4 7v14h12" />
    </svg>
  )
}

export function DeleteIcon() {
  return (
    <svg {...iconProps}>
      <path d="M3 5h18M9 5V3h6v2M5 5v16h14V5M10 9v8M14 9v8" />
    </svg>
  )
}
