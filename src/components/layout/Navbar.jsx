
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = [
  { label: 'About', to: '/about' },
  { label: 'Our Doctors', to: '/#team' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const menuRef = useRef(null)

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
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Escape closes mobile menu
  useEffect(() => {
    if (!mobileOpen) return

    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }

    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-0 pt-3 sm:pt-5">
      <div ref={menuRef} className="container-x relative">

        {/* Main Navbar */}
        <div
          className="
            flex items-center justify-between
            rounded-full pl-3 pr-2 py-2 gap-3
            border border-[#037463]/15
            bg-[rgba(225,248,241,0.88)]
            backdrop-blur-2xl backdrop-saturate-150
            shadow-[0_8px_32px_rgba(0,0,0,0.12)]
          "
        >

          {/* Logo - Original logo unchanged */}
          <Link
            to="/"
            className="flex items-center flex-shrink-0 no-underline min-h-[44px] pl-1"
          >
            <span className="flex items-baseline gap-[0.25em] leading-none whitespace-nowrap text-[21px] sm:text-[28px]">
              <img
                src="/white-logo-light.png"
                alt="White Dental Clinic"
                style={{
                  height: '1.25em',
                  width: 'auto',
                  margin: 0
                }}
              />

              <span
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontStyle: 'normal',
                  fontWeight: 500,
                  fontSize: '0.9em',
                  color: '#123B34'
                }}
              >
                Dental Clinic
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="
              hidden lg:flex items-center gap-0.5
              text-[12.5px] text-[#123B34]/90
              font-medium flex-1 justify-center
            "
            aria-label="Main navigation"
          >
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`relative px-3 py-2 rounded-full
                  transition-colors duration-300
                  whitespace-nowrap min-h-[36px]
                  flex items-center
                  hover:bg-[#037463]/10 hover:text-[#037463]
                  focus-visible:outline focus-visible:outline-2
                  focus-visible:outline-[#037463]
                  ${
                    location.pathname === to
                      ? 'text-[#037463]'
                      : ''
                  }`}
                aria-current={
                  location.pathname === to ? 'page' : undefined
                }
              >
                {label}

                {location.pathname === to && (
                  <span
                    className="absolute left-3 right-3 -bottom-[1px] h-[1px] bg-current"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-1.5 flex-shrink-0">

            {/* Appointment Button */}
            <Link
              to="/contact"
              className="
                hidden md:inline-flex items-center gap-2
                rounded-full bg-[#037463] text-white
                border border-[#037463]/15
                pl-4 pr-1.5 py-1.5
                text-[12px] font-semibold
                transition-all duration-300
                hover:bg-[#048a75] hover:scale-[0.97]
                focus-visible:outline focus-visible:outline-2
                focus-visible:outline-[#037463]
              "
            >
              Book an Appointment

              <span className="w-7 h-7 rounded-full bg-white text-[#037463] grid place-items-center">
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
            </Link>

            {/* Mobile Toggle */}
            <button
              className="
                lg:hidden flex items-center justify-center
                bg-transparent border-0 text-[#123B34]
                min-w-[44px] min-h-[44px] rounded-full
                hover:bg-[#037463]/10 transition-colors
              "
              aria-label={
                mobileOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(v => !v)}
            >
              {mobileOpen
                ? <X size={22} strokeWidth={1.5} />
                : <Menu size={22} strokeWidth={1.5} />
              }
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-nav"
            role="navigation"
            aria-label="Mobile navigation"
            className="
              absolute top-[calc(100%+10px)]
              left-0 right-0
              bg-[rgba(225,248,241,0.97)]
              backdrop-blur-2xl backdrop-saturate-150
              rounded-[24px] p-5
              flex flex-col gap-1
              shadow-[0_24px_60px_rgba(0,0,0,0.18)]
              border border-[#037463]/15
              lg:hidden z-50
            "
          >

            {navLinks.map(({ label, to }, i) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`
                  px-4 py-3.5 rounded-xl
                  text-[17px] tracking-[-0.01em]
                  text-[#123B34]/85
                  hover:bg-[#037463]/10
                  hover:text-[#037463]
                  transition-colors
                  min-h-[48px]
                  flex items-center justify-between
                  ${
                    location.pathname === to
                      ? 'bg-[#037463]/10 text-[#037463]'
                      : ''
                  }
                `}
                aria-current={
                  location.pathname === to ? 'page' : undefined
                }
              >
                <span>{label}</span>

                <span className="text-[11px] tracking-[0.18em] text-[#123B34]/55 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}

            {/* Mobile Appointment Button */}
            <div className="pt-3 mt-2 border-t border-[#037463]/15">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="
                  w-full flex items-center justify-center gap-2
                  rounded-full bg-[#037463] text-white
                  transition-colors hover:bg-[#048a75]
                  px-5 py-3.5 text-sm font-semibold min-h-[48px]
                "
              >
                Book an Appointment

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
            </div>

          </div>
        )}

      </div>
    </header>
  )
}
