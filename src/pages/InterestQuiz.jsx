import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import { questions } from '../data/quiz.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import BackButton from '../components/BackButton.jsx'
import CareerIcon from '../components/CareerIcon.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import Button from '../components/Button.jsx'

export default function InterestQuiz() {
  const navigate = useNavigate()
  const { quizIndex, setQuizIndex, quizAnswers, selectAnswer } = useCareer()
  const question = questions[quizIndex]
  const answer = quizAnswers[quizIndex]

  function goBack() {
    if (quizIndex === 0) navigate('/interests')
    else setQuizIndex(quizIndex - 1)
  }
  function nextQuestion() {
    if (!answer) return
    if (quizIndex === questions.length - 1) navigate('/results')
    else setQuizIndex(quizIndex + 1)
  }
  return (
    <ScreenLayout className="quiz-screen">
      <BackButton onClick={goBack}/>
      <ProgressBar value={quizIndex + 1} max={questions.length} label="Quiz progress"/>
      <p className="question-count">Question {quizIndex + 1} of {questions.length}</p>
      <div className="question-box">
        <p className="eyebrow">✦ DISCOVER YOURSELF</p>
        <h1>{question.text}</h1>
      </div>
      <div className="quiz-options" role="group" aria-label="Choose one answer">
        {question.options.map(option => <button type="button" key={option.careerId} className={'quiz-option' + (answer === option.careerId ? ' is-selected' : '')}
          aria-pressed={answer === option.careerId} onClick={() => selectAnswer(option.careerId)}>
          <CareerIcon id={option.careerId} size={40}/><span className="answer-label">{option.label}</span><span className="radio-dot"/>
        </button>)}
      </div>
      <div className="quiz-footer"><Button disabled={!answer} onClick={nextQuestion}>{quizIndex === questions.length - 1 ? 'See Results' : 'Next Question'}</Button></div>
    </ScreenLayout>
  )
}
