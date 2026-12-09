import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useCareer } from '../context/useCareer.js'
import { getCareer } from '../data/careers.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import Header from '../components/Header.jsx'
import CareerIcon from '../components/CareerIcon.jsx'
import Button from '../components/Button.jsx'

function CareerChoice({ career, onOpen }) {
  return <button type="button" className="compare-choice" onClick={onOpen}>
    <CareerIcon id={career.id} size={44}/>
    <strong>{career.name}</strong><span>{career.category}</span>
  </button>
}
function ComparisonRow({ title, first, second }) {
  return <section className="comparison-row"><h3>{title}</h3><div className="comparison-columns"><p>{first}</p><p>{second}</p></div></section>
}
export default function CompareCareers() {
  const navigate = useNavigate()
  const { compareAId, compareBId, compareOrigin, changeComparedCareer, selectCareer } = useCareer()
  const careerA = getCareer(compareAId)
  const careerB = getCareer(compareBId)
  if (!careerA || !careerB) return null
  function openCareer(career) {
    selectCareer(career.id, 'compare')
    navigate('/career/' + career.id, { state: { from: 'compare' } })
  }
  function goBack() {
    navigate('/career/' + careerA.id, { state: { from: compareOrigin || 'explore' } })
  }
  return <ScreenLayout className="zhaniya-screen compare-screen">
    <Header onBack={goBack}/>
    <h1>Compare Careers</h1>
    <div className="compare-choice-grid">
      <CareerChoice career={careerA} onOpen={() => openCareer(careerA)}/>
      <CareerChoice career={careerB} onOpen={() => openCareer(careerB)}/>
    </div>
    <div className="comparison-panel">
      <div className="comparison-heading"><span>{careerA.shortName}</span><span>{careerB.shortName}</span></div>
      <ComparisonRow title="Daily responsibilities" first={careerA.comparisonTasks} second={careerB.comparisonTasks}/>
      <ComparisonRow title="Required skills" first={careerA.comparisonSkills} second={careerB.comparisonSkills}/>
      <ComparisonRow title="Learning directions" first={careerA.learning} second={careerB.learning}/>
    </div>
    <section className="skills-focus">
      <h2>Skills focus</h2><div><strong>{careerA.focus}</strong><strong>{careerB.focus}</strong></div>
      <p>Two example strengths to explore.</p>
    </section>
    <div className="compare-actions">
      <button type="button" className="text-button compare-change" onClick={changeComparedCareer}>Change Career</button>
      <Button onClick={() => openCareer(careerA)}>Explore Career Details <ArrowRight size={18}/></Button>
    </div>
  </ScreenLayout>
}
