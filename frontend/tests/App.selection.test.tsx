import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import App from '../src/App.tsx'
import { usersResponse } from './utils.ts'

const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  fetchMock.mockImplementation(async () => usersResponse('ada', 'bob', 'cleo'))
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  fetchMock.mockReset()
  vi.unstubAllGlobals()
})

async function setupWithResults() {
  render(<App />)
  const user = userEvent.setup()
  await user.type(screen.getByRole('searchbox'), 'a')
  await screen.findByText('ada')
  return user
}

const checkbox = (name: string) => screen.getByRole('checkbox', { name })
const button = (name: string) => screen.getByRole('button', { name })
const count = () => screen.getByText(/selected$/).textContent

it('reflects the selection in the toolbar', async () => {
  const user = await setupWithResults()
  expect(count()).toBe('0 elements selected')
  expect(button('Duplicate selected users')).toBeDisabled()
  expect(button('Delete selected users')).toBeDisabled()

  await user.click(checkbox('Select ada'))
  expect(count()).toBe('1 element selected')
  expect(checkbox('Select all users')).toBePartiallyChecked()

  await user.click(checkbox('Select all users'))
  expect(count()).toBe('3 elements selected')
  expect(checkbox('Select all users')).toBeChecked()
  expect(checkbox('Select cleo')).toBeChecked()
})

it('duplicates the selected users', async () => {
  const user = await setupWithResults()

  await user.click(checkbox('Select bob'))
  await user.click(button('Duplicate selected users'))

  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  const [original, copy] = screen.getAllByRole('checkbox', { name: 'Select bob' })
  expect(original).toBeChecked()
  expect(copy).not.toBeChecked()
})

it('deletes the selected users', async () => {
  const user = await setupWithResults()

  await user.click(checkbox('Select bob'))
  await user.click(button('Delete selected users'))
  expect(screen.queryByText('bob')).not.toBeInTheDocument()
  expect(count()).toBe('0 elements selected')

  await user.click(checkbox('Select all users'))
  await user.click(button('Delete selected users'))
  expect(screen.getByText('All users have been deleted.')).toBeInTheDocument()
  expect(checkbox('Select all users')).toBeDisabled()
})

it('forgets the changes when the search changes, even between cached results', async () => {
  const user = await setupWithResults()
  const input = screen.getByRole('searchbox')
  await user.type(input, 'd')
  // The previous results stay visible until the debounced search starts.
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
  await screen.findByText('ada')

  await user.click(checkbox('Select all users'))
  await user.click(button('Delete selected users'))
  await user.type(input, '{Backspace}')
  await waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(3))

  await user.click(checkbox('Select ada'))
  await user.type(input, 'd')
  await waitFor(() => expect(count()).toBe('0 elements selected'))
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  expect(fetchMock).toHaveBeenCalledTimes(2)
})

it('hides the selection controls when edit mode is off, and keeps the selection', async () => {
  const user = await setupWithResults()
  await user.click(checkbox('Select ada'))

  await user.click(button('Edit mode'))
  expect(button('Edit mode')).toHaveAttribute('aria-pressed', 'false')
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  expect(screen.queryByRole('group', { name: 'Selection' })).not.toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(3)

  await user.click(button('Edit mode'))
  expect(checkbox('Select ada')).toBeChecked()
})
