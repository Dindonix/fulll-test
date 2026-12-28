export type GithubUser = {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

export type SearchUsersParams = {
  q: string
  sort?: 'followers' | 'repositories' | 'joined'
  order?: 'asc' | 'desc'
  per_page?: number
  page?: number
}

export type SearchUsersResponse = {
  total_count: number
  incomplete_results: boolean
  items: GithubUser[]
}
