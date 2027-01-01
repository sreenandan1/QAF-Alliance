import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { industries } from '../data/content.js'

export default function Industries({ onOpenConsultation }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = industries[activeIdx]

  const handleInquire = (e) => {
    if (onOpenConsultation) {
      e.preventDefault()
      onOpenConsultation(e)
    }
  }

  return (
    <section id="industries" className="sec">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Industries We Serve</Reveal>
            <Reveal as="h2" className="h2">
              Tailored Solutions Across Diverse Industry Sectors.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            We provide tailored consultancy, training, and assessment solutions across the entire food supply chain and corporate landscape.
          </Reveal>
        </div>

        <div className="ind-split">
          <div className="ind-list" role="tablist" aria-label="Industry Sectors">
            {industries.map((sec, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ind-list__row ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <span className="ind-list__num">0{idx + 1}</span>
                  <span className="ind-list__name">{sec.name}</span>
                  <span className="ind-list__badge">{sec.badge}</span>
                </button>
              )
            })}
          </div>

          <div className="ind-detail">
            <div className="ind-detail__frame">
              <img
                src={current.image}
                alt={current.name}
                className="ind-detail__img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80'
                }}
              />
            </div>

            <div className="ind-detail__meta">
              <span>{current.badge}</span>
              <span>{current.stat}</span>
            </div>

            <h3 className="ind-detail__title">{current.name}</h3>
            <p className="ind-detail__text">{current.text}</p>

            <h4 className="ind-detail__sub-title">Sector Coverage</h4>
            <ul className="ind-detail__items">
              {current.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={handleInquire}
              className="link-editorial"
            >
              <span>Inquire for {current.name}</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
