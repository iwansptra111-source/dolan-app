import './App.css'

function HasilLatihan({ onBack, onRetry, onRanking, onReview }) {
  return (
    <main className="result-screen" aria-label="Hasil latihan">
      <div className="result-frame">
        <img
          className="result-art"
          src="/hasil-latihan.png"
          alt="Hasil latihan: nilai 80, Bagus Rara, delapan jawaban benar dan dua salah"
        />
        <button className="result-hotspot result-back" aria-label="Kembali" onClick={onBack} />
        <button className="result-hotspot result-retry" aria-label="Ulangi Latihan" onClick={onRetry} />
        <div className="result-extra-actions">
          <button type="button" onClick={onRanking}>Lihat Peringkat</button>
          <button type="button" onClick={onReview}>Lihat Pembahasan</button>
        </div>
      </div>
    </main>
  )
}

export default HasilLatihan
