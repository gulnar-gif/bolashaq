import { useNavigate } from 'react-router-dom'
import { careers } from '../data/careers.js'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import BackButton from '../components/BackButton.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import InterestCard from '../components/InterestCard.jsx'
import Button from '../components/Button.jsx'

export default function ChooseInterests() {
  const navigate = useNavigate()
  const { selectedInterests, toggleInterest, resetQuiz } = useCareer()
  return (
    <ScreenLayout className="interests-screen">
      <div className="screen-header"><BackButton onClick={() => navigate('/')}/><span className="step-label">STEP 01 /03</span></div>
      <ProgressBar value={1} max={10} label="Onboarding progress"/>
      <h1>What interests you?</h1>
      <p className="interest-description">Choose the topics you enjoy. You can choose more than one.</p>
      <div className="interest-grid">
        {careers.map(career => <InterestCard key={career.id} career={career} selected={selectedInterests.includes(career.id)} onClick={() => toggleInterest(career.id)}/>)}
      </div>
      <div className="interest-footer">
        <p aria-live="polite">{selectedInterests.length ? selectedInterests.length + ' interest' + (selectedInterests.length === 1 ? '' : 's') + ' selected.' : 'Select at least one interest to continue.'}</p>
        <Button disabled={!selectedInterests.length} onClick={() => { resetQuiz(); navigate('/quiz') }}>Continue <span aria-hidden="true">→</span></Button>
      </div>
    </ScreenLayout>
  )
}
