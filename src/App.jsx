import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [showHome, setShowHome] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowHome(true), 5000)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main className="game-screen">
      <div className="screen-frame">
        <img
          className="screen-image"
          src={showHome ? '/home.jpeg' : '/splash.jpeg'}
          alt={showHome ? 'Beranda Dolan PTI' : 'Loading Dolan PTI'}
        />
        {!showHome && (
          <div className="loading-track" aria-label="Memuat aplikasi">
            <div className="loading-fill" />
          </div>
        )}
      </div>
    </main>
  )
}

export default App
