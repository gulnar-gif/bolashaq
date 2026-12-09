import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import Header from '../components/Header.jsx'
import Button from '../components/Button.jsx'

function Poster({ option, selected, onClick }) {
  const isClear = option === 2
  return <button type="button" className={'poster-option' + (selected ? ' is-selected' : '')} onClick={onClick} aria-pressed={selected}>
    <div className={'poster-art ' + (isClear ? 'poster-clear' : 'poster-flat')}>
      {isClear ? <>
        <strong className="poster-brand">DESIGN CLUB</strong>
        <strong className="poster-message">Make<br/>something<br/>new.</strong>
        <strong className="poster-time">FRIDAY · 4 PM</strong>
        <span className="poster-details">School art room<br/>Everyone welcome</span>
      </> : <div className="poster-flat-copy"><span>Friday · 4 pm</span><span>School art room</span><span>Everyone welcome</span><span>Make something new.</span><span>Design club</span></div>}
    </div>
    <span className="poster-answer"><span className="radio-dot"/><span>Option {isClear ? 'B' : 'A'}</span></span>
  </button>
}
export default function TryAJob() {
  const navigate = useNavigate()
  const { selectedCareerId, jobTask, jobAnswer, setJobAnswer } = useCareer()
  const isDesigner = selectedCareerId === 1
  function submitAnswer() {
    if (jobAnswer) navigate('/feedback')
  }
  return <ScreenLayout className="zhaniya-screen try-job-screen">
    <Header onBack={() => navigate(-1)}/>
    <h1>{jobTask.title}</h1>
    <div className="task-duration">2–3 minutes</div>
    <p className="task-prompt">{jobTask.prompt}</p>
    {isDesigner ? <div className="poster-grid" role="group" aria-label="Choose a poster layout">
      <Poster option={1} selected={jobAnswer === 1} onClick={() => setJobAnswer(1)}/>
      <Poster option={2} selected={jobAnswer === 2} onClick={() => setJobAnswer(2)}/>
    </div> : <div className="scenario-options" role="group" aria-label="Choose the best response">
      {jobTask.choices.map((choice, index) => <button type="button" key={choice} className={'scenario-option' + (jobAnswer === index + 1 ? ' is-selected' : '')}
        aria-pressed={jobAnswer === index + 1} onClick={() => setJobAnswer(index + 1)}>
        <span className="scenario-option-top"><span className="radio-dot"/><strong>Option {index === 0 ? 'A' : 'B'}</strong></span><span>{choice}</span>
      </button>)}
    </div>}
    <p className="selection-hint" aria-live="polite">{jobAnswer ? 'Your answer is selected.' : 'Select one option to continue.'}</p>
    <div className="try-job-action"><Button disabled={!jobAnswer} onClick={submitAnswer}>Submit Answer</Button></div>
  </ScreenLayout>
}
