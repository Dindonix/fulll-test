import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { getUsers } from '../../src/api/github.ts'
import { useFetch } from '../../src/hooks/useFetch.ts'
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
  return renderHook(({ q }) => useFetch(q ? getUsers({ q }) : null), { initialProps: { q } })
}

it('fetches nothing without a url', () => {
  const { result } = setup('')
  expect(result.current).toEqual({ data: undefined, error: undefined, loading: false })
  expect(fetchMock).not.toHaveBeenCalled()
})

it('goes from loading to data', async () => {
  fetchMock.mockResolvedValue(usersResponse('ada'))
  const { result } = setup('ada')
  expect(result.current.loading).toBe(true)

  await waitFor(() => expect(result.current.loading).toBe(false))
  expect(result.current.data?.items[0].login).toBe('ada')
})

it('aborts the previous request and never shows its late response', async () => {
  const late = Promise.withResolvers<Response>()
  fetchMock.mockReturnValueOnce(late.promise).mockResolvedValueOnce(usersResponse('bob'))
  const { result, rerender } = setup('ada')

  rerender({ q: 'bob' })
  expect(fetchMock.mock.calls[0][1]?.signal?.aborted).toBe(true)
  await waitFor(() => expect(result.current.data?.items[0].login).toBe('bob'))

  late.resolve(usersResponse('ada'))
  await new Promise((resolve) => setTimeout(resolve, 20))
  expect(result.current.data?.items[0].login).toBe('bob')
})

it('shows no data of the previous url while loading the next one', async () => {
  fetchMock.mockResolvedValueOnce(usersResponse('ada')).mockReturnValueOnce(new Promise(() => {}))
  const { result, rerender } = setup('ada')
  await waitFor(() => expect(result.current.data).toBeDefined())

  rerender({ q: 'bob' })
  expect(result.current).toEqual({ data: undefined, error: undefined, loading: true })
})

it('fetches again a url that failed', async () => {
  fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'))
  fetchMock.mockImplementation(async () => usersResponse('ada'))
  const { result, rerender } = setup('ada')
  await waitFor(() => expect(result.current.error).toBeInstanceOf(TypeError))

  rerender({ q: '' })
  rerender({ q: 'ada' })
  expect(result.current).toMatchObject({ error: undefined, loading: true })
  await waitFor(() => expect(result.current.data?.items[0].login).toBe('ada'))
})
