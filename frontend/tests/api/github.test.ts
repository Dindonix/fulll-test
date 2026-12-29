import { afterEach, expect, it, vi } from 'vitest'
import { getUsers, RateLimitError } from '../../src/api/github.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

const { signal } = new AbortController()

function fetchWith(status: number) {
  const fetchMock = vi.fn(async () => new Response('{}', { status }))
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

it.each([403, 429])('is rate limited by a %i', async (status) => {
  await expect(fetchWith(status).request).rejects.toBeInstanceOf(RateLimitError)
})

it('does not mistake another error for a rate limit', async () => {
  const { request } = fetchWith(500)
  await expect(request).rejects.toThrow('Github error 500')
  await expect(request).rejects.not.toBeInstanceOf(RateLimitError)
})
