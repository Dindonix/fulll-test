import type { GithubUser } from '../api/searchUsers.ts'

/** A user can be displayed several times, so each card needs an id of its own. */
export type Card = {
  id: number
  user: GithubUser
}

export type CardsState = {
  cards: Card[]
  selectedIds: ReadonlySet<number>
  nextId: number
}

export type CardsAction =
  | { type: 'cardToggled'; id: number }
  | { type: 'allToggled' }
  | { type: 'selectionDuplicated' }
  | { type: 'selectionDeleted' }

export function createCardsState(users: GithubUser[]): CardsState {
  return {
    cards: users.map((user, id) => ({ id, user })),
    selectedIds: new Set(),
    nextId: users.length,
  }
}

export function areAllSelected({ cards, selectedIds }: CardsState): boolean {
  return cards.length > 0 && selectedIds.size === cards.length
}

export function cardsReducer(state: CardsState, action: CardsAction): CardsState {
  switch (action.type) {
    case 'cardToggled': {
      const selectedIds = new Set(state.selectedIds)
      if (!selectedIds.delete(action.id)) selectedIds.add(action.id)
      return { ...state, selectedIds }
    }
    case 'allToggled':
      return {
        ...state,
        selectedIds: new Set(areAllSelected(state) ? [] : state.cards.map(({ id }) => id)),
      }
    case 'selectionDuplicated': {
      // Each copy follows its original, which stays selected.
      let nextId = state.nextId
      const cards = state.cards.flatMap((card) =>
        state.selectedIds.has(card.id) ? [card, { ...card, id: nextId++ }] : [card],
      )
      return { ...state, cards, nextId }
    }
    case 'selectionDeleted':
      return {
        ...state,
        cards: state.cards.filter(({ id }) => !state.selectedIds.has(id)),
        selectedIds: new Set(),
      }
  }
}
