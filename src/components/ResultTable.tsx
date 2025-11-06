import { useMemo, useState } from 'react'
import UserFormModal from './UserFormModal'
import type { User, UserDraft } from '../types'

type ResultTableProps = {
  users: User[]
  loading: boolean
  error: string | null
  keyword: string
  onEdit: (user: User) => void
  onDelete: (id: number) => void
}

const toDraft = (user: User): UserDraft => ({
  name: user.name,
  username: user.username,
  email: user.email,
  address: {
    street: user.address.street,
    suite: user.address.suite,
    city: user.address.city,
  },
  phone: user.phone,
  website: user.website,
})

const ResultTable = ({ users, loading, error, keyword, onEdit, onDelete }: ResultTableProps) => {
  const [editing, setEditing] = useState<User | null>(null)

  const emptyStateMessage = useMemo(() => {
    if (keyword.trim()) {
      return `Không tìm thấy người dùng phù hợp với "${keyword}".`
    }
    return 'Chưa có dữ liệu, hãy thêm người dùng đầu tiên.'
  }, [keyword])

  const handleEditSubmit = (values: UserDraft) => {
    if (!editing) {
      return
    }
    onEdit({
      ...editing,
      ...values,
      address: { ...values.address },
    })
    setEditing(null)
  }

  return (
    <section className="table-card">
      <header className="table-header">
        <h2>Danh sách người dùng</h2>
        <span className="badge">{users.length}</span>
      </header>

      {loading && <div className="status">Đang tải dữ liệu...</div>}
      {error && !loading && <div className="status status-error">{error}</div>}

      {!loading && !error && users.length === 0 && <div className="status">{emptyStateMessage}</div>}

      {!loading && !error && users.length > 0 && (
        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>City</th>
                <th>Phone</th>
                <th>Website</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.address.city}</td>
                  <td>{user.phone}</td>
                  <td>{user.website}</td>
                  <td className="table-actions">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setEditing({ ...user, address: { ...user.address } })}
                    >
                      Sửa
                    </button>
                    <button type="button" className="btn btn-danger" onClick={() => onDelete(user.id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <UserFormModal
        open={Boolean(editing)}
        mode="edit"
        initialValues={editing ? toDraft(editing) : undefined}
        onCancel={() => setEditing(null)}
        onSubmit={handleEditSubmit}
      />
    </section>
  )
}

export default ResultTable
