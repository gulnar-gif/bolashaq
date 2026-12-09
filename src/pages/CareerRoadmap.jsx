import { useNavigate } from 'react-router-dom'
import { BookOpen, PenTool, Palette, Briefcase } from 'lucide-react'
import { useCareer } from '../context/useCareer.js'
import { roadmaps } from '../data/activities.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import Header from '../components/Header.jsx'
import Button from '../components/Button.jsx'

const stepIcons = [BookOpen, PenTool, Palette, Briefcase]
export default function CareerRoadmap() {
  const navigate = useNavigate()
  const { selectedCareer, selectedCareerId, roadmapFrom, detailOrigin, saveCareer } = useCareer()
  const steps = roadmaps[selectedCareerId] || roadmaps[1]
  function goBack() {
    if (roadmapFrom === 'feedback') navigate('/feedback')
    else if (roadmapFrom === 'detail') navigate('/career/' + selectedCareerId, { state: { from: detailOrigin } })
    else if (roadmapFrom === 'saved') navigate('/saved')
    else if (roadmapFrom === 'compare') navigate('/compare')
    else navigate('/explore')
  }
  function saveAndOpenSaved() { saveCareer(selectedCareerId); navigate('/saved') }
  return <ScreenLayout className="zhaniya-screen roadmap-screen">
    <Header onBack={goBack}/>
    <h1>Your next steps.</h1>
    <section className="roadmap-career"><span>CAREER</span><strong>{selectedCareer.name}</strong></section>
    <div className="roadmap-timeline">
      {steps.map(([title, description], index) => {
        const StepIcon = stepIcons[index]
        return <article className="roadmap-step" key={title}>
          <div className="roadmap-marker">{index + 1}</div>
          <div className={'roadmap-icon tone-' + (index % 2 === 0 ? 'sage' : 'yellow')}><StepIcon size={25} strokeWidth={1.8}/></div>
          <div className="roadmap-copy"><h2>{title}</h2><p>{description}</p></div>
        </article>
      })}
    </div>
    <div className="roadmap-action"><Button onClick={saveAndOpenSaved}>Save Career</Button></div>
  </ScreenLayout>
}
