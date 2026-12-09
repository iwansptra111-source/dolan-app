import { useMemo, useState } from 'react'
import './Leaderboard.css'

const classes = ['X IPA 1', 'X IPA 2', 'X IPA 3', 'X IPA 4', 'X IPS 1']
const studentsByClass = {
  'X IPA 1': [['Nanda Putri',1080,3320],['Rafi Akbar',970,3010],['Citra Lestari',920,2880],['Fajar Ramadhan',890,2770],['Nabila Khairunnisa',860,2660],['Bagas Pratama',820,2500],['Intan Permata',790,2390]],
  'X IPA 2': [['Rara',1020,3400],['Raka',940,3120],['Dimas',900,2980],['Fajar Ramadhan',890,2810],['Nabila Khairunnisa',860,2740],['Bagas Pratama',820,2600],['Intan Permata',790,2480]],
  'X IPA 3': [['Salsa Amelia',1110,3540],['Raka',980,3260],['Dimas',910,3060],['Fajar Ramadhan',890,2880],['Nabila Khairunnisa',860,2790],['Bagas Pratama',820,2660],['Intan Permata',790,2510]],
  'X IPA 4': [['Rara',1050,3450],['Rafi Akbar',990,3200],['Citra Lestari',930,3050],['Fajar Ramadhan',890,2860],['Nabila Khairunnisa',860,2760],['Bagas Pratama',820,2630],['Intan Permata',790,2490]],
  'X IPS 1': [['Nanda Putri',1060,3500],['Rafi Akbar',980,3180],['Citra Lestari',925,3020],['Fajar Ramadhan',890,2840],['Nabila Khairunnisa',860,2730],['Bagas Pratama',820,2590],['Intan Permata',790,2450]],
}
const teams = [['Tim Rara',2980,8900],['Tim Raka',2760,8420],['Tim Dimas',2510,7900],['Tim Garuda',2390,7460],['Tim Cendekia',2240,7120],['Tim Juara',2100,6780],['Tim Pelita',1980,6410]]
const formatPoints = value => value.toLocaleString('id-ID')

function Leaderboard({ onBack }) {
  const [classIndex, setClassIndex] = useState(1)
  const [tab, setTab] = useState('Siswa')
  const [period, setPeriod] = useState('minggu')
  const [selectedRank, setSelectedRank] = useState(null)
  const selectedClass = classes[classIndex]
  const rows = useMemo(() => (tab === 'Siswa' ? studentsByClass[selectedClass] : teams).map(([name, weekly, monthly]) => ({ name, points: period === 'minggu' ? weekly : monthly })), [period, selectedClass, tab])
  const ranked = [...rows].sort((a,b) => b.points-a.points || a.name.localeCompare(b.name))
  const dynamic = tab !== 'Siswa' || period !== 'minggu' || classIndex !== 1
  const firstPoints = tab === 'Siswa' ? (period === 'minggu' ? studentsByClass[selectedClass][0][1] : studentsByClass[selectedClass][0][2]) : teams[0][period === 'minggu' ? 1 : 2]
  const myPoints = 940
  const controls = <>
    <button className="photo-hit back-hit" onClick={onBack} aria-label="Kembali ke beranda" />
    <button className="photo-hit class-hit" onClick={() => setClassIndex(i => (i+1)%classes.length)} aria-label={`Ganti kelas, saat ini ${selectedClass}`} />
    <button className="photo-hit student-hit" onClick={() => { setTab('Siswa'); setSelectedRank(null) }} aria-label="Peringkat siswa" aria-pressed={tab === 'Siswa'} />
    <button className="photo-hit team-hit" onClick={() => { setTab('Tim'); setSelectedRank(null) }} aria-label="Peringkat tim" aria-pressed={tab === 'Tim'} />
    <button className="photo-hit week-hit" onClick={() => { setPeriod('minggu'); setSelectedRank(null) }} aria-label="Minggu ini" aria-pressed={period === 'minggu'} />
    <button className="photo-hit month-hit" onClick={() => { setPeriod('bulan'); setSelectedRank(null) }} aria-label="Bulan ini" aria-pressed={period === 'bulan'} />
    {[1,2,3].map(rank => <button key={rank} className={`photo-hit podium-hit podium-hit-${rank}`} onClick={() => setSelectedRank(rank)} aria-label={`Lihat peringkat ${rank}`} />)}
    {[4,5,6,7].map((rank,index) => <button key={rank} className={`photo-hit row-hit row-hit-${index+1}`} onClick={() => setSelectedRank(rank)} aria-label={`Lihat peringkat ${rank}`} />)}
    <button className="photo-hit score-hit" onClick={() => setSelectedRank(42)} aria-label="Lihat peringkat kamu" />
  </>
  return <main className="game-shell leaderboard-screen" aria-label="Peringkat Dolan PTI">
    <img className="leaderboard-art" src="/peringkat-reference.jpeg" alt="Peringkat siswa kelas X IPA 2" />
    {controls}
    {dynamic && <div className="photo-dynamic" aria-live="polite">
      <div className="selection-mark tab-mark" data-choice={tab}>{tab}</div><div className="selection-mark period-mark" data-choice={period}>{period === 'minggu' ? 'Minggu Ini' : 'Bulan Ini'}</div>
      {classIndex !== 1 && <div className="class-value">{selectedClass}</div>}
      {ranked.slice(0,3).map((person,index) => <div key={`podium-${index}`} className={`podium-value podium-value-${index+1}`}><b>{person.name}</b><small>{formatPoints(person.points)} poin</small></div>)}
      {ranked.slice(3,7).map((person,index) => <div key={`row-${index}`} className={`rank-value rank-value-${index+1}`}><b>{index+4}</b><span>{person.name}</span><strong>{formatPoints(person.points)}</strong></div>)}
      <div className="score-value"><b>42</b><span>Kamu · {formatPoints(Math.max(0,firstPoints-myPoints))} poin lagi untuk naik ke #1</span><strong>{formatPoints(myPoints)}</strong></div>
    </div>}
    {selectedRank !== null && <span className="rank-selection" style={{ '--selected-rank': selectedRank }} aria-live="polite">Peringkat {selectedRank} dipilih</span>}
  </main>
}

export default Leaderboard
