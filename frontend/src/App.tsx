import { useState } from 'react'
import { getUsers } from './api/github.ts'
import { SearchInput } from './components/SearchInput/SearchInput.tsx'
import { StatusMessage } from './components/StatusMessage/StatusMessage.tsx'
import { UserGrid } from './components/UserGrid/UserGrid.tsx'
import { useDebounce } from './hooks/useDebounce.ts'
import { useFetch } from './hooks/useFetch.ts'
import styles from './App.module.css'

export default function App() {
  const [input, setInput] = useState('')
  const [editMode, setEditMode] = useState(true)
  const q = useDebounce(input.trim(), 400)
  const { data, error, loading } = useFetch(q ? getUsers({ q }) : null)

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>Github Search</h1>
        <button
          className={styles.editToggle}
          type="button"
          aria-pressed={editMode}
          onClick={() => setEditMode((previous) => !previous)}
        >
          Edit mode
        </button>
      </header>
      <main className={styles.main}>
        <SearchInput value={input} onChange={setInput} />
        <StatusMessage isIdle={!q} isEmpty={data?.items.length === 0} loading={loading} error={error} />
        {data && data.items.length > 0 && (
          <UserGrid key={q} users={data.items} editMode={editMode} />
        )}
      </main>
    </div>
  )
}
