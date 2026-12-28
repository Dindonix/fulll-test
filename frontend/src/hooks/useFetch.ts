import { useEffect, useState } from 'react'
import { fetchJson, type ApiUrl } from '../api/client.ts'

/** Fetches `url` each time it changes. Give `null` to fetch nothing. */
export function useFetch<T>(url: ApiUrl<T> | null) {
  const [cache, setCache] = useState<ReadonlyMap<string, T>>(new Map())
  const [failure, setFailure] = useState<{ url: string; error: unknown } | null>(null)

  const data = url === null ? undefined : cache.get(url)
  const error = failure?.url === url ? failure?.error : undefined
  const shouldFetch = url !== null && data === undefined

  useEffect(() => {
    if (!shouldFetch) return

    const controller = new AbortController()
    const { signal } = controller

    fetchJson(url, signal)
      .then((result) => setCache((previous) => new Map(previous).set(url, result)))
      .catch((error: unknown) => {
        if (!signal.aborted) setFailure({ url, error })
      })

    return () => {
      controller.abort()
      setFailure(null)
    }
  }, [url, shouldFetch])

  return { data, error, loading: shouldFetch && error === undefined }
}
