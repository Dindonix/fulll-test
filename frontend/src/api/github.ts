import type { SearchUsersParams, SearchUsersResponse } from '../types/github.ts'

const SEARCH_USERS_URL = 'https://api.github.com/search/users'

export class RateLimitError extends Error {}

export async function getUsers(
  params: SearchUsersParams,
  signal: AbortSignal,
): Promise<SearchUsersResponse> {
  const query = new URLSearchParams(params)
  const res = await fetch(`${SEARCH_USERS_URL}?${query}`, { signal })

  // Github answers 403 or 429 when there are too many searches.
  if (res.status === 403 || res.status === 429) throw new RateLimitError()
  if (!res.ok) throw new Error(`Github error ${res.status}`)
  return res.json()
}
