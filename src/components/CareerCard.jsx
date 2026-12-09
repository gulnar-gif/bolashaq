import CareerIcon from './CareerIcon.jsx'
import BookmarkButton from './BookmarkButton.jsx'

export default function CareerCard({ career, onOpen, saved, onToggleSave, result = false }) {
  return (
    <article className={'career-card' + (result ? ' result-card' : '')}>
      <button type="button" className="career-open" onClick={onOpen}>
        <CareerIcon id={career.id}/>
        <span className="career-card-copy">
          <span className="career-name">{career.name}</span>
          <span className="career-category">{result ? career.summary : career.category}</span>
        </span>
      </button>
      {!result && <BookmarkButton name={career.name} saved={saved} onClick={onToggleSave}/>}
    </article>
  )
}
