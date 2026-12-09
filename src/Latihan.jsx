import { useState } from 'react'
import { practiceSets } from './practice-questions.js'
import './assets/latihan-kuis.css'

const confidenceOptions = ['Ragu', 'Cukup yakin', 'Yakin']

function makeHint(practice, item) {
  if (item.hint) return item.hint
  if (practice.subject === 'Matematika') return 'Perhatikan angka dan operasi yang digunakan, lalu hitung langkah demi langkah.'
  if (practice.subject === 'Biologi') return 'Ingat kembali fungsi bagian tubuh dan cara sistem gerak bekerja.'
  if (practice.subject === 'Sejarah') return 'Ingat kembali tokoh, peristiwa, dan urutan waktu dalam sejarah Indonesia.'
  return 'Baca pertanyaan dengan teliti dan pikirkan kembali materi yang sudah dipelajari.'
}

export default function LatihanKuis({ onHome, soundEnabled = true, practiceId = 'general', startAt = 0 }) {
  const practice = practiceSets[practiceId] ?? practiceSets.general
  const questions = practice.questions
  const [index, setIndex] = useState(Math.min(startAt, questions.length - 1))
  const [selected, setSelected] = useState(null)
  const [confidence, setConfidence] = useState(null)
  const [checked, setChecked] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)
  const [score, setScore] = useState(Math.min(startAt * 10, 100))
  const [finished, setFinished] = useState(false)

  const item = questions[index]
  const isCorrect = selected === item.correct

  function resetQuestion(nextIndex = index) {
    setIndex(nextIndex)
    setSelected(null)
    setConfidence(null)
    setChecked(false)
    setHintOpen(false)
  }

  function playAnswerSound(correct) {
    if (!soundEnabled) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = correct ? 740 : 220
    gain.gain.setValueAtTime(0.08, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.18)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.2)
    oscillator.onended = () => context.close()
  }

  function checkAnswer() {
    if (selected === null || confidence === null || checked) return
    if (isCorrect) setScore((value) => Math.min(value + 10, 100))
    playAnswerSound(isCorrect)
    setChecked(true)
  }

  function nextQuestion() {
    if (!checked) return
    if (index === questions.length - 1) {
      setFinished(true)
      return
    }
    resetQuestion(index + 1)
  }

  function goBack() {
    if (finished) {
      onHome?.()
    } else if (index > 0) {
      resetQuestion(index - 1)
    } else {
      onHome?.()
    }
  }

  function restart() {
    setScore(0)
    setFinished(false)
    resetQuestion(0)
  }

  return (
    <main className="quiz-scene">
      <div className="quiz-wrap">
        <div className="quiz-brand" aria-label="Dolan PTI">DOLAN<br /><strong>PTI</strong></div>
        <div className="quiz-ribbon" aria-hidden="true" />

        <header className="quiz-heading">
          <button className="quiz-back" type="button" onClick={goBack} aria-label="Kembali">‹</button>
          <div>
            <h1>{finished ? 'Latihan selesai!' : practice.title}</h1>
            <p>{finished ? `Skor kamu ${score} dari 100 poin` : `${practice.subject} · Soal ${index + 1} dari ${questions.length}`}</p>
          </div>
        </header>

        {!finished ? (
          <>
            <div className="quiz-progress" role="progressbar" aria-label="Progres soal" aria-valuenow={index + 1} aria-valuemin={0} aria-valuemax={questions.length}>
              {questions.map((question, segment) => (
                <span key={question.q} className={segment < index ? 'is-complete' : segment === index ? 'is-current' : ''} />
              ))}
            </div>

            <section className="quiz-question">
              <p>{item.q}</p>
            </section>

            <section className="quiz-answers" aria-label="Pilihan jawaban">
              {item.choices.map((choice, choiceIndex) => {
                let stateClass = ''
                if (checked && choiceIndex === item.correct) stateClass = ' is-right'
                else if (checked && choiceIndex === selected) stateClass = ' is-wrong'
                else if (selected === choiceIndex) stateClass = ' is-selected'

                return (
                  <button
                    key={`${index}-${choice}`}
                    className={`quiz-answer${stateClass}`}
                    type="button"
                    disabled={checked}
                    aria-pressed={selected === choiceIndex}
                    onClick={() => setSelected(choiceIndex)}
                  >
                    <span className="quiz-answer-letter">{'ABCD'[choiceIndex]}</span>
                    <span>{choice}</span>
                    {checked && choiceIndex === selected && <span className="quiz-answer-mark">{isCorrect ? '✓' : '×'}</span>}
                  </button>
                )
              })}
            </section>

            {checked && (
              <p className={`quiz-feedback${isCorrect ? ' is-correct' : ' is-incorrect'}`} aria-live="polite">
                {isCorrect ? 'Benar! Jawabanmu tepat.' : `Belum tepat. Jawaban yang benar: ${'ABCD'[item.correct]}. ${item.choices[item.correct]}`}
              </p>
            )}

            {hintOpen && <p className="quiz-hint" role="status">Petunjuk: {makeHint(practice, item)}</p>}

            <section className="quiz-confidence" aria-label="Pilih tingkat keyakinan">
              <p>Seberapa yakin dengan jawabanmu?</p>
              <div>
                {confidenceOptions.map((option) => (
                  <button
                    key={option}
                    className={confidence === option ? 'is-selected' : ''}
                    type="button"
                    disabled={checked}
                    aria-pressed={confidence === option}
                    onClick={() => setConfidence(option)}
                  >{option}</button>
                ))}
              </div>
            </section>

            <nav className="quiz-actions" aria-label="Aksi kuis">
              <button className="quiz-action quiz-hint-button" type="button" onClick={() => setHintOpen((open) => !open)} disabled={checked}>
                {hintOpen ? 'Tutup petunjuk' : 'Petunjuk'}
              </button>
              {checked ? (
                <button className="quiz-action quiz-check-button" type="button" onClick={nextQuestion}>
                  {index === questions.length - 1 ? 'Lihat hasil' : 'Soal berikutnya'}
                </button>
              ) : (
                <button className="quiz-action quiz-check-button" type="button" onClick={checkAnswer} disabled={selected === null || confidence === null}>
                  Periksa jawaban
                </button>
              )}
            </nav>
          </>
        ) : (
          <section className="quiz-finish">
            <div className="quiz-finish-medal">★</div>
            <h2>Latihan selesai!</h2>
            <p>Kamu menyelesaikan latihan {practice.title}.</p>
            <strong>{score} <span>/ 100 poin</span></strong>
            <button className="quiz-action quiz-check-button" type="button" onClick={restart}>Ulangi latihan</button>
          </section>
        )}
      </div>
    </main>
  )
}
