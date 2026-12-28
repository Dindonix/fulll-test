import type { GithubUser } from '../../types/github.ts'
import { Checkbox } from '../Checkbox/Checkbox.tsx'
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
      <img className={styles.avatar} src={user.avatar_url} alt="" width={54} height={54} />
      <p className={styles.identity}>
        <span>{user.id}</span>
        <span className={styles.login} title={user.login}>
          {user.login}
        </span>
      </p>
      <a
        className={styles.link}
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        aria-label={`View profile of ${user.login}`}
      >
        View profile
      </a>
    </article>
  )
}
