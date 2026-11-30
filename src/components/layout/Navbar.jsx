import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import logo from '@/assets/logo.svg'

const navLinks = [
  { label: 'About', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`
        z-50 w-full px-0 transition-all duration-300
        ${isHome ? 'absolute top-0 left-0 right-0' : 'sticky top-0'}
        ${scrolled && !isHome ? 'py-1.5' : 'py-2.5'}
      `}
    >
      <div className="w-[min(1160px,92%)] mx-auto relative">
        <div className="flex items-center justify-between bg-[rgba(26,122,110,0.55)] backdrop-blur-[18px] rounded-full px-2.5 py-1.5 gap-4 shadow-[0_8px_32px_rgba(0,0,0,.18)] border border-white/20">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0 no-underline">
            <img
              src={logo}
              alt="White Dental Clinic"
              className="w-8 h-8 rounded-full object-contain bg-white/92 p-0.5 flex-shrink-0"
            />
            <div className="flex items-center gap-1 leading-none">
              <span className="text-white text-xs font-extrabold whitespace-nowrap">White Dental</span>
              <span className="text-white text-xs font-bold whitespace-nowrap">Clinic</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-0.5 text-xs text-white/80 font-medium flex-1 justify-center">
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`px-3.5 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap hover:bg-white/12 hover:text-white ${
                  location.pathname === to ? 'text-white font-bold bg-white/10' : ''
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="teal"
              size="nav"
              asChild
              className="hidden md:inline-flex text-xs"
            >
              <Link to="/contact">Book Appointment ↗</Link>
            </Button>
            <button
              className="md:hidden bg-transparent border-0 text-white p-1 leading-none"
              aria-label="Toggle navigation"
              onClick={() => setMobileOpen(v => !v)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="absolute top-[calc(100%+10px)] left-0 right-0 bg-[rgba(50,50,58,0.95)] backdrop-blur-[18px] rounded-[20px] p-3.5 flex flex-col gap-0.5 shadow-[0_12px_36px_rgba(0,0,0,.25)] border border-white/10 md:hidden z-50">
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2.5 rounded-xl text-sm text-white/85 hover:bg-white/10 hover:text-white transition-colors ${
                  location.pathname === to ? 'bg-white/10 text-white font-bold' : ''
                }`}
              >
                {label}
              </Link>
            ))}
            <Button variant="teal" size="sm" asChild className="mt-1 w-full justify-center">
              <Link to="/contact">Book Appointment ↗</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
