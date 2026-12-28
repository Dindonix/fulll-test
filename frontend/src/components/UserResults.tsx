import { useReducer } from 'react'
import type { GithubUser } from '../api/searchUsers.ts'
import { areAllSelected, cardsReducer, createCardsState } from '../cards/cardsReducer.ts'
import { SelectionToolbar } from './SelectionToolbar.tsx'
import { UserCard } from './UserCard.tsx'

type UserResultsProps = {
  users: GithubUser[]
  editMode: boolean
}

/** `users` only initialises the cards: give a new `key` to start over with other users. */
export function UserResults({ users, editMode }: UserResultsProps) {
  const [state, dispatch] = useReducer(cardsReducer, users, createCardsState)
  const { cards, selectedIds } = state

  return (
    <>
      {editMode && (
        <SelectionToolbar
          selectedCount={selectedIds.size}
          totalCount={cards.length}
          allSelected={areAllSelected(state)}
          onToggleAll={() => dispatch({ type: 'allToggled' })}
          onDuplicate={() => dispatch({ type: 'selectionDuplicated' })}
          onDelete={() => dispatch({ type: 'selectionDeleted' })}
        />
      )}
      {cards.length === 0 ? (
        <p className="status">All users have been deleted.</p>
      ) : (
        <ul className="results" aria-label="Users">
          {cards.map(({ id, user }) => (
            <li key={id}>
              <UserCard
                user={user}
                editMode={editMode}
                selected={selectedIds.has(id)}
                onToggle={() => dispatch({ type: 'cardToggled', id })}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
