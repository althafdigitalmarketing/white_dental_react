import { Link } from 'react-router-dom'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

/**
 * Dark editorial page header used across inner pages.
 * Automatically sets the last word of the title in serif italic unless
 * `highlight` is provided.
 */
export default function PageHero({ title, subtitle, breadcrumb, highlight }) {
  const words = String(title).trim().split(/\s+/)
  const hl = highlight ?? (words.length > 1 ? words[words.length - 1] : undefined)

  return (
    <section className="relative overflow-hidden bg-[#161719] pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-48 lg:pb-24 text-white">
      {/* Subtle radial light + hairline grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 75% 0%, rgba(255,255,255,.08) 0%, transparent 60%)' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px)',
          backgroundSize: 'calc(100% / 6) 100%',
        }}
        aria-hidden="true"
      />
      <div className="relative container-x text-center">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="flex justify-center gap-2.5 text-[11px] tracking-[0.18em] uppercase text-white/45 mb-6">
            <Link to="/" className="text-white/65 hover:text-white transition-colors">Home</Link>
            <span className="text-white/25" aria-hidden="true">—</span>
            <span aria-current="page">{breadcrumb}</span>
          </nav>
        )}
        <AnimatedHeading
          tag="h1"
          text={title}
          highlight={hl}
          immediate
          delay={120}
          className="leading-[1.02] tracking-[-0.035em] font-medium text-[length:clamp(40px,7vw,88px)]"
        />
        {subtitle && (
          <p className="hero-in text-white/60 mt-5 mx-auto max-w-[560px] leading-[1.75] text-[14px] sm:text-[15px]" style={{ '--hd': '0.35s' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
