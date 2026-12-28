import { useState } from 'react'
import { SearchStatus } from './components/SearchStatus.tsx'
import { UserResults } from './components/UserResults.tsx'
import { useUserSearch } from './hooks/useUserSearch.ts'

export default function App() {
  const [input, setInput] = useState('')
  const [editMode, setEditMode] = useState(true)
  const search = useUserSearch(input)

  return (
    <div className="app">
      <header className="header">
        <h1>Github Search</h1>
        <button
          className="edit-toggle"
          type="button"
          aria-pressed={editMode}
          onClick={() => setEditMode((previous) => !previous)}
        >
          Edit mode
        </button>
      </header>
      <main className="main">
        <input
          className="search"
          type="search"
          aria-label="Search Github users"
          placeholder="Search input"
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <SearchStatus search={search} />
        {search.status === 'success' && search.users.length > 0 && (
          <UserResults key={search.query} users={search.users} editMode={editMode} />
        )}
      </main>
    </div>
  )
}
