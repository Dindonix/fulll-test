import type { SearchUsersParams, SearchUsersResponse } from '../types/github.ts'
import { Route } from './routes.ts'

const API_URL = 'https://api.github.com'

export class RateLimitError extends Error {
  readonly retryAt: Date | null

  constructor(retryAt: Date | null) {
    super('Github API rate limit exceeded')
    this.retryAt = retryAt
  }
}

export async function getUsers(
  params: SearchUsersParams,
  signal: AbortSignal,
): Promise<SearchUsersResponse> {
  const res = await fetch(`${API_URL}${Route.SearchUsers}?${new URLSearchParams(params)}`, { signal })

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
