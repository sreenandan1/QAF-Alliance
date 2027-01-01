import Reveal from './Reveal.jsx'
import { about } from '../data/content.js'
import { assetUrl } from '../utils/asset.js'

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">About QAF Alliance</Reveal>
            <Reveal as="h2" className="h2">
              Your Trusted Partner in Quality, Food Safety &amp; Sustainability.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            Combining technical mastery with real-world operational experience across UAE food manufacturing, hospitality, and corporate sectors.
          </Reveal>
        </div>

        <div className="about-split">
          <Reveal direction="left" className="about-media">
            <div className="about-media__frame">
              <img
                src={assetUrl('images/about-luxury.jpg')}
                alt="Food Quality & Laboratory Excellence at QAF Alliance"
                className="about-media__img"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80'
                }}
              />
            </div>
            <div className="about-media__caption">
              <span>Food Safety &amp; Quality Management Leadership</span>
              <strong>15+ Years</strong>
            </div>
          </Reveal>

          <div>
            <Reveal direction="right" delay={0.1}>
              <p className="about-prose__lead">{about.lead}</p>
              {about.paragraphs.map((p, idx) => (
                <p key={idx} className="about-prose__p">{p}</p>
              ))}
            </Reveal>

            <Reveal direction="right" delay={0.18} className="about-mv">
              <div>
                <span className="about-mv__label">Our Mission</span>
                <p className="about-mv__text">{about.mission}</p>
              </div>
              <div>
                <span className="about-mv__label">Our Vision</span>
                <p className="about-mv__text">{about.vision}</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="about-values">
          <div className="about-values__head">
            <div>
              <Reveal className="eyebrow">Guiding Principles</Reveal>
              <Reveal as="h3" className="about-values__title">Our Core Values</Reveal>
            </div>
            <Reveal as="p" className="about-values__sub" delay={0.08}>
              The institutional values that guide our advisory engagements, client relationships, and continuous pursuit of excellence.
            </Reveal>
          </div>

          <div className="values-table">
            {about.coreValues.map((val, idx) => (
              <Reveal
                key={val.title}
                direction="up"
                delay={idx * 0.04}
                className="val-row"
              >
                <span className="val-row__num">{val.num}</span>
                <div>
                  <h4 className="val-row__title">{val.title}</h4>
                  <p className="val-row__desc">{val.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
