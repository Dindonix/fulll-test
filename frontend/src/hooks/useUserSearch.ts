import { useEffect, useState } from 'react'
import { searchUsers, type GithubUser } from '../api/searchUsers.ts'

const DEBOUNCE_MS = 300

export type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: unknown }
  | { status: 'success'; query: string; users: GithubUser[] }

type Failure = { query: string; error: unknown }

/**
 * Searches Github users as `input` changes.
 *
 * Every result is stored with the query it answers, and the state is derived from
 * the current query: a late response can never be shown for another search.
 */
export function useUserSearch(input: string): SearchState {
  const query = input.trim()
  const [cache, setCache] = useState<ReadonlyMap<string, GithubUser[]>>(new Map())
  const [failure, setFailure] = useState<Failure | null>(null)

  const users = cache.get(query)
  const shouldFetch = query !== '' && users === undefined

  useEffect(() => {
    if (!shouldFetch) return

    const controller = new AbortController()

    async function search() {
      setFailure(null)
      try {
        const found = await searchUsers(query, controller.signal)
        setCache((previous) => new Map(previous).set(query, found))
      } catch (error) {
        if (!controller.signal.aborted) setFailure({ query, error })
      }
    }

    const timer = setTimeout(search, DEBOUNCE_MS)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query, shouldFetch])

  if (query === '') return { status: 'idle' }
  if (users) return { status: 'success', query, users }
  if (failure?.query === query) return { status: 'error', error: failure.error }
  return { status: 'loading' }
}
