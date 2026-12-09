import './App.css'

function Peringkat({ onBack }) {
  return (
    <main className="ranking-screen">
      <section className="ranking-card" aria-labelledby="ranking-title">
        {onBack && <button className="ranking-back" aria-label="Kembali ke hasil latihan" onClick={onBack}>←</button>}
        <div className="ranking-icon" aria-hidden="true">🏆</div>
        <h1 id="ranking-title">Peringkat</h1>
        <p className="ranking-caption">Posisimu di Dolan PTI</p>
        <div className="ranking-position">
          <span>Peringkatmu</span>
          <strong>#245</strong>
        </div>
        <div className="ranking-progress">
          <span>Progress area</span>
          <strong>1 / 6</strong>
        </div>
      </section>
    </main>
  )
}

export default Peringkat
