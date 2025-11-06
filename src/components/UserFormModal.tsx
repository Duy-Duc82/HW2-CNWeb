import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { createEmptyUserDraft, type UserDraft } from '../types'

type Mode = 'create' | 'edit'

type UserFormModalProps = {
  open: boolean
  mode: Mode
  initialValues?: UserDraft
  onCancel: () => void
  onSubmit: (values: UserDraft) => void
}

type FieldErrors = Partial<Record<keyof UserDraft, string>> & {
  address?: Partial<Record<keyof UserDraft['address'], string>>
}

const ensureDraft = (values?: UserDraft): UserDraft =>
  values
    ? {
        ...values,
        address: { ...values.address },
      }
    : createEmptyUserDraft()

const UserFormModal = ({
  open,
  mode,
  initialValues,
  onCancel,
  onSubmit,
}: UserFormModalProps) => {
  const [formState, setFormState] = useState<UserDraft>(() => ensureDraft(initialValues))
  const [errors, setErrors] = useState<FieldErrors>({})

  useEffect(() => {
    if (open) {
      setFormState(ensureDraft(initialValues))
      setErrors({})
    }
  }, [initialValues, open])

  const dialogTitle = useMemo(
    () => (mode === 'create' ? 'Thêm người dùng' : 'Cập nhật người dùng'),
    [mode],
  )

  if (!open) {
    return null
  }

  const validate = (values: UserDraft): boolean => {
    const nextErrors: FieldErrors = {}
    if (!values.name.trim()) {
      nextErrors.name = 'Vui lòng nhập tên.'
    }
    if (!values.username.trim()) {
      nextErrors.username = 'Vui lòng nhập username.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleDirectChange = (key: keyof UserDraft) => (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target
    setFormState((prev: UserDraft) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleAddressChange =
    (key: keyof UserDraft['address']) => (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target
      setFormState((prev: UserDraft) => ({
      ...prev,
      address: {
        ...prev.address,
        [key]: value,
      },
    }))
    }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalized: UserDraft = {
      ...formState,
      name: formState.name.trim(),
      username: formState.username.trim(),
      email: formState.email.trim(),
      address: {
        street: formState.address.street.trim(),
        suite: formState.address.suite.trim(),
        city: formState.address.city.trim(),
      },
      phone: formState.phone.trim(),
      website: formState.website.trim(),
    }

    if (!validate(normalized)) {
      return
    }

    onSubmit(normalized)
  }

  const renderError = (message?: string) =>
    message ? <span className="field-error">{message}</span> : null

  return (
    <div className="modal-overlay" role="presentation">
      <div className="modal" role="dialog" aria-modal="true" aria-label={dialogTitle}>
        <header className="modal-header">
          <h3>{dialogTitle}</h3>
        </header>
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="form-field">
              <span>Tên</span>
              <input id="name" type="text" value={formState.name} onChange={handleDirectChange('name')} />
              {renderError(errors.name)}
            </label>
            <label className="form-field">
              <span>Username</span>
              <input
                id="username"
                type="text"
                value={formState.username}
                onChange={handleDirectChange('username')}
              />
              {renderError(errors.username)}
            </label>
            <label className="form-field">
              <span>Email</span>
              <input id="email" type="email" value={formState.email} onChange={handleDirectChange('email')} />
            </label>
            <label className="form-field">
              <span>Điện thoại</span>
              <input id="phone" type="tel" value={formState.phone} onChange={handleDirectChange('phone')} />
            </label>
            <label className="form-field">
              <span>Website</span>
              <input id="website" type="url" value={formState.website} onChange={handleDirectChange('website')} />
            </label>
          </div>

          <fieldset className="form-fieldset">
            <legend>Địa chỉ</legend>
            <div className="form-grid address-grid">
              <label className="form-field">
                <span>Street</span>
                <input
                  id="street"
                  type="text"
                  value={formState.address.street}
                  onChange={handleAddressChange('street')}
                />
              </label>
              <label className="form-field">
                <span>Suite</span>
                <input
                  id="suite"
                  type="text"
                  value={formState.address.suite}
                  onChange={handleAddressChange('suite')}
                />
              </label>
              <label className="form-field">
                <span>City</span>
                <input id="city" type="text" value={formState.address.city} onChange={handleAddressChange('city')} />
              </label>
            </div>
          </fieldset>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Hủy
            </button>
            <button type="submit" className="btn btn-primary">
              {mode === 'create' ? 'Thêm người dùng' : 'Lưu thay đổi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserFormModal
