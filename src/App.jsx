import { useState } from 'react'
import HasilLatihan from './HasilLatihan.jsx'
import LatihanKuis from './Latihan.jsx'
import Peringkat from './Peringkat.jsx'
import './App.css'

function App() {
  const [screen, setScreen] = useState('result')

  if (screen === 'quiz') {
    return <LatihanKuis onHome={() => setScreen('result')} />
  }

  if (screen === 'ranking') {
    return <Peringkat onBack={() => setScreen('result')} />
  }

  if (screen === 'review') {
    return (
      <main className="ranking-screen">
        <section className="ranking-card" aria-labelledby="review-title">
          <button className="ranking-back" aria-label="Kembali ke hasil latihan" onClick={() => setScreen('result')}>←</button>
          <div className="ranking-icon" aria-hidden="true">📖</div>
          <h1 id="review-title">Pembahasan</h1>
          <p className="ranking-caption">Pembahasan latihan akan ditampilkan setelah detail soal tersedia.</p>
          <button className="ranking-home" onClick={() => setScreen('result')}>Kembali ke Hasil</button>
        </section>
      </main>
    )
  }

  return (
    <HasilLatihan
      onBack={() => setScreen('quiz')}
      onRetry={() => setScreen('quiz')}
      onRanking={() => setScreen('ranking')}
      onReview={() => setScreen('review')}
    />
  )
}

export default App
