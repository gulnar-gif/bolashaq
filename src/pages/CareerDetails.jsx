import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { getCareer } from '../data/careers.js'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import Header from '../components/Header.jsx'
import CareerIcon from '../components/CareerIcon.jsx'
import BookmarkButton from '../components/BookmarkButton.jsx'
import Button from '../components/Button.jsx'

export default function CareerDetails() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const career = getCareer(id)
  const { savedCareers, toggleSaved, detailOrigin, startCompare, startJob, startRoadmap, savedCount } = useCareer()
  if (!career) return <Navigate to="/explore" replace/>
  const origin = location.state?.from || detailOrigin
  function goBack() {
    if (origin === 'results') navigate('/results')
    else if (origin === 'saved') navigate(savedCount ? '/saved' : '/empty')
    else if (origin === 'compare') navigate('/compare')
    else navigate('/explore')
  }
  return (
    <ScreenLayout className="detail-screen">
      <Header onBack={goBack} right={<BookmarkButton name={career.name} saved={savedCareers.includes(career.id)} onClick={() => toggleSaved(career.id)}/>}/>
      <div className="career-profile"><span>CAREER PROFILE</span><CareerIcon id={career.id}/><strong>{career.category}</strong></div>
      <h1>{career.name}</h1>
      <p className="career-description">{career.description}</p>
      <section className="detail-section"><h2>Daily responsibilities</h2><ul>{career.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="detail-section"><h2>Required skills</h2><p>{career.skills}</p></section>
      <div className="detail-actions">
        <Button variant="secondary" onClick={() => { startCompare(career.id, origin); navigate('/compare') }}>Compare Careers</Button>
        <Button variant="sage" onClick={() => { startJob(career.id); navigate('/try-job') }}>Try a Job</Button>
        <Button onClick={() => { startRoadmap(career.id); navigate('/roadmap') }}>View Roadmap</Button>
      </div>
    </ScreenLayout>
  )
}
