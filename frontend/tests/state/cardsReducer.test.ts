import { expect, it } from 'vitest'
import { areAllSelected, cardsReducer, createCardsState } from '../../src/state/cardsReducer.ts'
import type { CardsAction, CardsState } from '../../src/types/card.ts'
import type { GithubUser } from '../../src/types/github.ts'

const users: GithubUser[] = ['ada', 'bob', 'cleo'].map((login, index) => ({
  id: 100 + index,
  login,
  avatar_url: '',
  html_url: '',
}))

function play(...actions: CardsAction[]): CardsState {
  return actions.reduce(cardsReducer, createCardsState(users))
}

function logins({ cards }: CardsState) {
  return cards.map(({ user }) => user.login)
}

it('selects then unselects a card', () => {
  expect(play({ type: 'cardToggled', id: 1 }).selectedIds).toEqual(new Set([1]))
  expect(play({ type: 'cardToggled', id: 1 }, { type: 'cardToggled', id: 1 }).selectedIds.size).toBe(0)
})

it('selects every card from a partial selection, then none', () => {
  const all = play({ type: 'cardToggled', id: 1 }, { type: 'allToggled' })
  expect(areAllSelected(all)).toBe(true)
  expect(cardsReducer(all, { type: 'allToggled' }).selectedIds.size).toBe(0)
})

it('inserts each copy after its original and keeps the selection', () => {
  const state = play(
    { type: 'cardToggled', id: 0 },
    { type: 'cardToggled', id: 2 },
    { type: 'selectionDuplicated' },
  )
  expect(logins(state)).toEqual(['ada', 'ada', 'bob', 'cleo', 'cleo'])
  expect(state.selectedIds).toEqual(new Set([0, 2]))
})

it('gives every copy a unique id, even after a deletion', () => {
  const { cards } = play(
    { type: 'allToggled' },
    { type: 'selectionDuplicated' },
    { type: 'selectionDeleted' },
    { type: 'allToggled' },
    { type: 'selectionDuplicated' },
  )
  expect(cards).toHaveLength(6)
  expect(new Set(cards.map(({ id }) => id)).size).toBe(6)
})

it('deletes a copy without deleting its original', () => {
  const state = play(
    { type: 'cardToggled', id: 0 },
    { type: 'selectionDuplicated' },
    { type: 'cardToggled', id: 0 },
    { type: 'cardToggled', id: 3 },
    { type: 'selectionDeleted' },
  )
  expect(state.cards.map(({ id }) => id)).toEqual([0, 1, 2])
  expect(state.selectedIds.size).toBe(0)
})

it('does not consider an empty list as fully selected', () => {
  expect(areAllSelected(createCardsState([]))).toBe(false)
})
