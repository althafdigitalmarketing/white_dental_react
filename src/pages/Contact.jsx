import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, MapPin, Mail, Globe, Clock, Siren, Check, Loader2, AlertCircle } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import { Button } from '@/components/ui/button'
import { submitAppointment } from '@/lib/submitAppointment'

const INITIAL_FORM = { n: '', p: '', b: '', t: '', d: '', time: '', m: '', consent: false }

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null) // 'success' | 'error'
  const [error, setError] = useState('')

  const handleChange = e => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm(f => ({ ...f, [e.target.name]: value }))
    setStatus(null)
  }

  const whatsappUrl = () => {
    let msg = 'Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.'
    msg += '%0AName%3A%20' + encodeURIComponent(form.n)
    msg += '%0APhone%3A%20' + encodeURIComponent(form.p)
    if (form.b)    msg += '%0ABranch%3A%20'          + encodeURIComponent(form.b)
    if (form.t)    msg += '%0ATreatment%3A%20'        + encodeURIComponent(form.t)
    if (form.d)    msg += '%0APreferred%20Date%3A%20' + form.d
    if (form.time) msg += '%0APreferred%20Time%3A%20' + encodeURIComponent(form.time)
    if (form.m)    msg += '%0AMessage%3A%20'          + encodeURIComponent(form.m)
    return 'https://wa.me/919747405236?text=' + msg
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    setStatus(null)
    setError('')
    // Honeypot is uncontrolled — read straight from the DOM so bots that
    // set it without React events are caught too.
    const honeypot = e.target.querySelector('input[name="botcheck"]')
    let result
    try {
      result = await submitAppointment({
        name: form.n.trim(),
        phone: form.p.trim(),
        branch: form.b,
        treatment: form.t,
        date: form.d,
        time: form.time,
        message: form.m.trim(),
        botcheck: honeypot ? honeypot.checked : false,
      })
    } catch {
      result = { ok: false, error: 'Sorry, something went wrong. Please try again.' }
    }
    setSending(false)
    if (result.ok) {
      setStatus('success')
      setForm(INITIAL_FORM)
    } else {
      setStatus('error')
      setError(result.error || 'Sorry, something went wrong. Please try again.')
    }
  }

  const inputCls = 'font-[inherit] text-[14px] font-normal px-3.5 py-3 border border-[#cfe0db] rounded-[12px] bg-white text-[#153f43] transition-all focus:outline-none focus:border-[#236b68] focus:shadow-[0_0_0_4px_rgba(35,107,104,.12)] w-full min-h-[46px]'

  return (
    <>
      <PageHero
        title="Contact & Book Appointment"
        subtitle="Reach out to our team — we're happy to help you find the right care."
        breadcrumb="Contact"
      />

      {/* Contact + Booking */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-[1fr_1.3fr] gap-6 sm:gap-10 items-start">

          {/* Left: Contact info */}
          <div className="bg-[#eaf4f1] rounded-[22px] p-6 sm:p-9 reveal">
            <span className="eyebrow">COME SAY HELLO</span>
            <h2 className="leading-[1.15] font-[Manrope] font-bold mt-3 mb-2" style={{ fontSize: 'clamp(22px, 3vw, 36px)' }}>
              Let's Take Care of Your Smile.
            </h2>
            <p className="text-[#657b7a] leading-[1.75] text-sm mb-6">Have questions or ready to book? Our team is here to help you take the next step towards better dental care.</p>

            <div className="grid gap-4">
              <div className="flex gap-3 items-start text-[14px]">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-white grid place-items-center flex-shrink-0" aria-hidden="true"><Phone size={18} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <div>
                  <small className="block text-[#708382] text-[11px] mb-1 tracking-[0.05em] uppercase font-semibold">Call Us</small>
                  <strong><a href="tel:+919747405236" className="hover:text-[#236b68] transition-colors">+91 97474 05236</a></strong>
                </div>
              </div>
              <div className="flex gap-3 items-start text-[14px]">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-white grid place-items-center flex-shrink-0" aria-hidden="true"><MapPin size={18} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <div>
                  <small className="block text-[#708382] text-[11px] mb-1 tracking-[0.05em] uppercase font-semibold">Visit Us</small>
                  <strong className="block">Manacaud, Thiruvananthapuram, Kerala</strong>
                  <strong className="block">Kamaleshwaram, Thiruvananthapuram, Kerala</strong>
                </div>
              </div>
              <div className="flex gap-3 items-start text-[14px]">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-white grid place-items-center flex-shrink-0" aria-hidden="true"><Mail size={18} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <div>
                  <small className="block text-[#708382] text-[11px] mb-1 tracking-[0.05em] uppercase font-semibold">Email Us</small>
                  <strong>
                    <a href="mailto:whitedentalfayaz@gmail.com" className="hover:text-[#236b68] transition-colors break-all">
                      whitedentalfayaz@gmail.com
                    </a>
                  </strong>
                </div>
              </div>
              <div className="flex gap-3 items-start text-[14px]">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-white grid place-items-center flex-shrink-0" aria-hidden="true"><Globe size={18} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <div>
                  <small className="block text-[#708382] text-[11px] mb-1 tracking-[0.05em] uppercase font-semibold">Website</small>
                  <strong>
                    <a href="https://www.whitedentaltvm.in" className="hover:text-[#236b68] transition-colors break-all">
                      www.whitedentaltvm.in
                    </a>
                  </strong>
                </div>
              </div>
              <div className="flex gap-3 items-start text-[14px]">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-white grid place-items-center flex-shrink-0" aria-hidden="true"><Clock size={18} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <div>
                  <small className="block text-[#708382] text-[11px] mb-1 tracking-[0.05em] uppercase font-semibold">Clinic Hours</small>
                  <strong className="block">[Mon–Sat: Hours to be confirmed]</strong>
                  <span className="text-xs text-[#829091]">Please call to confirm current availability</span>
                </div>
              </div>
            </div>

            <Button variant="primary" asChild className="mt-6">
              <a href="https://wa.me/919747405236?text=Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment.">
                Book on WhatsApp <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </Button>
          </div>

          {/* Right: Booking form */}
          <div className="bg-white border border-[#dfe9e6] rounded-[22px] p-6 sm:p-8 shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal">
            <h3 className="text-[20px] sm:text-[22px] font-[Manrope] font-bold mb-1.5">Request an Appointment</h3>
            <p className="text-[#718082] text-[13px] leading-[1.65] mb-5 sm:mb-6">Fill in your details below and our team will contact you to confirm your appointment.</p>
            <form
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              onSubmit={handleSubmit}
            >
              <label className="sm:col-span-2 grid gap-1.5 text-xs font-bold text-[#153f43]">
                Your name
                <input name="n" required placeholder="Full name" value={form.n} onChange={handleChange} className={inputCls} autoComplete="name" />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#153f43]">
                Phone number
                <input name="p" type="tel" required placeholder="Mobile number" value={form.p} onChange={handleChange} className={inputCls} autoComplete="tel" />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#153f43]">
                Preferred Branch
                <select name="b" value={form.b} onChange={handleChange} className={inputCls}>
                  <option value="">Select branch</option>
                  <option>Manacaud</option>
                  <option>Kamaleshwaram</option>
                </select>
              </label>
              <label className="sm:col-span-2 grid gap-1.5 text-xs font-bold text-[#153f43]">
                Treatment needed
                <select name="t" value={form.t} onChange={handleChange} className={inputCls}>
                  <option value="">Select treatment…</option>
                  <option>Root Canal Treatment</option>
                  <option>Dental Implants</option>
                  <option>Clear Aligners</option>
                  <option>Teeth Whitening</option>
                  <option>Crowns & Bridges</option>
                  <option>Braces & Orthodontics</option>
                  <option>General Check-up</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#153f43]">
                Preferred date
                <input name="d" type="date" value={form.d} onChange={handleChange} className={inputCls} />
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#153f43]">
                Preferred time
                <select name="time" value={form.time} onChange={handleChange} className={inputCls}>
                  <option value="">Any time</option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </label>
              <label className="sm:col-span-2 grid gap-1.5 text-xs font-bold text-[#153f43]">
                Message (optional)
                <textarea
                  name="m"
                  rows={3}
                  placeholder="Describe your concern or any questions you have"
                  value={form.m}
                  onChange={handleChange}
                  className={inputCls}
                  style={{ minHeight: '90px', resize: 'vertical' }}
                />
              </label>
              {/* Honeypot — hidden from real users; uncontrolled so bots can't dodge it via React state */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <label className="sm:col-span-2 flex items-start gap-2.5 text-[13px] leading-[1.6] text-[#153f43] cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={form.consent}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-[#236b68] flex-shrink-0"
                />
                <span>
                  I agree to be contacted about my appointment, as described in our{' '}
                  <Link to="/privacy" className="text-[#236b68] font-bold hover:underline">privacy policy</Link>.
                </span>
              </label>
              {status === 'success' && (
                <p role="status" className="sm:col-span-2 m-0 flex items-center gap-2 rounded-[12px] border border-[#236b68]/40 bg-[#e8f5f2] px-4 py-3 text-[13px] font-semibold text-[#1c5a57]">
                  <Check size={16} strokeWidth={2.5} className="flex-shrink-0" aria-hidden="true" />
                  Thank you, we'll contact you shortly.
                </p>
              )}
              {status === 'error' && (
                <div role="alert" className="sm:col-span-2 rounded-[12px] border border-[#e5b1a5] bg-[#fdf1ee] px-4 py-3.5">
                  <p className="m-0 flex items-center gap-2 text-[13px] font-semibold text-[#a4432f]">
                    <AlertCircle size={16} strokeWidth={2} className="flex-shrink-0" aria-hidden="true" />
                    {error}
                  </p>
                  <p className="m-0 mt-1.5 text-[12px] text-[#b06a58]">Or reach us instantly:</p>
                  <Button asChild variant="secondary" size="sm" className="mt-2.5">
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                      Book on WhatsApp <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" variant="primary" className="w-full min-h-[52px]" disabled={sending}>
                  {sending ? (
                    <>
                      <Loader2 size={16} strokeWidth={2} className="animate-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>Request Appointment <ArrowRight size={16} strokeWidth={2} aria-hidden="true" /></>
                  )}
                </Button>
              </div>
              <p className="sm:col-span-2 text-[11px] text-[#98a4a4] text-center m-0">
                Submitting this form does not confirm an appointment. Our team will get in touch to confirm availability.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="mb-6 sm:mb-8 reveal">
            <span className="eyebrow">FIND US</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>We're easy to find.</h2>
          </div>
          <div className="rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal">
            <iframe
              loading="lazy"
              title="Map to White Dental Clinic"
              src="https://www.google.com/maps?q=White+Dental+Clinic+Manacaud+Thiruvananthapuram&output=embed"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0 block"
              style={{ height: 'clamp(280px, 40vw, 420px)' }}
            />
          </div>
        </div>
      </section>

      {/* Hours + Emergency */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-8 sm:gap-10 items-start">
          <div className="reveal">
            <span className="eyebrow">WHEN WE'RE OPEN</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Opening hours.</h2>
            <table className="border-collapse w-full max-w-[380px] mt-4">
              <tbody>
                {[['Monday – Saturday', '[Opening Hours]'], ['Sunday', '[Please call to confirm]'], ['Emergency', '+91 97474 05236']].map(([day, time]) => (
                  <tr key={day}>
                    <td className="py-3 border-b border-[#dfe9e6] text-sm">{day}</td>
                    <td className="py-3 border-b border-[#dfe9e6] text-sm text-right font-bold">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[13px] text-[#829091] leading-[1.65]">Hours may vary. Please call or WhatsApp us to confirm before travelling.</p>
          </div>
          <div className="reveal">
            <span className="eyebrow">URGENT CARE</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Emergency contact.</h2>
            <div className="mt-4 bg-gradient-to-br from-[rgba(21,63,67,.06)] to-[rgba(35,107,104,.1)] border border-[#236b68] rounded-[18px] p-5 sm:p-7 flex gap-4 sm:gap-5 items-start">
              <div className="flex-shrink-0 mt-0.5" aria-hidden="true"><Siren size={28} strokeWidth={1.75} className="text-[#236b68]" /></div>
              <div>
                <h3 className="text-[16px] sm:text-[17px] font-bold text-[#236b68] mb-2">Dental Emergency?</h3>
                <p className="text-[13px] text-[#718082] leading-[1.75] mb-3">If you are experiencing severe tooth pain, swelling, a knocked-out tooth or any other dental emergency, please contact us immediately.</p>
                <p className="text-[13px] text-[#718082] leading-[1.75]">
                  <strong>Call us:</strong>{' '}
                  <a href="tel:+919747405236" className="text-[#236b68] font-bold hover:underline">+91 97474 05236</a><br />
                  <strong>WhatsApp:</strong>{' '}
                  <a href="https://wa.me/919747405236?text=I+have+a+dental+emergency" className="inline-flex items-center gap-1 text-[#236b68] font-bold hover:underline">Message us now <ArrowRight size={16} strokeWidth={2} aria-hidden="true" /></a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
