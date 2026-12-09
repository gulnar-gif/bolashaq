import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'

export default function BottomNavigation({ active = 'explore', onExplore }) {
  const navigate = useNavigate()
  const { savedCount } = useCareer()
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <button type="button" className={active === 'explore' ? 'active' : ''} aria-current={active === 'explore' ? 'page' : undefined}
        onClick={() => { if (onExplore) onExplore(); else navigate('/explore') }}>
        <img src="/bolashaq/explore-tab-icon.svg" width="24" height="24" alt=""/>Explore
      </button>
      <button type="button" className={active === 'saved' ? 'active' : ''} aria-current={active === 'saved' ? 'page' : undefined}
        onClick={() => navigate(savedCount ? '/saved' : '/empty')}>
        <img src="/bolashaq/saved-tab-icon.svg" width="24" height="24" alt=""/>Saved
      </button>
    </nav>
  )
}
