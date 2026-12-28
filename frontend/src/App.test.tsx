import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from './App.tsx'

const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

function usersResponse(...logins: string[]) {
  const items = logins.map((login, index) => ({
    id: index + 1,
    login,
    avatar_url: `https://avatars.test/${login}`,
    html_url: `https://github.com/${login}`,
  }))
  return Response.json({ total_count: items.length, incomplete_results: false, items })
}

function requestedQueries() {
  return fetchMock.mock.calls.map(([url]) => new URL(String(url)).searchParams.get('q'))
}

function setup() {
  render(<App />)
  return { user: userEvent.setup(), input: screen.getByRole('searchbox') }
}

it('shows the matching users without any submit', async () => {
  fetchMock.mockResolvedValue(usersResponse('octocat', 'octodog'))
  const { user, input } = setup()

  await user.type(input, 'octo')

  expect(await screen.findByText('octocat')).toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByRole('link', { name: 'View profile of octocat' })).toHaveAttribute(
    'href',
    'https://github.com/octocat',
  )
})

it('sends a single request for a quick typing', async () => {
  fetchMock.mockResolvedValue(usersResponse('octocat'))
  const { user, input } = setup()

  await user.type(input, 'octo cat&')
  await screen.findByText('octocat')

  expect(requestedQueries()).toEqual(['octo cat&'])
})

it('does not search for blanks', async () => {
  const { user, input } = setup()

  await user.type(input, '   ')
  await new Promise((resolve) => setTimeout(resolve, 400))

  expect(fetchMock).not.toHaveBeenCalled()
})

it('ignores a late response to a previous search', async () => {
  const first = Promise.withResolvers<Response>()
  fetchMock.mockReturnValueOnce(first.promise).mockResolvedValueOnce(usersResponse('bob'))
  const { user, input } = setup()

  await user.type(input, 'alice')
  await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce())
  await user.clear(input)
  await user.type(input, 'bob')
  await screen.findByText('bob')

  expect(fetchMock.mock.calls[0][1]?.signal?.aborted).toBe(true)
  first.resolve(usersResponse('alice'))
  await new Promise((resolve) => setTimeout(resolve, 50))

  expect(screen.getByText('bob')).toBeInTheDocument()
  expect(screen.queryByText('alice')).not.toBeInTheDocument()
})

it('reuses the results when going back to a previous search', async () => {
  fetchMock
    .mockResolvedValueOnce(usersResponse('alice'))
    .mockResolvedValueOnce(usersResponse('alicia'))
  const { user, input } = setup()

  await user.type(input, 'ali')
  await screen.findByText('alice')
  await user.type(input, 'c')
  await screen.findByText('alicia')
  await user.type(input, '{Backspace}')

  expect(screen.getByText('alice')).toBeInTheDocument()
  expect(requestedQueries()).toEqual(['ali', 'alic'])
})

it('tells when there is no result', async () => {
  fetchMock.mockResolvedValue(usersResponse())
  const { user, input } = setup()

  await user.type(input, 'nobody')

  expect(await screen.findByText('No users found.')).toBeInTheDocument()
})

it('tells when to retry once the rate limit is reached', async () => {
  const reset = new Date('2030-01-01T12:00:00Z')
  fetchMock.mockResolvedValue(
    new Response('{}', {
      status: 403,
      headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': `${reset.getTime() / 1000}` },
    }),
  )
  const { user, input } = setup()

  await user.type(input, 'octo')

  expect(
    await screen.findByText(`Too many searches. Please try again after ${reset.toLocaleTimeString()}.`),
  ).toBeInTheDocument()
})

it('recovers from an error with a new search', async () => {
  fetchMock
    .mockRejectedValueOnce(new TypeError('Failed to fetch'))
    .mockResolvedValueOnce(usersResponse('octocat'))
  const { user, input } = setup()

  await user.type(input, 'octo')
  await screen.findByText('Something went wrong. Please try again.')
  await user.type(input, 'c')

  expect(await screen.findByText('octocat')).toBeInTheDocument()
})
