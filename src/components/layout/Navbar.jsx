import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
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

// Natural height of the fixed header at rest (pill 58px + py-2.5 × 2), measured
// in the browser. Used to hold space on non-Home pages so nothing hides behind
// the pill — Home's full-bleed hero intentionally slides under it.
const HEADER_H = 78

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(() => window.scrollY > 20)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location  = useLocation()
  const isHome    = location.pathname === '/'
  const menuRef   = useRef(null)

  // Scroll state — state is set only inside the scroll event callback; the
  // initial value comes from the lazy useState initializer, not the effect body.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  return (
    <>
    <header
      className={`
          fixed top-0 left-0 right-0 z-50 w-full px-0 transition-all duration-300
          ${scrolled && !isHome ? 'py-1.5' : 'py-2.5'}
      `}
    >
      <div ref={menuRef} className="w-[min(1160px,92%)] mx-auto relative">
        {/* Main bar */}
        <div
          className={`
            flex items-center justify-between bg-[rgba(26,122,110,0.55)] rounded-full px-2.5 py-1.5 gap-3 border border-white/20 transition-all duration-300
            ${scrolled
              ? 'backdrop-blur-[26px] shadow-[0_10px_36px_rgba(0,0,0,.25)]'
              : 'backdrop-blur-[18px] shadow-[0_8px_32px_rgba(0,0,0,.18)]'}
          `}
        >

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 flex-shrink-0 no-underline min-h-[44px]"
            aria-label="White Dental Clinic — home"
          >
            <img
              src={logo}
              alt=""
              width="32"
              height="32"
              className="w-8 h-8 rounded-full object-contain bg-white/92 p-0.5 flex-shrink-0"
            />
            <div className="flex items-center gap-1 leading-none">
              <span className="text-white text-xs font-extrabold whitespace-nowrap">White Dental</span>
              <span className="text-white text-xs font-bold whitespace-nowrap">Clinic</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-0.5 text-xs text-white/80 font-medium flex-1 justify-center"
            aria-label="Main navigation"
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`px-2.5 py-2 rounded-full transition-all duration-200 whitespace-nowrap hover:bg-white/12 hover:text-white min-h-[36px] flex items-center ${
                  location.pathname === to ? 'text-white font-bold bg-white/10' : ''
                }`}
                aria-current={location.pathname === to ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="primary"
              size="nav"
              asChild
              className="hidden md:inline-flex text-xs gap-2"
            >
              <Link to="/contact">
                Book Appointment <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>

            <button
              className="md:hidden flex items-center justify-center bg-transparent border-0 text-white min-w-[44px] min-h-[44px] rounded-full hover:bg-white/10 transition-colors"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(v => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            role="navigation"
            aria-label="Mobile navigation"
            className="absolute top-[calc(100%+10px)] left-0 right-0 bg-[rgba(20,42,46,0.97)] backdrop-blur-[20px] rounded-[20px] p-4 flex flex-col gap-1 shadow-[0_12px_40px_rgba(0,0,0,.3)] border border-white/10 md:hidden z-50"
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3.5 rounded-xl text-sm text-white/85 hover:bg-white/10 hover:text-white transition-colors min-h-[48px] flex items-center ${
                  location.pathname === to ? 'bg-white/10 text-white font-bold' : ''
                }`}
                aria-current={location.pathname === to ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
            <div className="pt-1">
              <Button
                variant="primary"
                size="sm"
                asChild
                className="w-full justify-center min-h-[48px] text-sm"
              >
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  Book Appointment <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
    {/* Keeps non-Home pages' first section clear of the fixed pill. */}
    {!isHome && <div aria-hidden="true" style={{ height: HEADER_H }} />}
    </>
  )
}
