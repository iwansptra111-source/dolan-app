import { useEffect, useState } from 'react'
import LatihanKuis from './Latihan.jsx'
import './App.css'

function App() {
  const [screen, setScreen] = useState('loading')

  useEffect(() => {
    const timer = window.setTimeout(() => setScreen('home'), 3000)
    return () => window.clearTimeout(timer)
  }, [])

  if (screen === 'quiz') {
    return <LatihanKuis onHome={() => setScreen('home')} />
  }

  return (
    <main className="game-shell" aria-label="Dolan PTI">
      {screen === 'loading' ? (
        <section className="art-screen" aria-label="Memuat Dolan PTI">
          <img className="screen-art" src="/splash.jpeg" alt="Memuat Dolan PTI" />
          <div className="loading-track" role="progressbar" aria-label="Memuat aplikasi">
            <div className="loading-fill" />
          </div>
        </section>
      ) : (
        <section className="art-screen" aria-label="Beranda Dolan PTI">
          <img className="screen-art" src="/home.jpeg" alt="Beranda Dolan PTI" />
          <button className="hotspot start-hit" aria-label="Mulai latihan" onClick={() => setScreen('quiz')} />
          <button className="hotspot home-quiz-hit" aria-label="Buka latihan" onClick={() => setScreen('quiz')} />
        </section>
      )}
    </main>
  )
}

export default App
