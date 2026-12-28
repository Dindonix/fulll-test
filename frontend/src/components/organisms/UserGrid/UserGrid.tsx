import { useReducer } from 'react'
import type { GithubUser } from '../../../types/github.ts'
import { areAllSelected, cardsReducer, createCardsState } from '../../../state/cardsReducer.ts'
import { Toolbar } from '../../molecules/Toolbar/Toolbar.tsx'
import { UserCard } from '../../molecules/UserCard/UserCard.tsx'
import styles from './UserGrid.module.css'

type UserGridProps = {
  users: GithubUser[]
  editMode: boolean
}

/** `users` only initialises the cards: give a new `key` to start over with other users. */
export function UserGrid({ users, editMode }: UserGridProps) {
  const [state, dispatch] = useReducer(cardsReducer, users, createCardsState)
  const { cards, selectedIds } = state

  return (
    <>
      {editMode && (
        <Toolbar
          selectedCount={selectedIds.size}
          totalCount={cards.length}
          allSelected={areAllSelected(state)}
          onToggleAll={() => dispatch({ type: 'allToggled' })}
          onDuplicate={() => dispatch({ type: 'selectionDuplicated' })}
          onDelete={() => dispatch({ type: 'selectionDeleted' })}
        />
      )}
      {cards.length === 0 ? (
        <p className={styles.empty}>All users have been deleted.</p>
      ) : (
        <ul className={styles.grid} aria-label="Users">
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
