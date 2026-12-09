import { useNavigate } from 'react-router-dom'
import { Check, Lightbulb } from 'lucide-react'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import BackButton from '../components/BackButton.jsx'
import Button from '../components/Button.jsx'

export default function TaskFeedback() {
  const navigate = useNavigate()
  const { selectedCareerId, feedbackCorrect, feedbackTitle, jobTask, setJobAnswer, startRoadmap } = useCareer()
  function retry() { setJobAnswer(0); navigate('/try-job') }
  function viewRoadmap() { startRoadmap(selectedCareerId, 'feedback'); navigate('/roadmap') }
  return <ScreenLayout className="zhaniya-screen feedback-screen">
    <BackButton onClick={() => navigate('/try-job')}/>
    <div className={'feedback-symbol ' + (feedbackCorrect ? 'is-correct' : 'needs-practice')} aria-hidden="true">
      {feedbackCorrect ? <Check size={48} strokeWidth={3}/> : <Lightbulb size={44} strokeWidth={2.2}/>}
    </div>
    <h1>{feedbackTitle}</h1>
    <p className="feedback-summary">{feedbackCorrect ? jobTask.reason : 'Every task is a chance to learn. ' + jobTask.reason}</p>
    <section className="feedback-points" aria-label="What you can learn">
      {jobTask.feedbackPoints.map(([title, description], index) => <article className="feedback-point" key={title}>
        <span className={'feedback-number tone-' + (index % 2 === 0 ? 'sage' : 'yellow')}>{index + 1}</span>
        <div><h2>{title}</h2><p>{description}</p></div>
      </article>)}
    </section>
    <div className="feedback-actions">
      <Button variant="sage" onClick={retry}>Try Again</Button>
      <Button onClick={viewRoadmap}>View Roadmap</Button>
    </div>
  </ScreenLayout>
}
