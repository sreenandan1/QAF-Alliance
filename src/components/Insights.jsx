import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { insights, insightsCategories, site } from '../data/content.js'

export default function Insights() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(6)

  const filteredInsights =
    activeCategory === 'All'
      ? insights
      : insights.filter((item) => item.category === activeCategory)

  const displayedList =
    activeCategory === 'All'
      ? filteredInsights.slice(0, visibleCount)
      : filteredInsights

  return (
    <section id="insights" className="sec">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Insights &amp; Knowledge Centre</Reveal>
            <Reveal as="h2" className="h2">
              Knowledge That Drives Excellence.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            Sharing practical knowledge, industry developments, regulatory updates, and professional guidance across the UAE and GCC.
          </Reveal>
        </div>

        <div className="ins-toolbar">
          <div className="ins-tabs" role="tablist" aria-label="Insights Categories">
            {insightsCategories.map((cat) => {
              const isSelected = cat === activeCategory
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ins-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveCategory(cat)
                    setVisibleCount(6)
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="ins-links">
            <a
              className="link-editorial"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              className="link-editorial"
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Instagram</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="ins-grid">
          {displayedList.map((p, n) => (
            <Reveal
              as="article"
              key={p.title}
              delay={n * 0.04}
              className="ins-article"
            >
              <div className="ins-article__media">
                <img
                  src={p.image}
                  alt={p.title}
                  className="ins-article__img"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src =
                      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
                  }}
                />
              </div>

              <div className="ins-article__meta">
                <span className="ins-article__cat">{p.category}</span>
                <span>{p.readTime}</span>
              </div>

              <h3 className="ins-article__title">{p.title}</h3>
              <p className="ins-article__text">{p.text}</p>

              <a
                className="link-editorial"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Read Advisory Dispatch</span>
                <ArrowUpRight size={14} />
              </a>
            </Reveal>
          ))}
        </div>

        {activeCategory === 'All' && visibleCount < filteredInsights.length && (
          <div className="ins__more-wrap">
            <button
              type="button"
              className="btn btn--outline-gold"
              onClick={() => setVisibleCount((prev) => prev + 6)}
            >
              <span>View More Publications ({filteredInsights.length - visibleCount} remaining)</span>
              <ChevronDown size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
