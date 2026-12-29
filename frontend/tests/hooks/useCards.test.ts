import { act, renderHook } from '@testing-library/react'
import { expect, it } from 'vitest'
import { useCards } from '../../src/hooks/useCards.ts'
import type { GithubUser } from '../../src/types/github.ts'

const users: GithubUser[] = ['ada', 'bob', 'cleo'].map((login, index) => ({
  id: 100 + index,
  login,
  avatar_url: '',
  html_url: '',
}))

function setup(initialUsers = users) {
  const { result } = renderHook(() => useCards(initialUsers))
  return {
    result,
    toggleCard: (id: number) => act(() => result.current.toggleCard(id)),
    toggleAll: () => act(() => result.current.toggleAll()),
    duplicateSelected: () => act(() => result.current.duplicateSelected()),
    deleteSelected: () => act(() => result.current.deleteSelected()),
  }
}

it('selects then unselects a card', () => {
  const { result, toggleCard } = setup()
  toggleCard(1)
  expect(result.current.selectedIds).toEqual(new Set([1]))
  toggleCard(1)
  expect(result.current.selectedIds.size).toBe(0)
})

it('selects every card from a partial selection, then none', () => {
  const { result, toggleCard, toggleAll } = setup()
  toggleCard(1)
  toggleAll()
  expect(result.current.allSelected).toBe(true)
  toggleAll()
  expect(result.current.selectedIds.size).toBe(0)
})

it('inserts each copy after its original and keeps the selection', () => {
  const { result, toggleCard, duplicateSelected } = setup()
  toggleCard(0)
  toggleCard(2)
  duplicateSelected()
  expect(result.current.cards.map(({ user }) => user.login)).toEqual([
    'ada',
    'ada',
    'bob',
    'cleo',
    'cleo',
  ])
  expect(result.current.selectedIds).toEqual(new Set([0, 2]))
})

it('gives every copy a unique id, even after a deletion', () => {
  const { result, toggleAll, duplicateSelected, deleteSelected } = setup()
  toggleAll()
  duplicateSelected()
  deleteSelected()
  toggleAll()
  duplicateSelected()
  expect(result.current.cards).toHaveLength(6)
  expect(new Set(result.current.cards.map(({ id }) => id)).size).toBe(6)
})

it('deletes a copy without deleting its original', () => {
  const { result, toggleCard, duplicateSelected, deleteSelected } = setup()
  toggleCard(0)
  duplicateSelected()
  toggleCard(0)
  toggleCard(3)
  deleteSelected()
  expect(result.current.cards.map(({ id }) => id)).toEqual([0, 1, 2])
  expect(result.current.selectedIds.size).toBe(0)
})

it('does not consider an empty list as fully selected', () => {
  expect(setup([]).result.current.allSelected).toBe(false)
})
