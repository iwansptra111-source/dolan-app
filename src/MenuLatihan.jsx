import { useState } from 'react'
import './menu-latihan.css'

const categories = ['Semua', 'Matematika', 'Biologi', 'Sejarah']
const courses = [
  { id: 'barisan-deret', title: 'Barisan dan deret', subject: 'Matematika', level: 'Bab 3 - Level 1', difficulty: 'Sedang', icon: 'BD', tone: 'gold' },
  { id: 'fungsi', title: 'Fungsi', subject: 'Matematika', level: 'Bab 2 - Level 2', difficulty: 'Susah', icon: 'FQ', tone: 'blue' },
  { id: 'sistem-gerak', title: 'Sistem gerak manusia', subject: 'Biologi', level: 'Level 1', difficulty: 'Baru', icon: 'SK', tone: 'green' },
  { id: 'penyebaran-nasional', title: 'Penyebaran nasional', subject: 'Sejarah', level: 'Level 1', difficulty: 'Baru', icon: 'PN', tone: 'purple' },
]

export default function MenuLatihan({ onHome, onSelect, onResume }) {
  const [category, setCategory] = useState('Semua')
  const filteredCourses = category === 'Semua' ? courses : courses.filter((course) => course.subject === category)

  return (
    <main className="game-shell training-shell" aria-label="Menu Latihan Dolan PTI">
      <section className="training-screen">
        <div className="training-sky" aria-hidden="true">
          <svg className="training-sky-art" viewBox="0 0 400 280" preserveAspectRatio="none">
            <defs>
              <linearGradient id="trainingSkyFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0754d4" />
                <stop offset=".45" stopColor="#078bf4" />
                <stop offset="1" stopColor="#62d7ff" />
              </linearGradient>
              <linearGradient id="trainingCloudFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset=".7" stopColor="#e5f9ff" />
                <stop offset="1" stopColor="#9bdcff" />
              </linearGradient>
              <pattern id="trainingDots" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="3" cy="3" r="2" fill="#55d9ff" opacity=".72" />
              </pattern>
            </defs>
            <rect width="400" height="280" fill="url(#trainingSkyFill)" />
            <path d="M0 0H178 Q145 31 103 51 Q53 70 0 104Z" fill="#0639b7" opacity=".74" />
            <path d="M0 0H76 Q52 32 0 72Z" fill="#ffc928" />
            <path d="M0 0H119 Q84 35 0 90" fill="none" stroke="#fff071" strokeWidth="7" opacity=".95" />
            <path d="M0 0H70V142H0Z" fill="url(#trainingDots)" opacity=".7" />
            <path d="M0 148 Q4 134 21 137 Q29 116 47 123 Q59 101 79 116 Q98 115 102 136 Q121 141 116 157 Q99 165 85 153 Q72 169 56 154 Q37 165 25 151 Q9 160 0 148Z" fill="#80cfff" opacity=".58" />
            <path d="M0 143 Q5 130 21 133 Q29 113 47 119 Q60 99 78 113 Q97 110 103 132 Q120 136 117 151 Q100 160 85 149 Q72 165 56 150 Q37 160 25 146 Q9 156 0 143Z" fill="url(#trainingCloudFill)" />
            <path d="M330 176 Q338 161 354 166 Q362 145 380 153 Q396 137 411 155 L411 184 L330 188Z" fill="#f5fdff" opacity=".92" />
            <path d="M-10 231 Q0 214 20 220 Q29 194 52 205 Q69 181 89 203 Q113 201 121 225 Q142 225 148 245 L-10 257Z" fill="#f5fdff" opacity=".94" />
            <path d="M258 247 Q266 227 287 231 Q295 206 317 214 Q330 190 354 207 Q378 202 389 227 Q406 227 416 248 L258 260Z" fill="#effbff" opacity=".94" />
            <g fill="#fff8b7">
              <path d="M188 56l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
              <path d="M228 129l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity=".8" />
              <circle cx="250" cy="54" r="2" /><circle cx="160" cy="144" r="2" />
            </g>
          </svg>
          <img className="training-castle" src="/assets/castle-foreground.png" alt="" />
        </div>
        <header className="training-header">
          <button className="training-round-button" type="button" aria-label="Kembali" onClick={onHome}>‹</button>
          <div className="training-brand"><span className="training-cap" aria-hidden="true">🎓</span><span>DOLAN <b>PTI</b></span></div>
          <button className="training-round-button" type="button" aria-label="Beranda" onClick={onHome}>⌂</button>
        </header>

        <section className="training-intro">
          <h1>Latihan</h1>
          <p>Belajar mandiri tanpa batas waktu.<br />Nilainya tidak masuk rapor.</p>
        </section>

        <nav className="training-categories" aria-label="Filter mata pelajaran">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              className={`training-category${category === item ? ' selected' : ''}`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >{item}</button>
          ))}
        </nav>

        <button className="training-resume" type="button" onClick={onResume}>
          <span className="resume-eyebrow">Lanjutkan latihan terakhir</span>
          <span className="resume-course"><span className="resume-icon" aria-hidden="true">▦</span><span className="resume-details"><b>Barisan dan deret : Bab 3</b><span className="resume-progress"><i /></span></span><b className="resume-count">6/10</b></span>
          <span className="resume-action">Lanjutkan</span>
        </button>

        <section className="training-course-section" aria-label="Daftar latihan">
          <h2>Semua Latihan</h2>
          <div className="training-course-list">
            {filteredCourses.map((course) => (
              <button className="training-course" key={course.id} type="button" onClick={() => onSelect(course.id)}>
                <span className={`course-avatar ${course.tone}`}>{course.icon}</span>
                <span className="course-info"><b>{course.title}</b><small>{course.subject} · {course.level}</small></span>
                <span className={`course-difficulty ${course.tone}`}>{course.difficulty}</span>
              </button>
            ))}
            {filteredCourses.length === 0 && <p className="training-empty">Belum ada latihan untuk kategori ini.</p>}
          </div>
        </section>
      </section>
    </main>
  )
}
