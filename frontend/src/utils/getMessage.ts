import { RateLimitError } from '../api/github.ts'

export type SearchStatus = {
  isIdle: boolean
  isEmpty: boolean
  loading: boolean
  error: unknown
}

export function getMessage({ isIdle, isEmpty, loading, error }: SearchStatus): string {
  if (isIdle) return 'Type a name to search for Github users.'
  if (loading) return 'Searching…'
  if (error instanceof RateLimitError) return 'Too many searches. Please try again in a minute.'
  if (error) return 'Something went wrong. Please try again.'
  return isEmpty ? 'No users found.' : ''
}
