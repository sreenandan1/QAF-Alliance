import Reveal from './Reveal.jsx'
import { team } from '../data/content.js'

export default function Team() {
  const leader = team[0]

  if (!leader) return null

  return (
    <section id="team" className="sec">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Executive Leadership</Reveal>
            <Reveal as="h2" className="h2">
              Technical Leadership &amp; Operational Mastery.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            Hands-on professional leadership combining technical food science expertise, regulatory compliance acumen, and 15+ years of real-world UAE industry experience.
          </Reveal>
        </div>

        <div className="team-dossier">
          <Reveal direction="left" className="team-dossier__aside">
            <div className="team-dossier__monogram">{leader.initials || 'NA'}</div>
            <h3 className="team-dossier__name">{leader.name}</h3>
            <p className="team-dossier__role">{leader.role}</p>

            <ul className="team-dossier__meta-list">
              <li>
                <strong>Credentials</strong>
                <span>{leader.credentials}</span>
              </li>
              <li>
                <strong>Track Record</strong>
                <span>{leader.experience}</span>
              </li>
              <li>
                <strong>Verification</strong>
                <span>Verified Industry Expert</span>
              </li>
            </ul>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <p className="team-dossier__bio">{leader.bio}</p>

            {leader.specialisations && (
              <div>
                <span className="team-dossier__specs-title">
                  Core Specialisations &amp; Executive Focus Areas
                </span>
                <ul className="team-dossier__specs">
                  {leader.specialisations.map((spec, idx) => (
                    <li key={spec}>
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
