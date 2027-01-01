import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { services } from '../data/content.js'

export default function Services({ onOpenConsultation }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = services[activeIdx]

  const handleInquire = (e) => {
    if (onOpenConsultation) {
      e.preventDefault()
      onOpenConsultation(e)
    }
  }

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? services.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIdx((prev) => (prev === services.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="services" className="sec sec--alt" aria-label="Our Services">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Practice Areas</Reveal>
            <Reveal as="h2" className="h2">
              Specialized Solutions in Food Safety, Quality &amp; Sustainability.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            Combining technical knowledge with real-world industry experience to deliver practical, cost-effective, and value-driven solutions.
          </Reveal>
        </div>

        <div className="svc-layout">
          <div className="svc-rail" role="tablist" aria-label="Services Practice Areas">
            {services.map((item, idx) => {
              const isSelected = idx === activeIdx
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`svc-rail__item ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span className="svc-rail__num">{item.letter}</span>
                  <div>
                    <span className="svc-rail__title">{item.title}</span>
                    <span className="svc-rail__tag">{item.tag}</span>
                  </div>
                  <ArrowRight size={15} className="svc-rail__arrow" />
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="svc-spec__media-row">
                <div className="svc-spec__img-wrap">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="svc-spec__img"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = current.fallback
                    }}
                  />
                </div>
                <div className="svc-spec__metric">
                  <span className="svc-spec__metric-val">{current.stat}</span>
                  <span className="svc-spec__metric-lbl">{current.statLabel}</span>
                </div>
              </div>

              <div className="svc-spec__meta">
                Practice {current.letter} &middot; {current.tag}
              </div>
              <h3 className="svc-spec__title">{current.title}</h3>
              <p className="svc-spec__summary">{current.summary}</p>

              <div className="svc-spec__scope-head">
                <h4 className="svc-spec__scope-title">Key Focus Areas &amp; Deliverables</h4>
                <span className="svc-spec__scope-count">{current.points.length} Capabilities</span>
              </div>

              <ul className="svc-spec__list">
                {current.points.map((pt, i) => (
                  <li key={i} className="svc-spec__list-item">
                    <Check size={14} className="svc-spec__check" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="svc-spec__footer">
                <div className="svc-spec__audience">
                  <span className="svc-spec__audience-lbl">Tailored For</span>
                  <p className="svc-spec__audience-txt">{current.for}</p>
                </div>
                <button
                  type="button"
                  onClick={handleInquire}
                  className="btn btn--gold"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="svc-spec__pager">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="svc-spec__pager-btn"
                  aria-label="Previous Practice"
                >
                  <ChevronLeft size={15} />
                  <span>Previous</span>
                </button>

                <span className="svc-spec__counter">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  className="svc-spec__pager-btn"
                  aria-label="Next Practice"
                >
                  <span>Next</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
