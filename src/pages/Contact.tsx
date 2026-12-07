import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { PageHero, Seo } from '../components/common'
import { WhatsAppIcon } from '../components/WhatsAppButton'
import { services } from '../data/services'
import { fullAddress, mapEmbedSrc, mapLink, site, whatsappLink } from '../data/site'

// Free form-to-email service. Create a key at web3forms.com with the business
// email and set VITE_WEB3FORMS_KEY in the hosting dashboard. Without a key, the
// form opens WhatsApp with the message filled in, so no enquiry is lost.
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

export default function Contact() {
  const [params] = useSearchParams()
  const preset = services.find((s) => s.slug === params.get('service'))?.title ?? ''
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('botcheck')) return
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const service = String(data.get('service') ?? '')
    const message = String(data.get('message') ?? '').trim()

    if (!FORM_KEY) {
      const text = `Hello DhanVriksha Financial Services LLP,\nName: ${name}\nPhone: ${phone}${email ? `\nEmail: ${email}` : ''}${service ? `\nService: ${service}` : ''}\n\n${message}`
      window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
      setStatus({ kind: 'sent' })
      form.reset()
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `Website enquiry${service ? `: ${service}` : ''} from ${name}`,
          from_name: 'DhanVriksha Financial Services LLP Website',
          name,
          phone,
          email,
          service,
          message,
        }),
      })
      const json = (await res.json()) as { success?: boolean; message?: string }
      if (!res.ok || !json.success) throw new Error(json.message || 'Could not send')
      setStatus({ kind: 'sent' })
      form.reset()
    } catch {
      setStatus({ kind: 'error', message: 'Sorry, your message could not be sent. Please call or WhatsApp us instead.' })
    }
  }

  return (
    <>
      <Seo title="Contact Us" description={`Contact ${site.name}: ${fullAddress}. Call ${site.phones.join(' / ')} or email ${site.email}.`} />
      <PageHero eyebrow="Contact us" title="We Would Be Happy to Hear From You" crumbs={[{ label: 'Contact Us' }]}>
        Visit our office, call, WhatsApp or send us a message. We usually respond within one working day.
      </PageHero>

      <section className="section">
        <div className="container contact">
          <div className="contact__info">
            <ul className="contact-cards">
              <li className="contact-card">
                <span className="contact-card__icon"><MapPin size={22} aria-hidden /></span>
                <div>
                  <h2>Visit our office</h2>
                  <p>
                    {site.address.line1},<br />
                    {site.address.line2},<br />
                    {site.address.city}, {site.address.state}
                  </p>
                  <a href={mapLink} target="_blank" rel="noopener noreferrer" className="link">Get directions →</a>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon"><Phone size={22} aria-hidden /></span>
                <div>
                  <h2>Call us</h2>
                  <p>
                    {site.phones.map((p, i) => (
                      <span key={p}>
                        <a href={`tel:${site.phoneLinks[i]}`}>{p}</a>
                        <br />
                      </span>
                    ))}
                  </p>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon"><Mail size={22} aria-hidden /></span>
                <div>
                  <h2>Email us</h2>
                  <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon contact-card__icon--wa"><WhatsAppIcon size={22} /></span>
                <div>
                  <h2>WhatsApp</h2>
                  <p><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Start a chat</a></p>
                </div>
              </li>
              {site.hours.length > 0 && (
                <li className="contact-card">
                  <span className="contact-card__icon"><Clock size={22} aria-hidden /></span>
                  <div>
                    <h2>Office hours</h2>
                    <p>
                      {site.hours.map((h) => (
                        <span key={h.days}>{h.days}: {h.time}<br /></span>
                      ))}
                    </p>
                  </div>
                </li>
              )}
            </ul>
          </div>

          <div className="contact__form">
            {status.kind === 'sent' ? (
              <div className="form-done" role="status">
                <CheckCircle2 size={48} aria-hidden />
                <h2>Thank you!</h2>
                <p>{FORM_KEY ? 'We have received your message and will get back to you shortly.' : 'Your message is ready in WhatsApp. Please press send there.'}</p>
                <button className="btn btn--outline" onClick={() => setStatus({ kind: 'idle' })}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate={false}>
                <h2 className="form__title">Send us a message</h2>
                <p className="form__hint">Fields marked * are required.</p>
                <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />
                <div className="form__row">
                  <label className="field">
                    <span>Full name *</span>
                    <input name="name" required autoComplete="name" maxLength={80} />
                  </label>
                  <label className="field">
                    <span>Mobile number *</span>
                    <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="^(\+91[\s-]?)?[6-9]\d{9}$" title="10-digit Indian mobile number" />
                  </label>
                </div>
                <div className="form__row">
                  <label className="field">
                    <span>Email</span>
                    <input name="email" type="email" autoComplete="email" />
                  </label>
                  <label className="field">
                    <span>Service</span>
                    <select name="service" defaultValue={preset}>
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>{s.title}</option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>
                <label className="field">
                  <span>How can we help? *</span>
                  <textarea name="message" required rows={5} maxLength={1500} />
                </label>
                <label className="consent">
                  <input type="checkbox" required />
                  <span>I agree to be contacted by DhanVriksha Financial Services LLP about my enquiry.</span>
                </label>
                {status.kind === 'error' && <p className="form__error" role="alert">{status.message}</p>}
                <button type="submit" className="btn btn--green btn--lg" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' ? 'Sending…' : <>Send Message <Send size={18} aria-hidden /></>}
                </button>
                <p className="form__privacy">Your details are used only to respond to your enquiry. We never share them.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="map" aria-label="Office location map">
        <iframe title={`Map showing ${site.name}, ${site.address.city}`} src={mapEmbedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  )
}
