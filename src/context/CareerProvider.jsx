import { useState, useEffect } from 'react'
import { CareerContext } from './useCareer.js'
import { careers, getCareer } from '../data/careers.js'
import { questions, getScores, getRecommendations } from '../data/quiz.js'
import { jobTasks } from '../data/activities.js'

const storageKey = 'bolashaq-saved-careers'
const emptyAnswers = () => Array(questions.length).fill(null)

function readSaved() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(stored) ? [...new Set(stored.map(Number).filter(id => getCareer(id)))] : []
  } catch {
    return []
  }
}

export default function CareerProvider({ children }) {
  const [selectedInterests, setSelectedInterests] = useState([])
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState(emptyAnswers)
  const [savedCareers, setSavedCareers] = useState(readSaved)
  const [selectedCareerId, setSelectedCareerId] = useState(1)
  const [detailOrigin, setDetailOrigin] = useState('explore')
  const [compareAId, setCompareAId] = useState(1)
  const [compareBId, setCompareBId] = useState(2)
  const [compareOrigin, setCompareOrigin] = useState('explore')
  const [roadmapFrom, setRoadmapFrom] = useState('detail')
  const [jobAnswer, setJobAnswer] = useState(0)

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(savedCareers)) } catch { /* storage may be disabled */ }
  }, [savedCareers])

  function toggleInterest(id) {
    setSelectedInterests(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
  }
  function resetQuiz() {
    setQuizIndex(0)
    setQuizAnswers(emptyAnswers())
  }
  function resetOnboarding() {
    setSelectedInterests([])
    resetQuiz()
  }
  function selectAnswer(careerId) {
    if (!getCareer(careerId)) return
    setQuizAnswers(previous => previous.map((answer, index) => index === quizIndex ? careerId : answer))
  }
  function toggleSaved(id) {
    setSavedCareers(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id])
  }
  function saveCareer(id) {
    if (getCareer(id)) setSavedCareers(previous => previous.includes(id) ? previous : [...previous, id])
  }
  function removeCareer(id) {
    setSavedCareers(previous => previous.filter(item => item !== id))
  }
  function selectCareer(id, origin = 'explore') {
    if (getCareer(id)) {
      setSelectedCareerId(id)
      setDetailOrigin(origin)
    }
  }
  function startCompare(id, origin = detailOrigin) {
    setSelectedCareerId(id)
    if (origin !== 'compare' || (compareAId !== id && compareBId !== id)) {
      setCompareAId(id)
      setCompareBId(careers.find(career => career.id === id % careers.length + 1).id)
      setCompareOrigin(origin)
    }
  }
  function changeComparedCareer() {
    setCompareBId(previous => {
      let next = previous % careers.length + 1
      if (next === compareAId) next = next % careers.length + 1
      return next
    })
  }
  function startJob(id) {
    setSelectedCareerId(id)
    setJobAnswer(0)
  }
  function startRoadmap(id, from = 'detail') {
    setSelectedCareerId(id)
    setRoadmapFrom(from)
  }

  const selectedCareer = getCareer(selectedCareerId) || careers[0]
  const jobTask = jobTasks[selectedCareer.id]
  const feedbackCorrect = jobAnswer !== 0 && jobAnswer === jobTask.correctAnswer
  const value = {
    selectedInterests, toggleInterest, resetOnboarding,
    quizIndex, setQuizIndex, quizAnswers, selectAnswer, resetQuiz,
    careerScores: getScores(quizAnswers),
    recommendedCareers: getRecommendations(quizAnswers),
    quizComplete: quizAnswers.every(answer => answer !== null),
    savedCareers, savedCount: savedCareers.length, toggleSaved, saveCareer, removeCareer,
    selectedCareerId, selectedCareer, selectCareer, detailOrigin, setDetailOrigin,
    compareAId, compareBId, compareOrigin, setCompareAId, setCompareBId, startCompare, changeComparedCareer,
    roadmapFrom, startRoadmap,
    jobAnswer, setJobAnswer, startJob, jobTask, feedbackCorrect,
    feedbackTitle: feedbackCorrect ? 'Great work!' : 'Good try!',
  }
  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
}
