import type { GithubUser } from '../api/searchUsers.ts'

export function UserCard({ user }: { user: GithubUser }) {
  return (
    <article className="card">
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
