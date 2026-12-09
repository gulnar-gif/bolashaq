import BackButton from './BackButton.jsx'

export default function Header({ title, onBack, right }) {
  return <header className="screen-header"><BackButton onClick={onBack}/>{title && <h2>{title}</h2>}{right}</header>
}
