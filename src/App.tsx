import { useEffect, useMemo, useState } from 'react'
import AddUser from './components/AddUser'
import ResultTable from './components/ResultTable'
import SearchForm from './components/SearchForm'
import type { User, UserDraft } from './types'
import './App.css'

const USERS_API = 'https://jsonplaceholder.typicode.com/users'

const App = () => {
  const [users, setUsers] = useState<User[]>([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    const loadUsers = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(USERS_API, { signal: controller.signal })
        if (!response.ok) {
          throw new Error('Không thể tải danh sách người dùng.')
        }
        const payload: User[] = await response.json()
        setUsers(payload)
      } catch (error_) {
        if ((error_ as Error).name === 'AbortError') {
          return
        }
        setError((error_ as Error).message || 'Đã xảy ra lỗi không xác định.')
      } finally {
        setLoading(false)
      }
    }

    void loadUsers()

    return () => controller.abort()
  }, [])

  const filteredUsers = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase()
    if (!normalizedKeyword) {
      return users
    }
    return users.filter((user: User) => {
      const haystack = `${user.name} ${user.username}`.toLowerCase()
      return haystack.includes(normalizedKeyword)
    })
  }, [keyword, users])

  const getNextId = (collection: User[]) =>
    collection.length ? Math.max(...collection.map((user: User) => user.id)) + 1 : 1

  const handleAddUser = (draft: UserDraft) => {
    setUsers((prev: User[]) => [...prev, { ...draft, id: getNextId(prev) }])
  }

  const handleEditUser = (updated: User) => {
    setUsers((prev: User[]) => prev.map((user: User) => (user.id === updated.id ? updated : user)))
  }

  const handleDeleteUser = (id: number) => {
    setUsers((prev: User[]) => prev.filter((user: User) => user.id !== id))
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Quản lý người dùng</h1>
        <p>Tổng hợp đầy đủ CRUD với React hiện đại và Hooks.</p>
      </header>

      <section className="app-controls">
        <SearchForm keyword={keyword} onChange={setKeyword} />
        <AddUser onSubmit={handleAddUser} />
      </section>

      <ResultTable
        users={filteredUsers}
        loading={loading}
        error={error}
        keyword={keyword}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />
    </div>
  )
}

export default App
