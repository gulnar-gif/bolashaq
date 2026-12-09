// Temporary route only. Zhaniya replaces these routes with her own pages.
import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import ScreenLayout from './ScreenLayout.jsx'
import Header from './Header.jsx'
import Button from './Button.jsx'

export default function TeamScreen({ title, saved = false }) {
  const navigate = useNavigate()
  const { selectedCareerId } = useCareer()
  const back = () => navigate(saved ? '/explore' : '/career/' + selectedCareerId)
  return <ScreenLayout className="team-screen">
    <Header onBack={back}/>
    <h1>{title}</h1>
    <p>This screen will be added by Zhaniya in the next part of our project.</p>
    <Button variant="secondary" onClick={back}>Go back</Button>
  </ScreenLayout>
}
