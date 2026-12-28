import type { GithubUser } from '../api/searchUsers.ts'
import { Checkbox } from './Checkbox.tsx'

type UserCardProps = {
  user: GithubUser
  editMode: boolean
  selected: boolean
  onToggle: () => void
}

export function UserCard({ user, editMode, selected, onToggle }: UserCardProps) {
  return (
    <article className="card">
      {editMode && (
        <div className="card__select">
          <Checkbox label={`Select ${user.login}`} checked={selected} onChange={onToggle} />
        </div>
      )}
      <img className="card__avatar" src={user.avatar_url} alt="" width={54} height={54} />
      <p className="card__identity">
        <span>{user.id}</span>
        <span className="card__login" title={user.login}>
          {user.login}
        </span>
      </p>
      <a
        className="card__link"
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
