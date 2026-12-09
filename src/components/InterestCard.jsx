import CareerIcon from './CareerIcon.jsx'

export default function InterestCard({ career, selected, onClick }) {
  return (
    <button type="button" className={'interest-card' + (selected ? ' is-selected' : '')} onClick={onClick} aria-pressed={selected}>
      <span className="interest-top"><CareerIcon id={career.id}/><span className="radio-dot"/></span>
      <span>{career.category}</span>
    </button>
  )
}
