import { RateLimitError } from '../../../api/github.ts'
import styles from './StatusMessage.module.css'

type StatusMessageProps = {
  isIdle: boolean
  isEmpty: boolean
  loading: boolean
  error: unknown
}

// Always mounted, so that screen readers announce each change of message.
export function StatusMessage(props: StatusMessageProps) {
  return (
    <p className={styles.message} role="status">
      {getMessage(props)}
    </p>
  )
}

function getMessage({ isIdle, isEmpty, loading, error }: StatusMessageProps): string {
  if (isIdle) return 'Type a name to search for Github users.'
  if (loading) return 'Searching…'
  if (error) return getErrorMessage(error)
  return isEmpty ? 'No users found.' : ''
}

function getErrorMessage(error: unknown): string {
  if (!(error instanceof RateLimitError)) return 'Something went wrong. Please try again.'
  if (!error.retryAt) return 'Too many searches. Please try again in a minute.'
  return `Too many searches. Please try again after ${error.retryAt.toLocaleTimeString()}.`
}
