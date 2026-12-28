import { useState } from 'react'
import { SearchStatus } from './components/SearchStatus.tsx'
import { UserResults } from './components/UserResults.tsx'
import { getUsers } from './api/github.ts'
import { useDebounce } from './hooks/useDebounce.ts'
import { useFetch } from './hooks/useFetch.ts'

export default function App() {
  const [input, setInput] = useState('')
  const [editMode, setEditMode] = useState(true)
  const q = useDebounce(input.trim(), 400)
  const { data, error, loading } = useFetch(q ? getUsers({ q }) : null)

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
        <SearchStatus isIdle={!q} isEmpty={data?.items.length === 0} loading={loading} error={error} />
        {data && data.items.length > 0 && (
          <UserResults key={q} users={data.items} editMode={editMode} />
        )}
      </main>
    </div>
  )
}
