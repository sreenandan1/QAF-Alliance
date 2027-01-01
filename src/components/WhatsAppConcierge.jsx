import { MessageCircle } from 'lucide-react'
import { site } from '../data/content.js'

export default function WhatsAppConcierge() {
  const defaultMsg = encodeURIComponent(
    'Hello QAF Alliance, I would like to inquire about your executive food safety and advisory services.'
  )
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${defaultMsg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="vip-concierge"
      aria-label="Direct WhatsApp Advisory Desk"
    >
      <span className="vip-concierge__icon">
        <MessageCircle size={18} />
      </span>
      <span className="vip-concierge__text">
        <small>Direct Desk</small>
        <b>WhatsApp Advisory</b>
      </span>
    </a>
  )
}
