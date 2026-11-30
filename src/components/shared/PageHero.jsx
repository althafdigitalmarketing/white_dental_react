import { Link } from 'react-router-dom'

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#153f43] to-[#236b68] py-24 pb-16 text-center text-white">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(255,255,255,.06) 0%, transparent 70%)',
        }}
      />
      <div className="relative w-[min(1160px,92%)] mx-auto">
        {breadcrumb && (
          <div className="flex justify-center gap-2 text-xs text-white/55 mb-4 tracking-[0.05em]">
            <Link to="/" className="text-white/65 hover:text-white transition-colors">Home</Link>
            <span className="text-white/35">/</span>
            <span>{breadcrumb}</span>
          </div>
        )}
        <h1 className="text-[clamp(36px,5vw,62px)] font-extrabold leading-[1.08] mb-3.5">{title}</h1>
        {subtitle && <p className="text-white/75 text-[15px] m-0">{subtitle}</p>}
      </div>
    </section>
  )
}
