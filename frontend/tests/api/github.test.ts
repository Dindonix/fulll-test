import { afterEach, expect, it, vi } from 'vitest'
import { fetchJson, RateLimitError } from '../../src/api/client.ts'
import { getUsers } from '../../src/api/github.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

function fetchWith(status: number, headers: Record<string, string> = {}) {
  vi.stubGlobal('fetch', async () => new Response('{}', { status, headers }))
  return fetchJson(getUsers({ q: 'octo' }), new AbortController().signal)
}

it('builds the search url with encoded params', () => {
  expect(getUsers({ q: 'a&b c', per_page: 10 })).toBe(
    'https://api.github.com/search/users?q=a%26b+c&per_page=10',
  )
})

it('reads the retry date from the rate limit reset', async () => {
  await expect(
    fetchWith(403, { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': '1893499200' }),
  ).rejects.toMatchObject({ retryAt: new Date(1893499200 * 1000) })
})

it('is limited by a 429, even without a retry date', async () => {
  const request = fetchWith(429)
  await expect(request).rejects.toBeInstanceOf(RateLimitError)
  await expect(request).rejects.toMatchObject({ retryAt: null })
})

it('does not mistake a forbidden request for a rate limit', async () => {
  const request = fetchWith(403, { 'x-ratelimit-remaining': '9' })
  await expect(request).rejects.toThrow('Github error 403')
  await expect(request).rejects.not.toBeInstanceOf(RateLimitError)
})
