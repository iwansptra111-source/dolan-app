import { useEffect, useState } from 'react'
import LatihanKuis from './Latihan.jsx'
import Leaderboard from './Leaderboard.jsx'
import MenuLatihan from './MenuLatihan.jsx'
import './App.css'

function App() {
  const [screen, setScreen] = useState('loading')
  const [practiceId, setPracticeId] = useState('general')
  const [quizStartIndex, setQuizStartIndex] = useState(0)
  const [quizReturnTo, setQuizReturnTo] = useState('home')

  useEffect(() => {
    const timer = window.setTimeout(() => setScreen('home'), 3000)
    return () => window.clearTimeout(timer)
  }, [])

  function openPractice(id, startIndex = 0, returnTo = 'training') {
    setPracticeId(id)
    setQuizStartIndex(startIndex)
    setQuizReturnTo(returnTo)
    setScreen('quiz')
  }

  if (screen === 'quiz') {
    return <LatihanKuis practiceId={practiceId} startAt={quizStartIndex} onHome={() => setScreen(quizReturnTo)} />
  }

  if (screen === 'training') {
    return (
      <MenuLatihan
        onHome={() => setScreen('home')}
        onSelect={(id) => openPractice(id, 0, 'training')}
        onResume={() => openPractice('barisan-deret', 5, 'training')}
      />
    )
  }

  if (screen === 'leaderboard') return <Leaderboard onBack={() => setScreen('home')} />

  return (
    <main className="game-shell" aria-label="Dolan PTI">
      {screen === 'loading' ? (
        <section className="art-screen" aria-label="Memuat Dolan PTI">
          <img className="screen-art" src="/splash.jpeg" alt="Memuat Dolan PTI" />
          <div className="loading-track" role="progressbar" aria-label="Memuat aplikasi"><div className="loading-fill" /></div>
        </section>
      ) : (
        <section className="art-screen" aria-label="Beranda Dolan PTI">
          <img className="screen-art" src="/home.jpeg" alt="Beranda Dolan PTI" />
          <button className="hotspot start-hit" aria-label="Mulai latihan" onClick={() => openPractice('general', 0, 'home')} />
          <button className="hotspot home-quiz-hit" aria-label="Buka menu latihan" onClick={() => setScreen('training')} />
          <button className="hotspot home-ranking-hit" aria-label="Buka peringkat" onClick={() => setScreen('leaderboard')} />
        </section>
      )}
    </main>
  )
}

export default App
