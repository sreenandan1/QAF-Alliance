import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { pillars } from '../data/content.js'
import { assetUrl } from '../utils/asset.js'

export default function Showcase({ onOpenConsultation }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [activePillar, setActivePillar] = useState(0)

  const handleConsultClick = (e) => {
    if (onOpenConsultation) {
      e.preventDefault()
      onOpenConsultation(e)
    }
  }

  return (
    <section
      id="pillars"
      className="sec sec--alt"
      aria-label="Strategic Foundations and Pillars"
    >
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Strategic Foundations</Reveal>
            <Reveal as="h2" className="h2">
              The Three Pillars of Distinction.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            Bridging advanced regulatory frameworks, food laboratory precision, and sustainable industrial innovation across the UAE.
          </Reveal>
        </div>

        <div className="showcase-split">
          <Reveal className="showcase-frame">
            <img
              src={assetUrl('images/hero-luxury.jpg')}
              alt="QAF Alliance food science, quality assurance and sustainability consulting"
              className={`showcase-frame__img ${imgLoaded ? 'is-loaded' : ''}`}
              onLoad={() => setImgLoaded(true)}
              onError={(e) => {
                e.target.onerror = null
                e.target.src = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80'
              }}
            />
            <div className="showcase-frame__scrim" />
          </Reveal>

          <Reveal delay={0.1} className="showcase-meta">
            <p className="showcase-meta__quote">
              Practical, measurable compliance engineered for food manufacturing, hospitality, and regional supply chains.
            </p>

            <div className="showcase-meta__facts">
              <div>
                <span className="showcase-meta__fact-val">HACCP &amp; ISO 22000</span>
                <span className="showcase-meta__fact-sub">Management Systems &amp; FSMS</span>
              </div>
              <div>
                <span className="showcase-meta__fact-val tabular">15+ Years Track Record</span>
                <span className="showcase-meta__fact-sub">Food Safety &amp; Operational Excellence</span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={handleConsultClick}
                className="link-editorial"
              >
                <span>Schedule an Executive Briefing</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </Reveal>
        </div>

        <div className="pillar-ledger" role="tablist" aria-label="Three Pillars">
          {pillars.map((p, idx) => {
            const isActive = activePillar === idx
            return (
              <button
                key={p.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`pillar-ledger__col ${isActive ? 'is-active' : ''}`}
                onClick={() => setActivePillar(idx)}
                onMouseEnter={() => setActivePillar(idx)}
              >
                <div className="pillar-ledger__top">
                  <span className="pillar-ledger__num">{p.num}</span>
                  <span className="pillar-ledger__sub">{p.subtitle}</span>
                </div>
                <h3 className="pillar-ledger__title">{p.title}</h3>
                <p className="pillar-ledger__text">{p.text}</p>
                {p.tags && p.tags.length > 0 && (
                  <p className="pillar-ledger__tags">{p.tags.join(' · ')}</p>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
