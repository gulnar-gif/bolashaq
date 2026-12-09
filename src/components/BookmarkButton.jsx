import { Bookmark } from 'lucide-react'

export default function BookmarkButton({ saved, onClick, name = 'career' }) {
  return (
    <button type="button" className="icon-button bookmark-button" onClick={onClick}
      aria-pressed={saved} aria-label={(saved ? 'Remove ' : 'Save ') + name}>
      {saved ? <Bookmark size={24} fill="currentColor" strokeWidth={1.8}/> : <img src="/bolashaq/bookmark.svg" width="44" height="44" alt=""/>}
    </button>
  )
}
