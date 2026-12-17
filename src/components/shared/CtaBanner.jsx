import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import smilingPatient from '@/assets/Bright, Healthy White Smile.png'

/**
 * Full-bleed cinematic closing CTA — mirrors the hero treatment with a slow
 * zoom, dark scrim and masked serif-accented heading.
 */
export default function CtaBanner({
  title,
  subtitle,
  btnLabel = 'Book an Appointment',
  btnTo = '/contact',
  headingClassName,
  highlight,
}) {
  const ref = useRef(null)

  const words = String(title).trim().split(/\s+/)
  const hl = highlight ?? (words.length > 1 ? words[words.length - 1].replace(/[?.!]+$/, '') : undefined)

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#161719] text-white">
      <img
        src={smilingPatient}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        style={{ filter: 'grayscale(0.15)' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,17,19,.82),rgba(16,17,19,.64))]" aria-hidden="true" />

      <div className="relative container-x py-24 sm:py-32 lg:py-40 text-center">
        <span className="hero-in eyebrow justify-center text-white/55 mb-7" style={{ '--hd': '0s' }}>
          Begin Your Journey
        </span>
        <AnimatedHeading
          tag="h2"
          text={title}
          highlight={hl}
          className={`mx-auto max-w-[860px] leading-[1.04] tracking-[-0.035em] font-medium text-white ${headingClassName ?? 'text-[length:clamp(34px,5.4vw,72px)]'}`.trim()}
        />
        {subtitle && (
          <p className="text-white/65 mt-6 mx-auto max-w-[520px] leading-[1.75] text-[14px] sm:text-[15px]">
            {subtitle}
          </p>
        )}
        <div className="mt-9 flex justify-center">
          <Link
            to={btnTo}
            className="group inline-flex items-center gap-3 rounded-full bg-white text-[#1a1b1e] pl-7 pr-2.5 py-2.5 text-[13px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97]"
          >
            {btnLabel}
            <span className="w-9 h-9 rounded-full bg-[#1a1b1e] text-white grid place-items-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
