import { useState } from 'react'
import { SearchInput } from '../../components/atoms/SearchInput/SearchInput.tsx'
import { StatusMessage } from '../../components/molecules/StatusMessage/StatusMessage.tsx'
import { Header } from '../../components/organisms/Header/Header.tsx'
import { UserGrid } from '../../components/organisms/UserGrid/UserGrid.tsx'
import { PageLayout } from '../../components/templates/PageLayout/PageLayout.tsx'
import { useDebounce } from '../../hooks/useDebounce.ts'
import { useUserSearch } from '../../hooks/useUserSearch.ts'

export function SearchPage() {
  const [input, setInput] = useState('')
  const [editMode, setEditMode] = useState(true)
  const q = useDebounce(input.trim(), 400)
  const { users, error, loading } = useUserSearch(q)

  return (
    <PageLayout
      header={
        <Header
          title="Github Search"
          editMode={editMode}
          onToggleEditMode={() => setEditMode((previous) => !previous)}
        />
      }
    >
      <SearchInput value={input} onChange={setInput} />
      <StatusMessage isIdle={!q} isEmpty={users?.length === 0} loading={loading} error={error} />
      {users && users.length > 0 && <UserGrid key={q} users={users} editMode={editMode} />}
    </PageLayout>
  )
}
