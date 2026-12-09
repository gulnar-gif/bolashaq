import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { careers, categories } from '../data/careers.js'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from '../components/ScreenLayout.jsx'
import CategoryChip from '../components/CategoryChip.jsx'
import CareerCard from '../components/CareerCard.jsx'
import BottomNavigation from '../components/BottomNavigation.jsx'

export default function ExploreCareers() {
  const navigate = useNavigate()
  const { quizComplete, savedCareers, toggleSaved, selectCareer } = useCareer()
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const visible = careers.filter(career => (category === 'All' || career.category === category) &&
    (career.name + ' ' + career.category).toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <ScreenLayout className="explore-screen">
      <header className="explore-heading">
        <div className="explore-top"><p className="eyebrow">✦ FIND YOUR FUTURE</p>{quizComplete && <button type="button" className="text-button" onClick={() => navigate('/results')}>‹ Results</button>}</div>
        <h1>Explore Careers</h1>
      </header>
      <div className="category-list">{['All', ...categories].map(item => <CategoryChip key={item} selected={category === item} onClick={() => setCategory(item)}>{item}</CategoryChip>)}</div>
      <label className="search-field"><img src="/bolashaq/search.svg" width="24" height="24" alt=""/><input type="search" placeholder="Find a career…" aria-label="Find a career" value={search} onChange={event => setSearch(event.target.value)}/></label>
      <div className="career-list">
        {visible.map(career => <CareerCard key={career.id} career={career} saved={savedCareers.includes(career.id)}
          onToggleSave={() => toggleSaved(career.id)}
          onOpen={() => { selectCareer(career.id, 'explore'); navigate('/career/' + career.id, { state: { from: 'explore' } }) }}/>)}
        {!visible.length && <p className="no-matches">No careers found. Try another search.</p>}
      </div>
      <BottomNavigation onExplore={() => { setCategory('All'); setSearch('') }}/>
    </ScreenLayout>
  )
}
