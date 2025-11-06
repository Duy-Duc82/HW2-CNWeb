import type { ChangeEvent } from 'react'

type SearchFormProps = {
  keyword: string
  onChange: (value: string) => void
}

const SearchForm = ({ keyword, onChange }: SearchFormProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }

  return (
    <div className="search-form">
      <input
        type="search"
        placeholder="Tìm theo name hoặc username..."
        value={keyword}
        onChange={handleChange}
        className="input"
        aria-label="Tìm kiếm người dùng"
      />
    </div>
  )
}

export default SearchForm
