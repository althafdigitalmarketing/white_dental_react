import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, Phone, MessageCircle, Mail, Globe } from 'lucide-react'
import logo from '@/assets/logo.svg'

const footerLinks = [
  { label: 'Home',           to: '/' },
  { label: 'About Us',       to: '/about' },
  { label: 'Treatments',     to: '/treatments' },
  { label: 'Why Choose Us',  to: '/why-us' },
  { label: 'Our Doctors',    to: '/team' },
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
  // left the screen, so it can never float over them (the original bug).
  const stripRef = useRef(null)

  // State is only ever set inside the scroll listener / observer callbacks;
  // first values come from these lazy initializers (Navbar's pattern).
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

  // Re-locate the trust strip on route change — it only exists on Home.
  // Refs, not state, so no render is triggered here.
  useEffect(() => {
    stripRef.current = document.querySelector('section[aria-label="Clinic highlights"]')
  }, [pathname])

  // Once the footer's own contact column is on screen the bar is redundant —
  // the same Call/WhatsApp links are right there.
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
    <footer className={`bg-[#0e1f24] text-white pt-12 sm:pt-16 pb-0${showBar ? ' bar-clear' : ''}`}>
      <div className="w-[min(1160px,92%)] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-8 sm:gap-10 lg:gap-12 pb-10 sm:pb-12 border-b border-white/[0.08]">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 no-underline" aria-label="White Dental Clinic — home">
              <img
                src={logo}
                alt=""
                width="32"
                height="32"
                className="w-8 h-8 rounded-full object-contain bg-white/92 p-0.5"
              />
              <div className="flex items-center gap-1">
                <span className="text-white text-xs font-extrabold">White Dental</span>
                <span className="text-white text-xs font-bold">Clinic</span>
              </div>
            </Link>
            <p className="text-[#8aadb0] text-sm leading-[1.75] max-w-[280px] mt-4 mb-5">
              Modern dentistry, thoughtful care and attention that puts your smile first. At White Dental Clinic, we're here to support your oral health with care you can feel confident about.
            </p>
            <span className="text-xs font-bold tracking-[0.15em] uppercase text-[#236b68]">
              MANACAUD &amp; KAMALESHWARAM · THIRUVANANTHAPURAM
            </span>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white mb-4 sm:mb-5">Explore</h4>
            <ul className="list-none m-0 p-0 grid gap-2.5 sm:gap-3">
              {footerLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-[#8aadb0] text-sm hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white mb-4 sm:mb-5">Treatments</h4>
            <ul className="list-none m-0 p-0 grid gap-2.5 sm:gap-3">
              {treatmentLinks.map(t => (
                <li key={t}>
                  <Link to="/treatments" className="text-[#8aadb0] text-sm hover:text-white transition-colors">{t}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div ref={contactRef}>
            <h4 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white mb-4 sm:mb-5">Get in Touch</h4>
            <ul className="list-none m-0 p-0 grid gap-3">
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <MapPin size={16} className="flex-shrink-0 mt-0.5 opacity-70" aria-hidden="true" />
                <span>Manacaud | Kamaleshwaram, Thiruvananthapuram, Kerala</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <Phone size={16} className="flex-shrink-0 mt-0.5 opacity-70" aria-hidden="true" />
                <a href="tel:+919747405236" className="hover:text-white transition-colors">+91 97474 05236</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <MessageCircle size={16} className="flex-shrink-0 mt-0.5 opacity-70" aria-hidden="true" />
                <a href="https://wa.me/919747405236" className="hover:text-white transition-colors">WhatsApp +91 97474 05236</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <Mail size={16} className="flex-shrink-0 mt-0.5 opacity-70" aria-hidden="true" />
                <a href="mailto:whitedentalfayaz@gmail.com" className="hover:text-white transition-colors break-all">whitedentalfayaz@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <Globe size={16} className="flex-shrink-0 mt-0.5 opacity-70" aria-hidden="true" />
                <a href="https://www.whitedentaltvm.in" className="hover:text-white transition-colors">www.whitedentaltvm.in</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-4 text-[#506568] text-[11px] gap-2 text-center sm:text-left">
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
          className="flex-1 flex items-center justify-center gap-2 h-[48px] rounded-full text-xs font-bold border border-[#c9d9d5] text-[#153f43] bg-white hover:bg-[#e8f5f2] transition-colors"
          aria-label="Call White Dental Clinic"
        >
          <Phone size={14} strokeWidth={1.75} aria-hidden="true" /> Call
        </a>
        <a
          href="https://wa.me/919747405236?text=Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
          className="flex-1 flex items-center justify-center gap-2 h-[48px] rounded-full text-xs font-bold bg-[#153f43] text-white hover:bg-[#236b68] transition-colors"
          aria-label="WhatsApp White Dental Clinic to book an appointment"
        >
          WhatsApp / Book
        </a>
      </div>
    </footer>
  )
}
