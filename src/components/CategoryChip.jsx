export default function CategoryChip({ children, selected, onClick }) {
  return <button type="button" className={'category-chip' + (selected ? ' is-selected' : '')} aria-pressed={selected} onClick={onClick}>{children}</button>
}
