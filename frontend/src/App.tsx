import { useState } from 'react'
import { SearchInput } from './components/SearchInput/SearchInput.tsx'
import { StatusMessage } from './components/StatusMessage/StatusMessage.tsx'
import { UserGrid } from './components/UserGrid/UserGrid.tsx'
import { useDebounce } from './hooks/useDebounce.ts'
import { useUsers } from './hooks/useUsers.ts'
import styles from './App.module.css'

export default function App() {
  const [input, setInput] = useState('')
  const [editMode, setEditMode] = useState(true)
  const q = useDebounce(input.trim(), 400)
  const { users, error, loading } = useUsers(q)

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
        <StatusMessage isIdle={!q} isEmpty={users?.length === 0} loading={loading} error={error} />
        {users && users.length > 0 && (
          <UserGrid key={q} users={users} editMode={editMode} />
        )}
      </main>
    </div>
  )
}
