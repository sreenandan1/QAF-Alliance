import { useState } from 'react'
import { Send, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { services, site } from '../data/content.js'

export default function Contact() {
  const [state, setState] = useState('idle') // idle | busy | sent | error

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    setState('busy')
    try {
      if (site.formEndpoint) {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(f)
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        const text = `Hello QAF Alliance,\n\nI am ${f.name} from ${f.company}.\n- Service Domain: ${f.service}\n- Email: ${f.email}\n- Phone: ${f.phone}\n- Requirements: ${f.message}`
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
      }
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <section id="contact" className="sec sec--alt">
      <div className="wrap contact-split">
        <Reveal direction="left">
          <div className="eyebrow">Connect With Us</div>
          <h2 className="h2">Let&apos;s Connect. Let&apos;s Grow Together.</h2>
          <p className="sec-header__lead">
            Whether you are looking to strengthen food safety compliance, improve quality performance, develop your workforce, or implement sustainable business practices, QAF Alliance is ready to support your journey.
          </p>

          <div className="contact-meta-list">
            <div className="contact-meta-row">
              <span className="contact-meta-row__lbl">Location</span>
              <span className="contact-meta-row__val">{site.name} &middot; {site.location}</span>
            </div>
            <div className="contact-meta-row">
              <span className="contact-meta-row__lbl">Business Email</span>
              <span className="contact-meta-row__val">
                {site.email} <small>(Official email to be confirmed)</small>
              </span>
            </div>
            <div className="contact-meta-row">
              <span className="contact-meta-row__lbl">Telephone</span>
              <span className="contact-meta-row__val">
                Business contact number &middot; to be confirmed
              </span>
            </div>
            <div className="contact-meta-row">
              <span className="contact-meta-row__lbl">Direct Desk</span>
              <span className="contact-meta-row__val">
                <a
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello QAF Alliance, I would like to inquire about your services.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message via WhatsApp &rarr;
                </a>
              </span>
            </div>
          </div>

          <p className="contact-confidentiality">
            Strict Confidentiality Assured &mdash; all consultations and client proprietary information are protected under strict non-disclosure.
          </p>

          <div className="contact-socials">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-editorial"
            >
              <span>Instagram</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.1} as="div" className="form-panel">
          <div className="form-panel__head">
            <h3>Request a Consultation</h3>
            <p>Share your operational requirements and our team will get back to you promptly.</p>
          </div>

          <form className="form-ed" onSubmit={submit}>
            <div className="form-ed__row">
              <label>
                <span>Full Name *</span>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Tariq Al Nuaimi"
                />
              </label>
              <label>
                <span>Organization / Facility *</span>
                <input
                  name="company"
                  type="text"
                  required
                  placeholder="e.g. Emirates Food Industries"
                />
              </label>
            </div>

            <div className="form-ed__row">
              <label>
                <span>Work Email *</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                />
              </label>
              <label>
                <span>Contact Number *</span>
                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="+971 50 123 4567"
                />
              </label>
            </div>

            <label>
              <span>Service Domain of Interest *</span>
              <select name="service" required defaultValue="Food Industry Consultancy">
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    Service {s.letter}: {s.title}
                  </option>
                ))}
                <option value="Training Programmes">Customized Training Programmes</option>
                <option value="General Trading Inquiry">General Trading Inquiry</option>
                <option value="Other Advisory">Other / General Advisory Requirement</option>
              </select>
            </label>

            <label>
              <span>Business Requirements &amp; Scope *</span>
              <textarea
                name="message"
                rows={4}
                required
                placeholder="Briefly describe your operational challenges, facility type, or upcoming compliance audit targets..."
              />
            </label>

            <button
              type="submit"
              disabled={state === 'busy'}
              className="btn btn--gold btn--full"
            >
              <span>{state === 'busy' ? 'Sending Request...' : 'Submit Consultation Request'}</span>
              <Send size={15} />
            </button>

            {state === 'sent' && (
              <div className="form-ed__ok">
                Thank you. Your consultation request has been received.
              </div>
            )}
            {state === 'error' && (
              <div className="form-ed__ok">
                An error occurred. Please message our desk directly via WhatsApp.
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
