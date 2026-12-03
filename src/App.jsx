<<<<<<< HEAD
import { useEffect, useState } from 'react'
=======
import { useState } from 'react'
>>>>>>> emi
import './App.css'

const questions = [
  { subject: 'Matematika', icon: '▦', prompt: 'Jika 2x + 3 = 11, maka nilai x adalah ... ?', options: ['2', '4', '5', '6'], answer: '4' },
  { subject: 'Logika', icon: '✦', prompt: 'Angka berikutnya dari 2, 4, 6, 8, ... adalah?', options: ['9', '10', '12', '14'], answer: '10' },
  { subject: 'Pengetahuan Umum', icon: '◉', prompt: 'Apa nama planet tempat kita tinggal?', options: ['Mars', 'Venus', 'Bumi', 'Jupiter'], answer: 'Bumi' },
  { subject: 'Matematika', icon: '▦', prompt: 'Hasil dari 8 × 7 adalah ...', options: ['54', '56', '58', '64'], answer: '56' },
  { subject: 'Bahasa Indonesia', icon: '✎', prompt: 'Lawan kata dari “tinggi” adalah ...', options: ['Besar', 'Panjang', 'Rendah', 'Jauh'], answer: 'Rendah' },
  { subject: 'Pengetahuan Umum', icon: '◉', prompt: 'Bendera Indonesia memiliki warna ...', options: ['Merah putih', 'Biru putih', 'Merah biru', 'Kuning hijau'], answer: 'Merah putih' },
  { subject: 'Matematika', icon: '▦', prompt: 'Setengah dari 50 adalah ...', options: ['20', '25', '30', '35'], answer: '25' },
  { subject: 'Logika', icon: '✦', prompt: 'Manakah yang berbeda: apel, jeruk, wortel, mangga?', options: ['Apel', 'Jeruk', 'Wortel', 'Mangga'], answer: 'Wortel' },
  { subject: 'Bahasa Indonesia', icon: '✎', prompt: 'Kata “berlari” menunjukkan ...', options: ['Tempat', 'Kegiatan', 'Benda', 'Warna'], answer: 'Kegiatan' },
  { subject: 'Matematika', icon: '▦', prompt: 'Hasil dari 15 − 6 adalah ...', options: ['7', '8', '9', '10'], answer: '9' },
]

function App() {
<<<<<<< HEAD
  const [showHome, setShowHome] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowHome(true), 5000)
    return () => window.clearTimeout(timer)
  }, [])
=======
  const [screen, setScreen] = useState('home')
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const question = questions[questionIndex]
>>>>>>> emi

  function startQuiz() {
    setQuestionIndex(0)
    setSelected(null)
    setScore(0)
    setScreen('quiz')
  }

  function nextQuestion() {
    if (selected === question.answer) setScore((points) => points + 200)
    if (questionIndex === questions.length - 1) {
      setScreen('done')
      return
    }
    setQuestionIndex((index) => index + 1)
    setSelected(null)
  }

  const home = screen === 'home'
  return (
<<<<<<< HEAD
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
=======
    <main className={`game-shell ${home ? 'home-screen' : 'quiz-screen'}`}>
      {home ? (
        <section className="art-screen home-content" aria-label="Beranda Dolan PTI">
          <img className="screen-art" src="/beranda-reference.jpeg" alt="Beranda Dolan PTI" />
          <button className="hotspot start-hit" aria-label="Mulai latihan" onClick={startQuiz} />
          <nav className="home-nav" aria-label="Navigasi latihan">
            <button className="hotspot nav-hit" aria-label="Latihan" onClick={startQuiz} />
          </nav>
        </section>
      ) : screen === 'done' ? (
        <section className="art-screen done-content"><img className="screen-art" src="/latihan-reference.jpeg" alt="Latar latihan Dolan PTI" /><header className="quiz-header"><button className="round-button" onClick={() => setScreen('home')} aria-label="Kembali">‹</button><div className="game-title">📖 Dolan PTI</div><button className="round-button" onClick={() => setScreen('home')} aria-label="Beranda">⌂</button></header><div className="done-card"><div>🏆</div><h1>Hebat, kamu berhasil!</h1><p>Kamu menyelesaikan 10 soal dan mendapat {score} poin.</p><button className="continue-button" onClick={() => setScreen('home')}>Kembali ke Beranda</button></div></section>
      ) : (
        <section className="art-screen quiz-content" aria-label="Latihan Dolan PTI">
          <img className="screen-art" src="/latihan-reference.jpeg" alt="" />
          <header className="quiz-header"><button className="round-button" onClick={() => setScreen('home')} aria-label="Kembali ke beranda">‹</button><div className="game-title">📖 Dolan PTI</div><button className="round-button" onClick={() => setScreen('home')} aria-label="Beranda">⌂</button></header>
          <div className="progress-panel"><div className="progress-label"><strong>Soal {questionIndex + 1} / {questions.length}</strong><strong>⭐ Poin {score} poin</strong></div><div className="progress-track"><span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div></div>
          <article className="question-card"><div className="subject-pill"><span>{question.icon}</span>{question.subject}</div><h1>{question.prompt}</h1></article>
          <div className="answer-grid">{question.options.map((option, index) => { const letter = String.fromCharCode(65 + index); const state = selected === option ? (option === question.answer ? 'correct' : 'incorrect') : ''; return <button key={option} className={`answer-button ${state}`} onClick={() => setSelected(option)} aria-pressed={selected === option}><span>{letter}.</span> {option}</button> })}</div>
          {selected && <p className={`answer-feedback ${selected === question.answer ? 'is-correct' : 'is-incorrect'}`}>{selected === question.answer ? '✨ Jawaban benar! Hebat!' : '💡 Belum tepat, coba pilih jawaban lain.'}</p>}
          <button className="continue-button" onClick={nextQuestion} disabled={!selected}>{questionIndex === questions.length - 1 ? 'Selesai' : 'Lanjut'} <span>»</span></button>
        </section>
      )}
>>>>>>> emi
    </main>
  )
}

export default App
