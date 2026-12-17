import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Phone, MessageCircle, Mail, Globe } from 'lucide-react'
import logo from '@/assets/logo.svg'

const footerLinks = [
  { label: 'Home',           to: '/' },
  { label: 'About Us',       to: '/about' },
  { label: 'Treatments',     to: '/treatments' },
  { label: 'Why Choose Us',  to: '/why-us' },
  { label: 'Our Doctors',    to: '/#team' },
  { label: 'Gallery',        to: '/gallery' },
  { label: 'Contact',        to: '/contact' },
]

const treatmentLinks = [
  'Root Canal Treatment',
  'Dental Implants',
  'Clear Aligners',
  'Teeth Whitening',
  'Crowns and Bridges',
  'Braces & Orthodontics',
]

export default function Footer() {
  const { pathname } = useLocation()
  const contactRef = useRef(null)
  // The Home trust strip gates the bar: keep it down until the cards have
  // left the screen, so it can never float over them.
  const stripRef = useRef(null)

  const [pastHero, setPastHero] = useState(() => window.scrollY > window.innerHeight)
  const [stripGone, setStripGone] = useState(() => {
    const strip = document.querySelector('section[aria-label="Clinic highlights"]')
    return !strip || strip.getBoundingClientRect().bottom <= 0
  })
  const [contactVisible, setContactVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight)
      const strip = stripRef.current
      setStripGone(!strip || strip.getBoundingClientRect().bottom <= 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    stripRef.current = document.querySelector('section[aria-label="Clinic highlights"]')
  }, [pathname])

  useEffect(() => {
    const el = contactRef.current
    if (!el) return
    const io = new IntersectionObserver(
      entries => entries.forEach(e => setContactVisible(e.isIntersecting)),
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const showBar = pastHero && stripGone && !contactVisible

  return (
    <footer className={`bg-[#161719] text-white pt-16 sm:pt-20 pb-0${showBar ? ' bar-clear' : ''}`}>
      <div className="container-x">
        {/* Big editorial sign-off */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 sm:pb-12 border-b border-white/10">
          <div>
            <span className="eyebrow text-white/40 mb-5">White Dental Clinic</span>
            <p className="font-medium leading-[1.02] tracking-[-0.035em] text-white text-[length:clamp(34px,4.8vw,64px)]">
              Excellence in every <span className="font-serif italic font-normal">smile.</span>
            </p>
          </div>
          <Link
            to="/contact"
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-[12.5px] font-semibold text-white/90 hover:bg-white hover:text-[#1a1b1e] hover:border-white transition-all duration-300 min-h-[44px]"
          >
            Book an Appointment
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] gap-9 sm:gap-10 lg:gap-12 py-12 sm:py-14">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 no-underline" aria-label="White Dental Clinic — home">
              <img
                src={logo}
                alt=""
                width="34"
                height="34"
                className="w-[34px] h-[34px] rounded-full object-contain bg-white p-1.5"
              />
              <span className="flex items-baseline gap-1.5">
                <span className="text-white text-[13px] font-semibold">White Dental</span>
                <span className="font-serif italic text-[15px] text-white/70">Clinic</span>
              </span>
            </Link>
            <p className="text-white/45 text-[13.5px] leading-[1.8] max-w-[300px] mt-5 mb-5">
              Modern dentistry, thoughtful care and attention that puts your smile first. We're here to support your oral health with care you can feel confident about.
            </p>
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/35">
              Manacaud &amp; Kamaleshwaram · Thiruvananthapuram
            </span>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-white/40 mb-5">Menu</h4>
            <ul className="list-none m-0 p-0 grid gap-3">
              {footerLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-white/65 text-[13.5px] hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-white/40 mb-5">Treatments</h4>
            <ul className="list-none m-0 p-0 grid gap-3">
              {treatmentLinks.map(t => (
                <li key={t}>
                  <Link to="/treatments" className="text-white/65 text-[13.5px] hover:text-white transition-colors">{t}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div ref={contactRef}>
            <h4 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-white/40 mb-5">Contact Us</h4>
            <ul className="list-none m-0 p-0 grid gap-3.5">
              <li className="flex items-start gap-3 text-[13.5px] text-white/65">
                <MapPin size={15} strokeWidth={1.5} className="flex-shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                <span>Manacaud | Kamaleshwaram, Thiruvananthapuram, Kerala</span>
              </li>
              <li className="flex items-start gap-3 text-[13.5px] text-white/65">
                <Phone size={15} strokeWidth={1.5} className="flex-shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                <a href="tel:+919747405236" className="hover:text-white transition-colors">+91 97474 05236</a>
              </li>
              <li className="flex items-start gap-3 text-[13.5px] text-white/65">
                <MessageCircle size={15} strokeWidth={1.5} className="flex-shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                <a href="https://wa.me/919747405236" className="hover:text-white transition-colors">WhatsApp +91 97474 05236</a>
              </li>
              <li className="flex items-start gap-3 text-[13.5px] text-white/65">
                <Mail size={15} strokeWidth={1.5} className="flex-shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                <a href="mailto:whitedentalfayaz@gmail.com" className="hover:text-white transition-colors break-all">whitedentalfayaz@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-[13.5px] text-white/65">
                <Globe size={15} strokeWidth={1.5} className="flex-shrink-0 mt-0.5 opacity-50" aria-hidden="true" />
                <a href="https://www.whitedentaltvm.in" className="hover:text-white transition-colors">www.whitedentaltvm.in</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-5 text-white/35 text-[11px] gap-2 text-center sm:text-left border-t border-white/10">
          <span>
            © 2026 White Dental Clinic. All rights reserved.{' '}
            <Link to="/privacy" className="underline underline-offset-2 hover:text-white transition-colors">Privacy Policy</Link>
          </span>
          <span>Manacaud &amp; Kamaleshwaram, Thiruvananthapuram</span>
        </div>
      </div>

      {/* Sticky mobile bar — inert while down so it never steals focus */}
      <div className={`sticky-mobile${showBar ? ' show' : ''}`} role="navigation" aria-label="Quick contact" inert={!showBar}>
        <a
          href="tel:+919747405236"
          className="flex-1 flex items-center justify-center gap-2 h-[48px] rounded-full text-xs font-semibold border border-[#d6d3cc] text-[#1a1b1e] bg-white transition-colors"
          aria-label="Call White Dental Clinic"
        >
          <Phone size={14} strokeWidth={1.75} aria-hidden="true" /> Call
        </a>
        <a
          href="https://wa.me/919747405236?text=Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
          className="flex-1 flex items-center justify-center gap-2 h-[48px] rounded-full text-xs font-semibold bg-[#1a1b1e] text-white transition-colors"
          aria-label="WhatsApp White Dental Clinic to book an appointment"
        >
          WhatsApp / Book
        </a>
      </div>
    </footer>
  )
}
