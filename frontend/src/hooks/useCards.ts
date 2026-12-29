import { useRef, useState } from 'react'
import type { Card } from '../types/card.ts'
import type { GithubUser } from '../types/github.ts'

/** Manages the cards and their selection. `users` only gives the initial cards. */
export function useCards(users: GithubUser[]) {
  const [cards, setCards] = useState<Card[]>(() => users.map((user, id) => ({ id, user })))
  const [selectedIds, setSelectedIds] = useState<ReadonlySet<number>>(new Set())
  const nextId = useRef(users.length)

  const allSelected = cards.length > 0 && selectedIds.size === cards.length

  function toggleCard(id: number) {
    const next = new Set(selectedIds)
    if (!next.delete(id)) next.add(id)
    setSelectedIds(next)
  }

  function toggleAll() {
    setSelectedIds(new Set(allSelected ? [] : cards.map(({ id }) => id)))
  }

  // Each copy follows its original, which stays selected.
  function duplicateSelected() {
    setCards(
      cards.flatMap((card) =>
        selectedIds.has(card.id) ? [card, { ...card, id: nextId.current++ }] : [card],
      ),
    )
  }

  function deleteSelected() {
    setCards(cards.filter(({ id }) => !selectedIds.has(id)))
    setSelectedIds(new Set())
  }

  return { cards, selectedIds, allSelected, toggleCard, toggleAll, duplicateSelected, deleteSelected }
}
