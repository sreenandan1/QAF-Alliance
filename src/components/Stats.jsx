import Counter from './Counter.jsx'
import { stats } from '../data/content.js'

export default function Stats() {
  return (
    <section className="stats-band" aria-label="Key Performance Benchmarks">
      <div className="wrap">
        <div className="stat-strip">
          {stats.map((s, idx) => (
            <div key={s.label} className="stat-strip__cell">
              <span className="stat-strip__idx">0{idx + 1}</span>
              <strong className="stat-strip__num">
                <Counter to={s.to} />
                <span className="stat-strip__suffix">{s.suffix}</span>
              </strong>
              <span className="stat-strip__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
