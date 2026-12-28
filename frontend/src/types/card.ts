import type { GithubUser } from './github.ts'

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
