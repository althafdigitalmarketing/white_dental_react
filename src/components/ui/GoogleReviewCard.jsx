import { useEffect, useRef, useState } from 'react'
import { Star, ArrowRight } from 'lucide-react'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const formatMonth = (ym) => {
  const [year, month] = ym.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

// Google "G" logomark — used only as a small source indicator ("Google review").
function GoogleMark({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true" className="flex-shrink-0">
      <path fill="#4285F4" d="M17.64 9.2045c0-.6381-.0573-1.2518-.1636-1.8409H9v3.4773h4.8352a4.1338 4.1338 0 0 1-1.7927 2.7136v2.2546h2.9009c1.6963-1.5618 2.6606-3.858 2.6606-6.6046z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.4673-.8055 5.9564-2.182l-2.9009-2.2545c-.8055.539-1.8369.8572-3.0555.8572-2.3464 0-4.33-1.5818-5.0377-3.7104H.9573v2.3318A8.9964 8.9964 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.9627 10.7145a5.4018 5.4018 0 0 1-.2836-1.7145c0-.5941.1022-1.1691.2836-1.7145V4.9582H.9573A8.9964 8.9964 0 0 0 0 9c0 1.455.3477 2.8268.9573 4.0418l3.0054-2.3273z" />
      <path fill="#EA4335" d="M9 3.5795c1.3214 0 2.5073.455 3.4432 1.3459l2.5813-2.5814C13.4582.9255 11.4386 0 9 0A8.9964 8.9964 0 0 0 .9573 4.9582l3.0055 2.3273C4.67 5.1573 6.6536 3.5795 9 3.5795z" />
    </svg>
  )
}

/**
 * Modern dark card for patient reviews — dotted matrix background, glowing
 * accent dots, reviewer header, star rating, clamped review text and a
 * circular expand control (matches the editorial dark card style).
 */
export default function GoogleReviewCard({ review }) {
  const { name, rating, text, approxDate, localGuide, reviewCount, translatedFrom } = review

  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)
  const textRef = useRef(null)

  useEffect(() => {
    const el = textRef.current
    if (!el || expanded) return
    const ro = new ResizeObserver(() => {
      if (el.scrollHeight - el.clientHeight > 2) setOverflows(true)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [expanded])

  const initial = name.trim().charAt(0).toUpperCase()
  const reviewWord = reviewCount === 1 ? 'review' : 'reviews'

  return (
    <article className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[24px] border border-white/[0.07] bg-[#12211e] text-white p-6 sm:p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/[0.14] hover:shadow-[0_30px_70px_rgba(20,21,24,0.22)]">

      {/* Subtle sheen only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_0%,rgba(255,255,255,0.08)_0%,transparent_55%)]"
      />

      {/* Content */}
      <div className="relative flex flex-col h-full">
        {/* Reviewer header */}
        <div className="flex items-center gap-3.5">
          <div
            className="w-11 h-11 rounded-full bg-white/[0.08] border border-white/15 text-white grid place-items-center font-medium text-[15px] flex-shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
            aria-hidden="true"
          >
            {initial}
          </div>
          <div className="min-w-0">
            <h3 className="text-[17px] sm:text-[18px] font-medium tracking-[-0.015em] m-0 truncate text-white">
              {name}
            </h3>
            <p className="text-[11px] text-white/65 m-0 mt-0.5">
              {localGuide ? `Local Guide · ${reviewCount} ${reviewWord}` : `${reviewCount} ${reviewWord}`}
            </p>
          </div>
          <time className="ml-auto text-[11px] text-white/60 font-medium flex-shrink-0">{formatMonth(approxDate)}</time>
        </div>

        {/* Stars */}
        <div className="flex gap-0.5 mt-5" role="img" aria-label={`Rated ${rating} out of 5 stars`}>
          {[0, 1, 2, 3, 4].map(i => (
            <Star
              key={i}
              size={15}
              strokeWidth={1.5}
              fill={i < rating ? '#6fd6c2' : 'none'}
              className={i < rating ? 'text-[#6fd6c2]' : 'text-white/20'}
              aria-hidden="true"
            />
          ))}
        </div>

        {/* Review text */}
        <p
          ref={textRef}
          className={`text-[14px] sm:text-[14.5px] text-white/65 leading-[1.75] mt-4 mb-0 ${expanded ? '' : 'line-clamp-5'}`}
        >
          {text}
        </p>

        {/* Footer: source + circular arrow control */}
        <div className="mt-auto pt-6 flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] text-white/65">
              <span className="w-6 h-6 rounded-full bg-white/[0.08] border border-white/10 grid place-items-center flex-shrink-0">
                <GoogleMark size={11} />
              </span>
              <span>Google review</span>
            </div>
            {translatedFrom && (
              <p className="text-[10px] text-white/65 m-0">Translated from {translatedFrom} by Google</p>
            )}
          </div>

          {overflows ? (
            <button
              type="button"
              onClick={() => setExpanded(v => !v)}
              aria-expanded={expanded}
              aria-label={expanded ? 'Show less of this review' : 'Read full review'}
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.07] text-white grid place-items-center flex-shrink-0 cursor-pointer transition-all duration-300 hover:bg-white hover:text-[#141311] hover:border-white active:scale-95"
            >
              <ArrowRight
                size={17}
                strokeWidth={1.75}
                aria-hidden="true"
                className={`transition-transform duration-300 ${expanded ? 'rotate-[-45deg]' : ''}`}
              />
            </button>
          ) : (
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] text-white/65 grid place-items-center flex-shrink-0"
            >
              <ArrowRight size={17} strokeWidth={1.75} />
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
