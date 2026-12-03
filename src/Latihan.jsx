import { useState } from 'react'
import '../latihan-kuis.css'

const questions = [
  { q: 'Jika 2x + 3 = 11, maka nilai x adalah ... ?', choices: ['2', '4', '5', '6'], correct: 1 },
  { q: 'Hasil dari 7 × 8 adalah ... ?', choices: ['54', '56', '64', '48'], correct: 1 },
  { q: 'Nilai dari 36 ÷ 6 adalah ... ?', choices: ['5', '6', '7', '8'], correct: 1 },
  { q: 'Berapakah hasil 15 + 27?', choices: ['32', '40', '42', '45'], correct: 2 },
  { q: 'Keliling persegi dengan sisi 5 cm adalah ... ?', choices: ['10 cm', '20 cm', '25 cm', '15 cm'], correct: 1 },
  { q: 'Hasil dari 9² adalah ... ?', choices: ['18', '72', '81', '99'], correct: 2 },
  { q: 'Pecahan yang senilai dengan 1/2 adalah ... ?', choices: ['2/3', '3/6', '4/6', '2/5'], correct: 1 },
  { q: 'Berapakah hasil 100 − 38?', choices: ['62', '68', '72', '58'], correct: 0 },
  { q: 'Sebuah segitiga memiliki ... sisi.', choices: ['2', '3', '4', '5'], correct: 1 },
  { q: 'Hasil dari 12 × 12 adalah ... ?', choices: ['124', '144', '132', '122'], correct: 1 },
]

export default function LatihanKuis({ onHome, soundEnabled = true }) {
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(200)
  const [selected, setSelected] = useState(null)
  const item = questions[index]
  const answered = selected !== null
  const isCorrect = selected === item.correct

  function choose(choiceIndex) {
    if (answered) return
    setSelected(choiceIndex)
    setScore((points) => Math.max(0, points + (choiceIndex === item.correct ? 100 : -25)))
    if (soundEnabled) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (AudioContextClass) {
        const context = new AudioContextClass()
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.value = choiceIndex === item.correct ? 740 : 220
        gain.gain.setValueAtTime(0.08, context.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18)
        oscillator.connect(gain)
        gain.connect(context.destination)
        oscillator.start()
        oscillator.stop(context.currentTime + 0.2)
        oscillator.onended = () => context.close()
      }
    }
  }

  function retry() {
    if (!answered) return
    if (!isCorrect) setScore((points) => Math.min(points + 25, 200))
    setSelected(null)
  }

  function next() {
    setIndex((value) => (value + 1) % questions.length)
    setSelected(null)
  }

  function goBack() {
    if (index > 0) {
      setIndex((value) => value - 1)
      setSelected(null)
    } else {
      onHome?.()
    }
  }

  function goHome() {
    setIndex(0)
    setScore(200)
    setSelected(null)
    onHome?.()
  }

  return (
    <main className="quiz-scene">
      <div className="quiz-wrap">
        <header className="quiz-top">
          <button className="quiz-icon" aria-label="Kembali" onClick={goBack} type="button">❮</button>
          <div className="quiz-title"><span aria-hidden="true">📖</span> Dolan PTI</div>
          <button className="quiz-icon" aria-label="Beranda" onClick={goHome} type="button">⌂</button>
        </header>

        <section className="quiz-score" aria-label="Skor dan progres kuis">
          <div className="quiz-scoreline">
            <span>Soal {index + 1} / {questions.length}</span>
            <span><b className="quiz-star" aria-hidden="true">★</b> Poin {score} poin</span>
          </div>
          <div className="quiz-track" role="progressbar" aria-valuenow={index + 1} aria-valuemin={0} aria-valuemax={questions.length}>
            <div style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>
        </section>

        <section className="quiz-question">
          <div className="quiz-subject"><span aria-hidden="true">▦</span> Matematika</div>
          <p>{item.q}</p>
          <img className="quiz-mascot" src="/pti-mascot.png" alt="Maskot pelajar Dolan PTI" />
        </section>

        <section className="quiz-answers" aria-label="Pilihan jawaban">
          {item.choices.map((choice, choiceIndex) => {
            let stateClass = ''
            if (answered && choiceIndex === selected) stateClass = isCorrect ? ' is-right' : ' is-wrong'
            else if (answered && choiceIndex === item.correct) stateClass = ' is-right'
            return (
              <button
                key={`${index}-${choice}`}
                className={`quiz-answer${stateClass}`}
                disabled={answered}
                aria-pressed={selected === choiceIndex}
                onClick={() => choose(choiceIndex)}
                type="button"
              >
                {'ABCD'[choiceIndex]}. {choice}
              </button>
            )
          })}
        </section>

        {answered && (
          <section className={`quiz-result${isCorrect ? ' result-correct' : ''}`} aria-live="polite">
            <div className="quiz-badge" aria-hidden="true">{isCorrect ? '✓' : '×'}</div>
            <h2>{isCorrect ? 'Benar!' : 'Salah!'}</h2>
            <p>{isCorrect ? 'Jawaban yang benar adalah:' : 'Jawaban yang benar adalah:'}</p>
            <div className="quiz-correct">{'ABCD'[item.correct]}. {item.choices[item.correct]}</div>
          </section>
        )}

        <nav className="quiz-actions" aria-label="Aksi kuis">
          {answered ? (
            <>
              {!isCorrect && <button className="quiz-action retry" onClick={retry} type="button">⟳ &nbsp; Ulangi</button>}
              <button className="quiz-action next" onClick={next} type="button">{isCorrect ? 'Lanjut' : 'Soal Berikutnya'} &nbsp; »</button>
            </>
          ) : (
            <button className="quiz-action next" onClick={next} type="button">Lanjut &nbsp; »</button>
          )}
        </nav>
      </div>
    </main>
  )
}
