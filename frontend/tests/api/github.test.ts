import { afterEach, expect, it, vi } from 'vitest'
import { getUsers, RateLimitError } from '../../src/api/github.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

const { signal } = new AbortController()

function fetchWith(status: number, headers: Record<string, string> = {}) {
  const fetchMock = vi.fn(async () => new Response('{}', { status, headers }))
  vi.stubGlobal('fetch', fetchMock)
  return { fetchMock, request: getUsers({ q: 'a&b c', sort: 'followers' }, signal) }
}

it('requests the search url with encoded params', async () => {
  const { fetchMock, request } = fetchWith(200)
  await request
  expect(fetchMock).toHaveBeenCalledWith(
    'https://api.github.com/search/users?q=a%26b+c&sort=followers',
    { signal },
  )
})

it('reads the retry date from the rate limit reset', async () => {
  const { request } = fetchWith(403, {
    'x-ratelimit-remaining': '0',
    'x-ratelimit-reset': '1893499200',
  })
  await expect(request).rejects.toMatchObject({ retryAt: new Date(1893499200 * 1000) })
})

it('is limited by a 429, even without a retry date', async () => {
  const { request } = fetchWith(429)
  await expect(request).rejects.toBeInstanceOf(RateLimitError)
  await expect(request).rejects.toMatchObject({ retryAt: null })
})

it('does not mistake a forbidden request for a rate limit', async () => {
  const { request } = fetchWith(403, { 'x-ratelimit-remaining': '9' })
  await expect(request).rejects.toThrow('Github error 403')
  await expect(request).rejects.not.toBeInstanceOf(RateLimitError)
})
