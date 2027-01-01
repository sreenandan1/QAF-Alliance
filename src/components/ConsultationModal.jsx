import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react'
import { site } from '../data/content.js'

const facilityTypes = [
  'Food Manufacturing & Processing',
  'Hotel, Resort & Luxury Dining',
  'Commercial Catering / Central Kitchen',
  'Restaurant, Café & Cloud Kitchen',
  'Retail, Supermarket & Logistics',
  'Corporate / Other Enterprise'
]

const advisoryScopes = [
  'HACCP & FSMS System Development',
  'ISO 22000 / ISO 9001 Certification',
  'BRCGS Food Safety Audit Readiness',
  'Plastic Reduction & Zero-Waste Gastronomy',
  'Mystery Guest & Service Quality Audits',
  'Certified Workforce Training Programmes',
  'General Trading & Supplies Facilitation',
  'Custom Advisory Consultation'
]

export default function ConsultationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1)
  const [facility, setFacility] = useState(facilityTypes[0])
  const [scope, setScope] = useState(advisoryScopes[0])
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleWhatsAppSend = () => {
    const text = `Hello QAF Alliance,\n\nI would like to request an executive consultation.\n- Name: ${name || 'N/A'}\n- Company: ${company || 'N/A'}\n- Facility Type: ${facility}\n- Advisory Scope: ${scope}\n- Email: ${email || 'N/A'}\n- Phone: ${phone || 'N/A'}\n- Requirements: ${notes || 'Standard advisory assessment'}`
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setStep(1)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            className="modal-box--ed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Request an Advisory Consultation"
          >
            <div className="modal-box__head">
              <span className="modal-box__eyebrow">Executive Desk &middot; QAF Alliance</span>
              <button
                type="button"
                className="modal-box__close"
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {!submitted ? (
              <div>
                <h3 className="modal-box__title">Request an Advisory Consultation</h3>
                <p className="modal-box__subtitle">
                  Select your operational sector and focus areas. Our senior partners respond promptly.
                </p>

                <div className="modal-steps">
                  <div className={`modal-step ${step >= 1 ? 'is-active' : ''}`}>
                    <span>01</span> Facility Type
                  </div>
                  <div className={`modal-step ${step >= 2 ? 'is-active' : ''}`}>
                    <span>02</span> Scope &amp; Goals
                  </div>
                  <div className={`modal-step ${step >= 3 ? 'is-active' : ''}`}>
                    <span>03</span> Contact Info
                  </div>
                </div>

                {step === 1 && (
                  <div>
                    <label className="modal-label">Select Your Facility or Enterprise Type</label>
                    <div className="modal-options-grid">
                      {facilityTypes.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`modal-opt-btn ${facility === item ? 'is-selected' : ''}`}
                          onClick={() => setFacility(item)}
                        >
                          <CheckCircle2 size={14} className="modal-opt-check" />
                          <span>{item}</span>
                        </button>
                      ))}
                    </div>

                    <div className="modal-actions">
                      <span />
                      <button
                        type="button"
                        className="btn btn--gold"
                        onClick={() => setStep(2)}
                      >
                        <span>Continue to Advisory Scope</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <label className="modal-label">Select Your Primary Operational Objective</label>
                    <div className="modal-options-grid">
                      {advisoryScopes.map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`modal-opt-btn ${scope === item ? 'is-selected' : ''}`}
                          onClick={() => setScope(item)}
                        >
                          <CheckCircle2 size={14} className="modal-opt-check" />
                          <span>{item}</span>
                        </button>
                      ))}
                    </div>

                    <div className="modal-actions">
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => setStep(1)}
                      >
                        &larr; Back
                      </button>
                      <button
                        type="button"
                        className="btn btn--gold"
                        onClick={() => setStep(3)}
                      >
                        <span>Proceed to Details</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <div className="modal-summary-line">
                      Targeting: <strong>{scope}</strong> for <strong>{facility}</strong>
                    </div>

                    <div className="modal-form-grid">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name *"
                        required
                      />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company / Organization *"
                        required
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email *"
                        required
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="WhatsApp / Phone Number *"
                        required
                      />
                      <textarea
                        className="full"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Specific requirements, audit timeline, or facility capacity..."
                      />
                    </div>

                    <div className="modal-actions">
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => setStep(2)}
                      >
                        &larr; Back
                      </button>

                      <button
                        type="button"
                        className="btn btn--gold"
                        onClick={handleWhatsAppSend}
                      >
                        <MessageCircle size={15} />
                        <span>Dispatch to WhatsApp Desk</span>
                      </button>
                    </div>

                    <p className="contact-confidentiality">
                      Strict non-disclosure confidentiality guaranteed.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="modal-box__submitted">
                <CheckCircle2 size={32} style={{ color: 'var(--gold)' }} />
                <h3>Consultation Request Dispatched</h3>
                <p style={{ color: 'var(--ink-2)', fontSize: '0.94rem' }}>
                  Thank you, <strong>{name || 'valued partner'}</strong>. Your inquiry regarding <strong>{scope}</strong> for <strong>{company || facility}</strong> has been queued directly for our advisory team.
                </p>
                <button
                  type="button"
                  className="btn btn--gold"
                  onClick={handleReset}
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
