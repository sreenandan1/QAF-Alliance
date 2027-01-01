import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { projects, caseStudyNotice } from '../data/content.js'

export default function Projects({ onOpenConsultation }) {
  const [expandedProjects, setExpandedProjects] = useState({})

  const toggleProject = (idx) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }))
  }

  const handleInquire = (e) => {
    if (onOpenConsultation) {
      e.preventDefault()
      onOpenConsultation(e)
    }
  }

  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Selected Experience &amp; Case Studies</Reveal>
            <Reveal as="h2" className="h2">
              Demonstrated Industry Experience &amp; Impact.
            </Reveal>
          </div>
          <div>
            <Reveal as="p" className="sec-header__lead" delay={0.08}>
              Showcasing real-world practical industry experience across Food Safety Management Systems, sustainability, manufacturing audit readiness, and hospitality mystery audits.
            </Reveal>
            <p className="proj-notice">{caseStudyNotice}</p>
          </div>
        </div>

        <div className="proj-list">
          {projects.map((p, n) => {
            const isExpanded = Boolean(expandedProjects[n])
            return (
              <article className="proj-row" key={p.title}>
                <div>
                  <div className="proj-row__meta">
                    <span className="proj-row__num">
                      Case {String(n + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                    <span>&middot;</span>
                    <span>{p.sector}</span>
                    <span>&middot;</span>
                    <span>{p.caseType}</span>
                  </div>

                  <h3 className="proj-row__title">{p.title}</h3>

                  <div className="proj-row__blocks">
                    <div>
                      <span className="proj-row__lbl">Project Context</span>
                      <p className="proj-row__desc">{p.problem}</p>
                    </div>
                    <div>
                      <span className="proj-row__lbl">Strategic Intervention</span>
                      <p className="proj-row__desc">{p.result}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleProject(n)}
                    className="proj-row__areas-toggle"
                    aria-expanded={isExpanded}
                  >
                    <span>Key Focus Areas &amp; Deliverables ({p.areas.length})</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>

                  <ul className={`proj-row__areas ${isExpanded ? 'is-expanded' : ''}`}>
                    {p.areas.map((area) => (
                      <li key={area}>
                        <Check size={13} className="proj-row__area-check" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="proj-row__cta">
                    <a
                      className="link-editorial"
                      href="#contact"
                      onClick={handleInquire}
                    >
                      <span>Discuss a similar project</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </div>

                <div>
                  <div className="proj-row__media-frame">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="proj-row__img"
                      onError={(e) => {
                        e.target.onerror = null
                        e.target.src = p.fallback
                      }}
                    />
                  </div>
                  <div className="proj-row__metric-bar">
                    <strong className="proj-row__metric-val">{p.metric}</strong>
                    <span className="proj-row__metric-lbl">{p.metricLabel}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
