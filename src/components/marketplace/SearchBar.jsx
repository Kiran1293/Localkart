import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function SearchBar({ initial = '' }) {
  const [text, setText] = useState(initial)
  const navigate = useNavigate()
  return (
    <form className="search-bar" role="search" onSubmit={(e) => { e.preventDefault(); navigate(`/search?q=${encodeURIComponent(text.trim())}`) }}>
      <Search size={19} aria-hidden="true" />
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search products or categories" aria-label="Search products or categories" />
      <button className="btn btn-accent">Search</button>
    </form>
  )
}
