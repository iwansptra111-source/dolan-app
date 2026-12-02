
import React, { useState } from "react";
import "./Latihan.css";

const questions = [
  {
    category: "Matematika",
    question: "Jika 2x + 3 = 11, maka nilai x adalah ...?",
    options: ["2", "4", "5", "6"],
    answer: 1,
  },
  {
    category: "Matematika",
    question: "Hasil dari 5 × 6 adalah ...?",
    options: ["25", "30", "35", "40"],
    answer: 1,
  },
  {
    category: "Matematika",
    question: "Hasil dari 24 : 4 adalah ...?",
    options: ["4", "5", "6", "8"],
    answer: 2,
  },
  {
    category: "Matematika",
    question: "Hasil dari 15 + 17 adalah ...?",
    options: ["30", "31", "32", "33"],
    answer: 2,
  },
  {
    category: "Matematika",
    question: "Berapakah hasil dari 9 × 8?",
    options: ["63", "72", "81", "64"],
    answer: 1,
  },
  {
    category: "Matematika",
    question: "Hasil dari 100 - 45 adalah ...?",
    options: ["45", "50", "55", "65"],
    answer: 2,
  },
  {
    category: "Matematika",
    question: "Bangun datar yang memiliki 3 sisi adalah ...?",
    options: ["Persegi", "Lingkaran", "Segitiga", "Persegi panjang"],
    answer: 2,
  },
  {
    category: "Matematika",
    question: "Hasil dari 12 × 3 adalah ...?",
    options: ["24", "36", "42", "48"],
    answer: 1,
  },
  {
    category: "Matematika",
    question: "Setengah dari 50 adalah ...?",
    options: ["20", "25", "30", "35"],
    answer: 1,
  },
  {
    category: "Matematika",
    question: "Hasil dari 81 : 9 adalah ...?",
    options: ["7", "8", "9", "10"],
    answer: 2,
  },
];

export default function Latihan() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.answer;

  const chooseAnswer = (index) => {
    if (showResult) return;

    setSelectedAnswer(index);
    setShowResult(true);

    if (index === question.answer) {
      setScore((prev) => prev + 100);
    }
  };

  const retryQuestion = () => {
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      alert(`Latihan selesai! Total poin: ${score}`);
    }
  };

  return (
    <main className="quiz-page">

      {/* HEADER */}
      <header className="quiz-header">
        <button className="header-icon" onClick={() => window.history.back()}>
          ❮
        </button>

        <div className="quiz-title">
          📖 Latihan
        </div>

        <button className="header-icon" onClick={() => window.location.href = "/"}>
          🏠
        </button>
      </header>

      {/* PROGRESS */}
      <section className="quiz-progress">
        <div className="progress-info">
          <span>Soal {currentQuestion + 1} / 10</span>
          <span>⭐ Poin {score} poin</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </section>

      {/* QUESTION */}
      <section className="question-panel">
        <div className="category-label">
          <span>▦</span>
          {question.category}
        </div>

        <div className="question-content">
          <h2>{question.question}</h2>
        </div>

        <div className="mascot">
          {/* Ganti dengan gambar maskot milikmu */}
          <img
            src="/assets/karakter-pt.png"
            alt="Karakter PTI"
          />
        </div>
      </section>

      {/* ANSWERS */}
      <section className="answer-grid">
        {question.options.map((option, index) => {
          let className = "answer-button";

          if (showResult && index === question.answer) {
            className += " answer-correct";
          } else if (
            showResult &&
            index === selectedAnswer &&
            !isCorrect
          ) {
            className += " answer-wrong";
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => chooseAnswer(index)}
              disabled={showResult}
            >
              <span>{String.fromCharCode(65 + index)}.</span>
              {option}
              {showResult && index === selectedAnswer && (
                <span className="answer-mark">
                  {isCorrect ? "✓" : "✕"}
                </span>
              )}
            </button>
          );
        })}
      </section>

      {/* RESULT POPUP */}
      {showResult && (
        <div className="result-overlay">
          <div className={`result-card ${isCorrect ? "success" : "failed"}`}>
            <div className="result-icon">
              {isCorrect ? "✓" : "✕"}
            </div>

            <h1>{isCorrect ? "Benar!" : "Salah!"}</h1>

            <p>
              {isCorrect
                ? "Hebat! Jawaban kamu benar."
                : "Jawaban yang benar adalah:"}
            </p>

            {!isCorrect && (
              <div className="correct-answer">
                {String.fromCharCode(65 + question.answer)}.{" "}
                {question.options[question.answer]}
              </div>
            )}

            {isCorrect && (
              <div className="correct-answer">
                +100 Poin ⭐
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTION BUTTONS */}
      <section className="quiz-actions">
        <button className="retry-button" onClick={retryQuestion}>
          🔄 Ulangi
        </button>

        <button
          className="next-button"
          onClick={nextQuestion}
          disabled={!showResult}
        >
          ⏩ Soal Berikutnya
        </button>
      </section>

    </main>
  );
}
