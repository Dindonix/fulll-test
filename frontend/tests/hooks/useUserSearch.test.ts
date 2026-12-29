import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useUserSearch } from '../../src/hooks/useUserSearch.ts'
import { usersResponse } from '../utils.ts'

const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

function setup(q: string) {
  return renderHook(({ q }) => useUserSearch(q), { initialProps: { q } })
}

it('fetches nothing without a query', () => {
  const { result } = setup('')
  expect(result.current).toEqual({ users: undefined, error: undefined, loading: false })
  expect(fetchMock).not.toHaveBeenCalled()
})

it('goes from loading to users', async () => {
  fetchMock.mockResolvedValue(usersResponse('ada'))
  const { result } = setup('ada')
  expect(result.current.loading).toBe(true)

  await waitFor(() => expect(result.current.loading).toBe(false))
  expect(result.current.users?.[0].login).toBe('ada')
})

it('aborts the previous request and never shows its late response', async () => {
  const late = Promise.withResolvers<Response>()
  fetchMock.mockReturnValueOnce(late.promise).mockResolvedValueOnce(usersResponse('bob'))
  const { result, rerender } = setup('ada')

  rerender({ q: 'bob' })
  expect(fetchMock.mock.calls[0][1]?.signal?.aborted).toBe(true)
  await waitFor(() => expect(result.current.users?.[0].login).toBe('bob'))

  late.resolve(usersResponse('ada'))
  await new Promise((resolve) => setTimeout(resolve, 20))
  expect(result.current.users?.[0].login).toBe('bob')
})

it('shows no user of the previous search while loading the next one', async () => {
  fetchMock.mockResolvedValueOnce(usersResponse('ada')).mockReturnValueOnce(new Promise(() => {}))
  const { result, rerender } = setup('ada')
  await waitFor(() => expect(result.current.users).toBeDefined())

  rerender({ q: 'bob' })
  expect(result.current).toEqual({ users: undefined, error: undefined, loading: true })
})

it('does not request again a search already done', async () => {
  fetchMock
    .mockResolvedValueOnce(usersResponse('ada'))
    .mockResolvedValueOnce(usersResponse('bob'))
  const { result, rerender } = setup('ada')
  await waitFor(() => expect(result.current.users?.[0].login).toBe('ada'))
  rerender({ q: 'bob' })
  await waitFor(() => expect(result.current.users?.[0].login).toBe('bob'))

  rerender({ q: 'ada' })
  expect(result.current.users?.[0].login).toBe('ada')
  expect(fetchMock).toHaveBeenCalledTimes(2)
})

it('requests again a search that failed', async () => {
  fetchMock
    .mockRejectedValueOnce(new TypeError('Failed to fetch'))
    .mockResolvedValueOnce(usersResponse('bob'))
    .mockResolvedValueOnce(usersResponse('ada'))
  const { result, rerender } = setup('ada')
  await waitFor(() => expect(result.current.error).toBeDefined())
  rerender({ q: 'bob' })
  await waitFor(() => expect(result.current.users?.[0].login).toBe('bob'))

  rerender({ q: 'ada' })
  await waitFor(() => expect(result.current.users?.[0].login).toBe('ada'))
})

it('gives the error of a failed search', async () => {
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
  const { result } = setup('ada')

  await waitFor(() => expect(result.current.error).toBeInstanceOf(TypeError))
  expect(result.current.loading).toBe(false)
})
