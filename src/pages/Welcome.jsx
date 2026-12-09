import { useNavigate } from 'react-router-dom'
import { useCareer } from '../context/useCareer.js'
import Button from '../components/Button.jsx'
import ScreenLayout from '../components/ScreenLayout.jsx'

// Separate exported Figma vector layers. The heading and button are real HTML.
const art = [
  ['logo-bg', 38, 59, 41], ['hero-bg', 24, 110, 342], ['hero-dot', 182, 397, 14],
  ['hero-star-1', 91, 174, 32], ['hero-star-2', 305, 342, 29], ['hero-path', 39, 121, 309],
  ['compass', 29, 54, 282], ['explore-tag', 47, 338, 89], ['discover-tag', 264, 157, 96],
  ['compass-ring', 141, 191, 132],
]

export default function Welcome() {
  const navigate = useNavigate()
  const { resetOnboarding } = useCareer()
  return (
    <ScreenLayout className="welcome-screen">
      <div className="welcome-art">
        {art.map(([name, x, y, width]) => <img key={name} className="welcome-layer" src={'/bolashaq/' + name + '.svg'} alt="" style={{ left: (x/390*100)+'%', top: ((y-52)/380*100)+'%', width: (width/390*100)+'%' }}/>)}
        <div className="wordmark">bolashaq.</div>
      </div>
      <div className="welcome-copy">
        <h1>Your future<br/><span>starts here.</span></h1>
        <p>Discover your interests, explore careers and find your own direction.</p>
      </div>
      <div className="welcome-action">
        <Button onClick={() => { resetOnboarding(); navigate('/interests') }}>Get Started</Button>
        <p className="tagline">Explore. Learn. Become.</p>
      </div>
    </ScreenLayout>
  )
}
