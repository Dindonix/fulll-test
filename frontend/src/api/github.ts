import type { SearchUsersParams, SearchUsersResponse } from '../types/github.ts'
import { buildUrl } from './client.ts'
import { Route } from './routes.ts'

export const getUsers = (params: SearchUsersParams) =>
  buildUrl<SearchUsersResponse>(Route.SearchUsers, params)
