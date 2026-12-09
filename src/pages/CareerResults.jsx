import { Navigate, useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import { questions } from '../data/quiz.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import BackButton from '../components/BackButton.jsx'
import CareerCard from '../components/CareerCard.jsx'
import Button from '../components/Button.jsx'

export default function CareerResults() {
  const navigate = useNavigate()
  const { quizComplete, recommendedCareers, selectCareer, setQuizIndex } = useCareer()
  if (!quizComplete) return <Navigate to="/quiz" replace/>
  return (
    <ScreenLayout className="results-screen">
      <BackButton onClick={() => { setQuizIndex(questions.length - 1); navigate('/quiz') }}/>
      <h1>Discover your career options.</h1>
      <div className="result-list">
        {recommendedCareers.map(career => <CareerCard key={career.id} career={career} result onOpen={() => {
          selectCareer(career.id, 'results')
          navigate('/career/' + career.id, { state: { from: 'results' } })
        }}/>)}
      </div>
      <div className="results-footer">
        <Button onClick={() => navigate('/explore')}>Explore All Careers</Button>
        <p>These suggestions are for exploration, not a professional assessment.</p>
      </div>
    </ScreenLayout>
  )
}
