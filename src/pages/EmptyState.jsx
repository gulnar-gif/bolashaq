import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import Header from '../components/Header.jsx'
import BottomNavigation from '../components/BottomNavigation.jsx'
import Button from '../components/Button.jsx'

export default function EmptyState() {
  const navigate = useNavigate()
  const { savedCount } = useCareer()
  useEffect(() => { if (savedCount > 0) navigate('/saved', { replace: true }) }, [savedCount, navigate])
  if (savedCount > 0) return null
  return <ScreenLayout className="zhaniya-screen empty-state-screen">
    <Header onBack={() => navigate('/explore')}/>
    <h1>Saved Careers</h1>
    <div className="empty-state-content">
      <div className="empty-bookmark" aria-hidden="true"><img src="/bolashaq/bookmark.svg" width="56" height="56" alt=""/></div>
      <h2>No saved careers yet.</h2>
      <p>Save the careers you like and return to them anytime.</p>
      <Button onClick={() => navigate('/explore')}>Explore Careers</Button>
    </div>
    <BottomNavigation active="saved"/>
  </ScreenLayout>
}
