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
    <section className="relative overflow-hidden bg-[#0B2B24] pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14 text-white">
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
          <nav aria-label="Breadcrumb" className="flex justify-center gap-2.5 text-[11px] tracking-[0.18em] uppercase text-white/65 mb-4">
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
          className="leading-[1.02] tracking-[-0.035em] font-medium text-[length:clamp(36px,5.2vw,68px)]"
        />
        {subtitle && (
          <p className="hero-in text-white/60 mt-4 mx-auto max-w-[560px] leading-[1.7] text-[13.5px] sm:text-[14.5px]" style={{ '--hd': '0.35s' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
