import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CareerProvider from './context/CareerProvider.jsx'
import Welcome from './pages/Welcome.jsx'
import ChooseInterests from './pages/ChooseInterests.jsx'
import InterestQuiz from './pages/InterestQuiz.jsx'
import CareerResults from './pages/CareerResults.jsx'
import ExploreCareers from './pages/ExploreCareers.jsx'
import CareerDetails from './pages/CareerDetails.jsx'
import TeamScreen from './components/TeamScreen.jsx'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <CareerProvider>
        <Routes>
          <Route path="/" element={<Welcome/>}/>
          <Route path="/interests" element={<ChooseInterests/>}/>
          <Route path="/quiz" element={<InterestQuiz/>}/>
          <Route path="/results" element={<CareerResults/>}/>
          <Route path="/explore" element={<ExploreCareers/>}/>
          <Route path="/career/:id" element={<CareerDetails/>}/>
          {/* Zhaniya: replace only these six temporary routes. */}
          <Route path="/compare" element={<TeamScreen title="Compare Careers"/>}/>
          <Route path="/try-job" element={<TeamScreen title="Try a Job"/>}/>
          <Route path="/feedback" element={<TeamScreen title="Task Feedback"/>}/>
          <Route path="/roadmap" element={<TeamScreen title="Career Roadmap"/>}/>
          <Route path="/saved" element={<TeamScreen title="Saved Careers" saved/>}/>
          <Route path="/empty" element={<TeamScreen title="Empty State" saved/>}/>
          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </CareerProvider>
    </BrowserRouter>
  )
}
