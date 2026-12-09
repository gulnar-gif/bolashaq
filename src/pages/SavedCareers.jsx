import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import { getCareer } from '../data/careers.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import Header from '../components/Header.jsx'
import CareerIcon from '../components/CareerIcon.jsx'
import BookmarkButton from '../components/BookmarkButton.jsx'
import BottomNavigation from '../components/BottomNavigation.jsx'

export default function SavedCareers() {
  const navigate = useNavigate()
  const { savedCareers, removeCareer, selectCareer } = useCareer()
  const careers = savedCareers.map(getCareer).filter(Boolean)
  function removeSaved(id) {
    removeCareer(id)
    if (careers.length === 1) navigate('/empty', { replace: true })
  }
  function openCareer(career) {
    selectCareer(career.id, 'saved')
    navigate('/career/' + career.id, { state: { from: 'saved' } })
  }
  return <ScreenLayout className="zhaniya-screen saved-screen">
    <Header onBack={() => navigate('/explore')}/>
    <h1>Saved Careers</h1>
    <p className="saved-instruction">Tap a career to view its details.</p>
    <div className="saved-list">
      {careers.map(career => <article className="saved-career-card" key={career.id}>
        <button type="button" className="saved-career-open" onClick={() => openCareer(career)}>
          <CareerIcon id={career.id}/><span><strong>{career.name}</strong><small>{career.category}</small></span>
        </button>
        <BookmarkButton saved name={career.name} onClick={() => removeSaved(career.id)}/>
      </article>)}
    </div>
    <BottomNavigation active="saved"/>
  </ScreenLayout>
}
