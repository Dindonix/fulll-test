import { RateLimitError } from '../api/client.ts'

type SearchStatusProps = {
  isIdle: boolean
  isEmpty: boolean
  loading: boolean
  error: unknown
}

// Always mounted, so that screen readers announce each change of message.
export function SearchStatus(props: SearchStatusProps) {
  return (
    <p className="status" role="status">
      {getMessage(props)}
    </p>
  )
}

function getMessage({ isIdle, isEmpty, loading, error }: SearchStatusProps): string {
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
