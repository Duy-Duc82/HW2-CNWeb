import { useState } from 'react'
import { createEmptyUserDraft, type UserDraft } from '../types'
import UserFormModal from './UserFormModal'

type AddUserProps = {
  onSubmit: (user: UserDraft) => void
}

const AddUser = ({ onSubmit }: AddUserProps) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<UserDraft>(() => createEmptyUserDraft())

  const handleSubmit = (values: UserDraft) => {
    onSubmit(values)
    setOpen(false)
    setDraft(createEmptyUserDraft())
  }

  const handleOpen = () => {
    setDraft(createEmptyUserDraft())
    setOpen(true)
  }

  return (
    <div className="add-user">
      <button type="button" className="btn btn-primary" onClick={handleOpen}>
        Thêm người dùng
      </button>
      <UserFormModal
        open={open}
        mode="create"
        initialValues={draft}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  )
}

export default AddUser
