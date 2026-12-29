import { useEffect, useRef, useState } from 'react'
import { getUsers } from '../api/github.ts'
import type { GithubUser } from '../types/github.ts'

type Result = { q: string; users?: GithubUser[]; error?: unknown }

/** Searches the Github users matching `q`. An empty `q` searches nothing. */
export function useUserSearch(q: string) {
  const [result, setResult] = useState<Result | null>(null)
  const cache = useRef(new Map<string, GithubUser[]>())

  useEffect(() => {
    if (!q) return

    const cachedUsers = cache.current.get(q)
    if (cachedUsers) {
      setResult({ q, users: cachedUsers })
      return
    }

    const controller = new AbortController()
    const { signal } = controller

    getUsers({ q }, signal)
      .then(({ items }) => {
        if (signal.aborted) return
        cache.current.set(q, items)
        setResult({ q, users: items })
      })
      .catch((error: unknown) => {
        if (!signal.aborted) setResult({ q, error })
      })

    return () => controller.abort()
  }, [q])

  // The result of another search is ignored: this one is still loading.
  const current = result?.q === q ? result : null
  return { users: current?.users, error: current?.error, loading: q !== '' && !current }
}
