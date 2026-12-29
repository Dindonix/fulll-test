import type { GithubUser } from '../../../types/github.ts'
import { useCards } from '../../../hooks/useCards.ts'
import { Toolbar } from '../../molecules/Toolbar/Toolbar.tsx'
import { UserCard } from '../../molecules/UserCard/UserCard.tsx'
import styles from './UserGrid.module.css'

type UserGridProps = {
  users: GithubUser[]
  editMode: boolean
}

/** `users` only initialises the cards: give a new `key` to start over with other users. */
export function UserGrid({ users, editMode }: UserGridProps) {
  const { cards, selectedIds, allSelected, toggleCard, toggleAll, duplicateSelected, deleteSelected } =
    useCards(users)

  return (
    <>
      {editMode && (
        <Toolbar
          selectedCount={selectedIds.size}
          totalCount={cards.length}
          allSelected={allSelected}
          onToggleAll={toggleAll}
          onDuplicate={duplicateSelected}
          onDelete={deleteSelected}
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
                onToggle={() => toggleCard(id)}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
