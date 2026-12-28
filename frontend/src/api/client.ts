import type { Route } from './routes.ts'

/** A plain URL that remembers, for TypeScript only, the type of its response. */
export type ApiUrl<T> = string & { readonly __response?: T }

export class RateLimitError extends Error {
  readonly retryAt: Date | null

  constructor(retryAt: Date | null) {
    super('Github API rate limit exceeded')
    this.retryAt = retryAt
  }
}

export function buildUrl<T>(route: Route, params: Record<string, string | number>): ApiUrl<T> {
  const url = new URL(route, 'https://api.github.com')
  for (const [name, value] of Object.entries(params)) url.searchParams.set(name, String(value))
  return url.href as ApiUrl<T>
}

export async function fetchJson<T>(url: ApiUrl<T>, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal })

  if (isRateLimited(res)) throw new RateLimitError(getRetryDate(res.headers))
  if (!res.ok) throw new Error(`Github error ${res.status}`)
  return res.json()
}

// 403 can also mean "forbidden": only the headers tell the difference.
function isRateLimited({ status, headers }: Response) {
  if (status === 429) return true
  return status === 403 && (headers.get('x-ratelimit-remaining') === '0' || headers.has('retry-after'))
}

function getRetryDate(headers: Headers): Date | null {
  const seconds = Number(headers.get('retry-after'))
  if (seconds > 0) return new Date(Date.now() + seconds * 1000)

  const reset = Number(headers.get('x-ratelimit-reset'))
  return reset > 0 ? new Date(reset * 1000) : null
}
