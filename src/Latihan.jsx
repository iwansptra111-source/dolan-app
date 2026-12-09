import { useState } from 'react'
import './assets/latihan-kuis.css'

const questions = [
  {
    text: 'Suku ke-7 dari barisan aritmetika 3, 7, 11, 15, ... adalah?',
    choices: ['23', '27', '31', '28'],
    answer: 1,
    hint: 'Selisih setiap suku adalah 4. Lanjutkan pola sampai suku ke-7.',
  },
  {
    text: 'Suku ke-8 dari barisan 2, 5, 8, 11, ... adalah?',
    choices: ['20', '21', '23', '26'],
    answer: 2,
    hint: 'Barisan bertambah 3 pada setiap suku.',
  },
  {
    text: 'Berapakah beda dari barisan 12, 17, 22, 27, ...?',
    choices: ['4', '5', '6', '7'],
    answer: 1,
    hint: 'Kurangkan satu suku dengan suku tepat sebelumnya.',
  },
  {
    text: 'Suku berikutnya dari 40, 35, 30, 25, ... adalah?',
    choices: ['15', '18', '20', '22'],
    answer: 2,
    hint: 'Setiap suku berkurang 5.',
  },
  {
    text: 'Jika suku pertama 6 dan beda 4, berapakah suku ke-5?',
    choices: ['18', '20', '22', '24'],
    answer: 2,
    hint: 'Gunakan rumus Un = a + (n − 1)b.',
  },
  {
    text: 'Suku ke-6 dari barisan 5, 10, 15, 20, ... adalah?',
    choices: ['25', '30', '35', '40'],
    answer: 1,
    hint: 'Barisan ini bertambah 5 setiap langkah.',
  },
  {
    text: 'Tiga suku berikutnya dari 1, 4, 7, 10, ... dimulai dengan?',
    choices: ['11', '12', '13', '14'],
    answer: 2,
    hint: 'Cari beda tetap antara suku-sukunya.',
  },
  {
    text: 'Suku ke-10 dari barisan 10, 12, 14, 16, ... adalah?',
    choices: ['26', '27', '28', '30'],
    answer: 2,
    hint: 'Suku pertama 10 dan bedanya 2.',
  },
  {
    text: 'Berapakah jumlah 5 suku pertama dari 2, 4, 6, 8, 10?',
    choices: ['25', '28', '30', '32'],
    answer: 2,
    hint: 'Jumlahkan kelima suku pertama.',
  },
  {
    text: 'Suku ke-7 dari barisan 20, 17, 14, 11, ... adalah?',
    choices: ['2', '3', '4', '5'],
    answer: 1,
    hint: 'Barisan berkurang 3 setiap suku.',
  },
]

const confidenceOptions = ['Ragu', 'Cukup yakin', 'Yakin']

export default function LatihanKuis() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [confidence, setConfidence] = useState(null)
  const [checked, setChecked] = useState(false)
  const [hintOpen, setHintOpen] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const item = questions[index]
  const isCorrect = selected === item.answer

  function resetQuestion(nextIndex = index) {
    setIndex(nextIndex)
    setSelected(null)
    setConfidence(null)
    setChecked(false)
    setHintOpen(false)
  }

  function checkAnswer() {
    if (selected === null || confidence === null || checked) return
    if (isCorrect) setScore((value) => value + 10)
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
      setFinished(false)
      resetQuestion(questions.length - 1)
    } else if (index > 0) {
      resetQuestion(index - 1)
    } else if (window.history.length > 1) {
      window.history.back()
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
            <h1>{finished ? 'Latihan selesai!' : 'Barisan dan deret'}</h1>
            <p>{finished ? `Skor kamu ${score} dari 100 poin` : `Soal ${index + 1} dari ${questions.length} · Bab 3`}</p>
          </div>
        </header>

        {!finished ? (
          <>
            <div className="quiz-progress" role="progressbar" aria-label="Progres soal" aria-valuenow={index + 1} aria-valuemin={0} aria-valuemax={questions.length}>
              {questions.map((question, segment) => (
                <span key={question.text} className={segment < index ? 'is-complete' : segment === index ? 'is-current' : ''} />
              ))}
            </div>

            <section className="quiz-question">
              <p>{item.text}</p>
            </section>

            <section className="quiz-answers" aria-label="Pilihan jawaban">
              {item.choices.map((choice, choiceIndex) => {
                let stateClass = ''
                if (checked && choiceIndex === item.answer) stateClass = ' is-right'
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

            {checked ? (
              <p className={`quiz-feedback${isCorrect ? ' is-correct' : ' is-incorrect'}`} aria-live="polite">
                {isCorrect ? 'Benar! Jawabanmu tepat.' : `Belum tepat. Jawaban yang benar: ${'ABCD'[item.answer]}. ${item.choices[item.answer]}`}
              </p>
            ) : null}

            {hintOpen && <p className="quiz-hint" role="status">Petunjuk: {item.hint}</p>}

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
                  >
                    {option}
                  </button>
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
            <p>Kamu menyelesaikan semua soal Barisan dan deret.</p>
            <strong>{score} <span>/ 100 poin</span></strong>
            <button className="quiz-action quiz-check-button" type="button" onClick={restart}>Ulangi latihan</button>
          </section>
        )}
      </div>
    </main>
  )
}

