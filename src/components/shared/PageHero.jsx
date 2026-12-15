import { Link } from 'react-router-dom'

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#153f43] to-[#236b68] py-14 sm:py-20 lg:py-24 pb-12 sm:pb-14 lg:pb-16 text-center text-white">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(255,255,255,.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative w-[min(1160px,92%)] mx-auto">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="flex justify-center gap-2 text-xs text-white/55 mb-4 tracking-[0.05em]">
            <Link to="/" className="text-white/65 hover:text-white transition-colors">Home</Link>
            <span className="text-white/35" aria-hidden="true">/</span>
            <span aria-current="page">{breadcrumb}</span>
          </nav>
        )}
        <h1 className="font-extrabold leading-[1.08] mb-3" style={{ fontSize: 'clamp(28px, 5vw, 62px)' }}>{title}</h1>
        {subtitle && (
          <p className="text-white/75 m-0 max-w-[600px] mx-auto leading-[1.7]" style={{ fontSize: 'clamp(13px, 1.2vw, 16px)' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
