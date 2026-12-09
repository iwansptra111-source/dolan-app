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
      <img
        className="screen-image"
        src={showHome ? '/home.jpeg' : '/splash.jpeg'}
        alt={showHome ? 'Beranda Dolan PTI' : 'Loading Dolan PTI'}
      />
    </main>
  )
}

export default App
