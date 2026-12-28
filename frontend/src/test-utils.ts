/** A Github search response listing users with the given logins. */
export function usersResponse(...logins: string[]) {
  const items = logins.map((login, index) => ({
    id: index + 1,
    login,
    avatar_url: `https://avatars.test/${login}`,
    html_url: `https://github.com/${login}`,
  }))
  return Response.json({ total_count: items.length, incomplete_results: false, items })
}
