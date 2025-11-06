export interface Address {
  street: string
  suite: string
  city: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  address: Address
  phone: string
  website: string
}

export type UserDraft = Omit<User, 'id'>

export const createEmptyUserDraft = (): UserDraft => ({
  name: '',
  username: '',
  email: '',
  address: {
    street: '',
    suite: '',
    city: '',
  },
  phone: '',
  website: '',
})
