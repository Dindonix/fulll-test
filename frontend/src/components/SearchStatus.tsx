import { RateLimitError } from '../api/searchUsers.ts'
import type { SearchState } from '../hooks/useUserSearch.ts'

// Always mounted, so that screen readers announce each change of message.
export function SearchStatus({ search }: { search: SearchState }) {
  return (
    <p className="status" role="status">
      {getMessage(search)}
    </p>
  )
}

function getMessage(search: SearchState): string {
  switch (search.status) {
    case 'idle':
      return 'Type a name to search for Github users.'
    case 'loading':
      return 'Searching…'
    case 'error':
      return getErrorMessage(search.error)
    case 'success':
      return search.users.length === 0 ? 'No users found.' : ''
  }
}

function getErrorMessage(error: unknown): string {
  if (!(error instanceof RateLimitError)) return 'Something went wrong. Please try again.'
  if (!error.retryAt) return 'Too many searches. Please try again in a minute.'
  return `Too many searches. Please try again after ${error.retryAt.toLocaleTimeString()}.`
}
