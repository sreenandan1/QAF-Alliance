import { useState, useMemo, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { trainingDomains, trainingNote } from '../data/content.js'

export default function Training({ onOpenConsultation }) {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedMobile, setExpandedMobile] = useState(false)
  const currentDomain = trainingDomains[activeDomainIdx]

  useEffect(() => {
    setExpandedMobile(false)
  }, [activeDomainIdx, searchQuery])

  const displayedCourses = useMemo(() => {
    const q = searchQuery.toLowerCase().trim()
    if (!q) return currentDomain.courses

    return currentDomain.courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.highlights.toLowerCase().includes(q) ||
        c.target.toLowerCase().includes(q)
    )
  }, [currentDomain, searchQuery])

  const handleCourseInquire = (e) => {
    if (onOpenConsultation) {
      e.preventDefault()
      onOpenConsultation(e)
    }
  }

  return (
    <section id="training" className="sec sec--alt">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Training Programmes</Reveal>
            <Reveal as="h2" className="h2">
              Developing Competent Professionals Through Practical Training.
            </Reveal>
          </div>
          <div>
            <Reveal as="p" className="sec-header__lead" delay={0.08}>
              Industry-focused training programmes designed to strengthen operational habits, enhance regulatory compliance, and build sustainable food safety culture.
            </Reveal>
            <p className="train-note">{trainingNote}</p>
          </div>
        </div>

        <div className="train-toolbar">
          <div className="train-tabs" role="tablist" aria-label="Training Domains">
            {trainingDomains.map((domain, idx) => {
              const isSelected = idx === activeDomainIdx
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`train-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveDomainIdx(idx)
                    setSearchQuery('')
                  }}
                >
                  <span>{domain.name}</span>
                  <span className="train-tab__count">{domain.courses.length}</span>
                </button>
              )
            })}
          </div>

          <div className="train-search">
            <Search size={15} className="train-search__icon" />
            <input
              type="text"
              placeholder="Search syllabus..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="train-search__input"
              aria-label="Search training syllabus"
            />
            {searchQuery && (
              <button
                type="button"
                className="train-search__clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                &times;
              </button>
            )}
          </div>
        </div>

        <div className="train-domain-meta">
          <h3 className="train-domain-meta__title">
            {currentDomain.name} &mdash; {currentDomain.badge}
          </h3>
          <p className="train-domain-meta__desc">{currentDomain.desc}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentDomain.id + searchQuery}
            className="train-table"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {displayedCourses.length > 0 ? (
              displayedCourses.map((course, cIdx) => (
                <div
                  key={course.title}
                  className={`train-row ${
                    cIdx >= 3 && !expandedMobile ? 'course-row--hidden-mobile' : ''
                  }`}
                >
                  <span className="train-row__num">
                    {String(cIdx + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <h4 className="train-row__title">{course.title}</h4>
                    <span className="train-row__target">{course.target}</span>
                  </div>

                  <p className="train-row__highlights">{course.highlights}</p>

                  <span className="train-row__duration">{course.duration}</span>

                  <button
                    type="button"
                    onClick={handleCourseInquire}
                    className="train-row__action"
                  >
                    <span>Inquire</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ))
            ) : (
              <div className="train__no-results">
                <p>No modules found matching &ldquo;{searchQuery}&rdquo; in this domain.</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="btn btn--outline-gold"
                >
                  Clear Filter
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {displayedCourses.length > 3 && (
          <div className="train__mobile-expand-wrap">
            <button
              type="button"
              onClick={() => setExpandedMobile(!expandedMobile)}
              className="btn btn--ghost btn--full"
              aria-label={expandedMobile ? 'Show fewer courses' : 'Show all courses in this domain'}
            >
              <span>
                {expandedMobile
                  ? 'Show Fewer Courses'
                  : `Show All Courses (+${displayedCourses.length - 3} More)`}
              </span>
              {expandedMobile ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
