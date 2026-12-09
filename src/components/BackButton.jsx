export default function BackButton({ onClick, label = 'Go back' }) {
  return <button type="button" className="icon-button" aria-label={label} onClick={onClick}><img src="/bolashaq/back.svg" width="44" height="44" alt=""/></button>
}
