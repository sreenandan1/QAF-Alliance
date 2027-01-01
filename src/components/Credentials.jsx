import Reveal from './Reveal.jsx'
import { credentials, credentialsDisclaimer, standards } from '../data/content.js'

export default function Credentials() {
  return (
    <section id="credentials" className="sec sec--alt">
      <div className="wrap">
        <div className="sec-header">
          <div>
            <Reveal className="eyebrow">Professional Credentials &amp; Standards</Reveal>
            <Reveal as="h2" className="h2">
              Professional Qualifications &amp; Competencies.
            </Reveal>
          </div>
          <Reveal as="p" className="sec-header__lead" delay={0.08}>
            Our professional expertise is supported by advanced academic qualifications, internationally recognized lead auditor certifications, and extensive industry experience.
          </Reveal>
        </div>

        <div className="cred-table">
          {credentials.map((cred, idx) => (
            <Reveal
              key={cred.title}
              delay={idx * 0.03}
              className="cred-cell"
            >
              <div className="cred-cell__top">
                <span className="cred-cell__num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="cred-cell__issuer">{cred.issuer}</span>
              </div>
              <h3 className="cred-cell__title">{cred.title}</h3>
              <p className="cred-cell__desc">{cred.desc}</p>
            </Reveal>
          ))}
        </div>

        <p className="proj-notice" style={{ marginBottom: '3.5rem' }}>
          {credentialsDisclaimer}
        </p>

        <div>
          <div className="std-subhead">
            <Reveal as="h3" className="std-subhead__title">
              Global &amp; Regional Standards We Implement
            </Reveal>
            <Reveal as="p" className="std-subhead__desc" delay={0.08}>
              Proven methodologies preparing your enterprise for regulatory approvals and international benchmark certifications.
            </Reveal>
          </div>

          <div className="std-table">
            {standards.map((s, idx) => (
              <Reveal
                key={s.name}
                delay={idx * 0.03}
                className="std-cell"
              >
                <span className="std-cell__code">{s.code}</span>
                <h4 className="std-cell__title">{s.name}</h4>
                <p className="std-cell__text">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
