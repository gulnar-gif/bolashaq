import './ScreenLayout.css'

export default function ScreenLayout({ children, className = '' }) {
  return (
    <main className={`screen-layout ${className}`}>
      <div className="status-bar" aria-hidden="true">
        <span>9:41</span>
        <div className="status-icons">
          <span className="signal"><i/><i/><i/><i/></span>
          <span className="wifi"/>
          <span className="battery"/>
        </div>
      </div>
      {children}
      <div className="home-indicator" aria-hidden="true"/>
    </main>
  )
}
