import type { GithubUser } from './github.ts'

/** A user can be displayed several times, so each card needs an id of its own. */
export type Card = {
  id: number
  user: GithubUser
}
