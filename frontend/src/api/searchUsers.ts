export type GithubUser = {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

type SearchUsersResponse = {
  total_count: number
  incomplete_results: boolean
  items: GithubUser[]
}

export class RateLimitError extends Error {
  readonly retryAt: Date | null

  constructor(retryAt: Date | null) {
    super('Github API rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAt = retryAt
  }
}

export async function searchUsers(query: string, signal?: AbortSignal): Promise<GithubUser[]> {
  const params = new URLSearchParams({ q: query })
  const response = await fetch(`https://api.github.com/search/users?${params}`, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  })

  if (isRateLimited(response)) throw new RateLimitError(getRetryDate(response.headers))
  if (!response.ok) throw new Error(`Github API responded with status ${response.status}`)

  const body = (await response.json()) as SearchUsersResponse
  return body.items
}

// Github answers 403 or 429 when limited, but 403 can also mean "forbidden".
function isRateLimited({ status, headers }: Response): boolean {
  if (status === 429) return true
  return status === 403 && (headers.get('x-ratelimit-remaining') === '0' || headers.has('retry-after'))
}

function getRetryDate(headers: Headers): Date | null {
  const retryAfterSeconds = Number(headers.get('retry-after'))
  if (retryAfterSeconds > 0) return new Date(Date.now() + retryAfterSeconds * 1000)

  const resetEpochSeconds = Number(headers.get('x-ratelimit-reset'))
  return resetEpochSeconds > 0 ? new Date(resetEpochSeconds * 1000) : null
}
