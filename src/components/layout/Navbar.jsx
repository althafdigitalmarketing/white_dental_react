import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import logo from '@/assets/logo.svg'

const navLinks = [
  { label: 'About', to: '/about' },
  { label: 'Our Doctors', to: '/team' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 20)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on route change
  useEffect(() => {
    const t = setTimeout(() => setMobileOpen(false), 0)
    return () => clearTimeout(t)
  }, [location.pathname])

  // Close on outside click
  useEffect(() => {
    if (!mobileOpen) return
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('touchstart', handler, { passive: true })
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [mobileOpen])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  // Escape closes mobile menu
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-0 pt-3 sm:pt-5">
      <div ref={menuRef} className="container-x relative">
        <div
          className={`
            flex items-center justify-between rounded-full pl-3 pr-2 py-2 gap-3 transition-all duration-500 border
            ${scrolled
              ? 'bg-[rgba(22,23,25,0.82)] backdrop-blur-[22px] border-white/10 shadow-[0_16px_44px_rgba(0,0,0,0.28)]'
              : 'bg-white/[0.04] backdrop-blur-[10px] border-white/10'}
          `}
        >
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 flex-shrink-0 no-underline min-h-[44px]"
            aria-label="White Dental Clinic — home"
          >
            <img
              src={logo}
              alt=""
              width="34"
              height="34"
              className="w-[34px] h-[34px] rounded-full object-contain bg-white p-1.5 flex-shrink-0"
            />
            <span className="flex items-baseline gap-1.5 leading-none text-white">
              <span className="text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap">White Dental</span>
              <span className="font-serif italic text-[15px] font-normal text-white/75 whitespace-nowrap">Clinic</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-0.5 text-[12.5px] text-white/65 font-medium flex-1 justify-center"
            aria-label="Main navigation"
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`relative px-3 py-2 rounded-full transition-colors duration-300 whitespace-nowrap hover:text-white min-h-[36px] flex items-center ${
                  location.pathname === to ? 'text-white' : ''
                }`}
                aria-current={location.pathname === to ? 'page' : undefined}
              >
                {label}
                {location.pathname === to && (
                  <span className="absolute left-3 right-3 -bottom-[1px] h-[1px] bg-white/70" aria-hidden="true" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-white text-[#1a1b1e] pl-4 pr-1.5 py-1.5 text-[12px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97]"
            >
              Book an Appointment
              <span className="w-7 h-7 rounded-full bg-[#1a1b1e] text-white grid place-items-center">
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </Link>

            <button
              className="lg:hidden flex items-center justify-center bg-transparent border-0 text-white min-w-[44px] min-h-[44px] rounded-full hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(v => !v)}
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            role="navigation"
            aria-label="Mobile navigation"
            className="absolute top-[calc(100%+10px)] left-0 right-0 bg-[rgba(20,21,23,0.97)] backdrop-blur-[24px] rounded-[24px] p-5 flex flex-col gap-1 shadow-[0_24px_60px_rgba(0,0,0,.4)] border border-white/10 lg:hidden z-50"
          >
            {navLinks.map(({ label, to }, i) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3.5 rounded-xl text-[17px] tracking-[-0.01em] text-white/80 hover:bg-white/[0.06] hover:text-white transition-colors min-h-[48px] flex items-center justify-between ${
                  location.pathname === to ? 'bg-white/[0.06] text-white' : ''
                }`}
                aria-current={location.pathname === to ? 'page' : undefined}
              >
                <span>{label}</span>
                <span className="text-[11px] tracking-[0.18em] text-white/30 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-white text-[#1a1b1e] px-5 py-3.5 text-sm font-semibold min-h-[48px]"
              >
                Book an Appointment <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
