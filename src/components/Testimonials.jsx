import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { testimonials, clients, clientsSection } from '../data/content.js'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const n = testimonials.length

  useEffect(() => {
    if (paused || reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % n), 7000)
    return () => clearInterval(t)
  }, [paused, reduce, n])

  const t = testimonials[i]

  return (
    <section className="sec sec--alt">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Clients &amp; Partnerships</Reveal>
            <Reveal as="h2" className="h2">
              {clientsSection.headline}
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            {clientsSection.lead}
          </Reveal>
        </div>

        <div className="partner-strip">
          {clientsSection.pillars.map((pil, idx) => (
            <Reveal key={pil.title} delay={idx * 0.05} className="partner-strip__col">
              <h4 className="partner-strip__title">{pil.title}</h4>
              <p className="partner-strip__desc">{pil.desc}</p>
            </Reveal>
          ))}
        </div>

        <div
          className="quote-editorial"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <blockquote className="quote-editorial__text">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="quote-editorial__caption">
                <b className="quote-editorial__name">{t.name}</b>
                <span className="quote-editorial__role">
                  {t.role}{t.badge ? ` · ${t.badge}` : ''}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="quote-editorial__ctrl">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setI((i - 1 + n) % n)}
              className="quote-editorial__btn"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="quote-editorial__count">
              0{i + 1} / 0{n}
            </span>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setI((i + 1) % n)}
              className="quote-editorial__btn"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <p className="quote-editorial__notice">{clientsSection.notice}</p>
      </div>

      <div className="marquee-editorial" aria-label="Sectors and Industry Engagements">
        <div className="marquee__track">
          {[...clients, ...clients, ...clients].map((c, k) => (
            <div key={k} className="marquee__item">
              <span className="marquee__dot" />
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
