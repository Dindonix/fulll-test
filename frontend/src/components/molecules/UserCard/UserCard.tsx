import type { GithubUser } from '../../../types/github.ts'
import { Avatar } from '../../atoms/Avatar/Avatar.tsx'
import { ButtonLink } from '../../atoms/ButtonLink/ButtonLink.tsx'
import { Checkbox } from '../../atoms/Checkbox/Checkbox.tsx'
import styles from './UserCard.module.css'

type UserCardProps = {
  user: GithubUser
  editMode: boolean
  selected: boolean
  onToggle: () => void
}

export function UserCard({ user, editMode, selected, onToggle }: UserCardProps) {
  return (
    <article className={styles.card}>
      {editMode && (
        <div className={styles.select}>
          <Checkbox label={`Select ${user.login}`} checked={selected} onChange={onToggle} />
        </div>
      )}
      <Avatar src={user.avatar_url} />
      <p className={styles.identity}>
        <span>{user.id}</span>
        <span className={styles.login} title={user.login}>
          {user.login}
        </span>
      </p>
      <ButtonLink href={user.html_url} text="View profile" label={`View profile of ${user.login}`} />
    </article>
  )
}
