import { Link } from 'react-router-dom'
import { MapPin, Phone, MessageCircle, Mail, Globe, Clock } from 'lucide-react'
import logo from '@/assets/logo.svg'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Why Choose Us', to: '/why-us' },
  { label: 'Our Doctors', to: '/team' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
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
  return (
    <footer className="bg-[#0e1f24] text-white pt-16 pb-0">
      <div className="w-[min(1160px,92%)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-12 pb-12 border-b border-white/[0.08]">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 no-underline">
              <img src={logo} alt="White Dental Clinic" className="w-8 h-8 rounded-full object-contain bg-white/92 p-0.5" />
              <div className="flex items-center gap-1">
                <span className="text-white text-xs font-extrabold">White Dental</span>
                <span className="text-white text-xs font-bold">Clinic</span>
              </div>
            </Link>
            <p className="text-[#8aadb0] text-sm leading-[1.75] max-w-[260px] mt-4 mb-5">
              Modern dentistry, thoughtful care and attention that puts your smile first. At White Dental Clinic, we're here to support your oral health with care you can feel confident about.
            </p>
            <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#236b68]">
              MANACAUD &amp; KAMALESHWARAM · THIRUVANANTHAPURAM
            </span>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white mb-5">Explore</h4>
            <ul className="list-none m-0 p-0 grid gap-3">
              {footerLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-[#8aadb0] text-sm hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white mb-5">Treatments</h4>
            <ul className="list-none m-0 p-0 grid gap-3">
              {treatmentLinks.map(t => (
                <li key={t}>
                  <Link to="/treatments" className="text-[#8aadb0] text-sm hover:text-white transition-colors">{t}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white mb-5">Get in Touch</h4>
            <ul className="list-none m-0 p-0 grid gap-3.5">
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 opacity-70" />
                <span>Manacaud | Kamaleshwaram, Thiruvananthapuram, Kerala</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <Phone size={18} className="flex-shrink-0 mt-0.5 opacity-70" />
                <a href="tel:+919747405236" className="hover:text-white transition-colors">+91 97474 05236</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <MessageCircle size={18} className="flex-shrink-0 mt-0.5 opacity-70" />
                <a href="https://wa.me/919747405236" className="hover:text-white transition-colors">WhatsApp +91 97474 05236</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <Mail size={18} className="flex-shrink-0 mt-0.5 opacity-70" />
                <a href="mailto:whitedentalfayaz@gmail.com" className="hover:text-white transition-colors">whitedentalfayaz@gmail.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#8aadb0]">
                <Globe size={18} className="flex-shrink-0 mt-0.5 opacity-70" />
                <a href="https://www.whitedentaltvm.in" className="hover:text-white transition-colors">www.whitedentaltvm.in</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-4.5 text-[#506568] text-[11px] gap-2">
          <span>© 2026 White Dental Clinic. All rights reserved.</span>
          <span>Manacaud &amp; Kamaleshwaram, Thiruvananthapuram</span>
        </div>
      </div>

      {/* Sticky mobile bar */}
      <div className="sticky-mobile">
        <a
          href="tel:+919747405236"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-xs font-bold border border-[#c9d9d5] text-[#153f43] bg-white/90 hover:bg-white transition-colors"
        >
          ☎ Call
        </a>
        <a
          href="https://wa.me/919747405236?text=Hello%20White%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20an%20appointment."
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full text-xs font-bold bg-[#153f43] text-white hover:bg-[#236b68] transition-colors"
        >
          WhatsApp / Book
        </a>
      </div>
    </footer>
  )
}
