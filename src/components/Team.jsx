import { Sparkles, Award, CheckCircle2, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { team } from '../data/content.js'

export default function Team() {
  const leader = team[0]

  if (!leader) return null

  return (
    <section id="team" className="sec sec--cream team-sec">
      <div className="wrap">
        <div className="sec-header-center">
          <Reveal className="sec-tag">
            <Sparkles size={14} />
            <span>Executive Leadership</span>
          </Reveal>
          <Reveal as="h2" className="h2 sec-title-center">
            Technical Leadership & Operational Mastery.
          </Reveal>
          <Reveal as="p" className="sec-subtitle-center" delay={0.1}>
            Hands-on professional leadership combining technical food science expertise, regulatory compliance acumen, and 15+ years of real-world UAE industry experience.
          </Reveal>
        </div>

        {/* Executive Leadership Spotlight (Centered Single Executive Profile) */}
        <div className="team-exec-grid team-exec-grid--single">
          <Reveal delay={0.15} className="team-exec-card team-exec-card--spotlight">
            {/* Header Row: Monogram Seal + Role Info */}
            <div className="team-exec-card__head">
              <div className="team-exec-card__seal">
                <span className="team-exec-card__initials">{leader.initials || 'NA'}</span>
                <div className="team-exec-card__seal-ring" aria-hidden="true" />
              </div>

              <div className="team-exec-card__titles">
                <div className="team-exec-card__badge-row">
                  <span className="team-exec-card__exp-pill">{leader.experience}</span>
                  <span className="team-exec-card__status-pill">
                    <ShieldCheck size={13} />
                    Verified Industry Expert
                  </span>
                </div>
                <h3 className="team-exec-card__name">{leader.name}</h3>
                <p className="team-exec-card__role">{leader.role}</p>
                <span className="team-exec-card__cred">
                  <Award size={14} />
                  {leader.credentials}
                </span>
              </div>
            </div>

            {/* Narrative Bio */}
            <p className="team-exec-card__bio">{leader.bio}</p>

            {/* Specialisations Grid */}
            {leader.specialisations && (
              <div className="team-exec-card__specs">
                <span className="team-exec-card__specs-title">
                  Core Specialisations & Executive Focus Areas:
                </span>
                <ul className="team-exec-card__specs-list">
                  {leader.specialisations.map((spec) => (
                    <li key={spec}>
                      <CheckCircle2 size={14} className="team-exec-card__check" />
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
