import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CareerProvider from './context/CareerProvider.jsx'
import Welcome from './pages/Welcome.jsx'
import ChooseInterests from './pages/ChooseInterests.jsx'
import InterestQuiz from './pages/InterestQuiz.jsx'
import CareerResults from './pages/CareerResults.jsx'
import ExploreCareers from './pages/ExploreCareers.jsx'
import CareerDetails from './pages/CareerDetails.jsx'
import CompareCareers from './pages/CompareCareers.jsx'
import TryAJob from './pages/TryAJob.jsx'
import TaskFeedback from './pages/TaskFeedback.jsx'
import CareerRoadmap from './pages/CareerRoadmap.jsx'
import SavedCareers from './pages/SavedCareers.jsx'
import EmptyState from './pages/EmptyState.jsx'
import './App.css'
import './styles/zhaniya.css'

export default function App() {
  return <BrowserRouter><CareerProvider><Routes>
    <Route path="/" element={<Welcome/>}/>
    <Route path="/interests" element={<ChooseInterests/>}/>
    <Route path="/quiz" element={<InterestQuiz/>}/>
    <Route path="/results" element={<CareerResults/>}/>
    <Route path="/explore" element={<ExploreCareers/>}/>
    <Route path="/career/:id" element={<CareerDetails/>}/>
    <Route path="/compare" element={<CompareCareers/>}/>
    <Route path="/try-job" element={<TryAJob/>}/>
    <Route path="/feedback" element={<TaskFeedback/>}/>
    <Route path="/roadmap" element={<CareerRoadmap/>}/>
    <Route path="/saved" element={<SavedCareers/>}/>
    <Route path="/empty" element={<EmptyState/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></CareerProvider></BrowserRouter>
}
