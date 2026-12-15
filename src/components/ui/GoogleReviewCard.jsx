import { useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const formatMonth = (ym) => {
  const [year, month] = ym.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

// Google "G" logomark — used only as a small source indicator ("Google review").
function GoogleMark({ size = 13 }) {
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
 * Google-style review card in the site's own palette (not a copy of Google's UI).
 * Reviewer identity (avatar, name, meta) is pinned to the top of every card;
 * the Google source mark is pinned to the bottom, so all cards align.
 */
export default function GoogleReviewCard({ review }) {
  const { name, rating, text, approxDate, localGuide, reviewCount, translatedFrom } = review

  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)
  const textRef = useRef(null)

  // Detect truncation only while the text is clamped. Measurement happens in
  // ResizeObserver callbacks (async), so state is never set in the effect body,
  // and it re-measures when the carousel changes width across breakpoints.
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
    <article className="flex h-full flex-col bg-white rounded-[18px] border border-[#dfe9e6] p-5 sm:p-6">
      {/* Reviewer — pinned to the top of every card */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full bg-[#eaf4f1] text-[#236b68] grid place-items-center font-[Manrope] font-extrabold text-base flex-shrink-0"
          aria-hidden="true"
        >
          {initial}
        </div>
        <div className="min-w-0">
          <h3 className="text-[14px] font-bold m-0 truncate">{name}</h3>
          <p className="text-[11px] text-[#829091] m-0 mt-0.5">
            {localGuide ? `Local Guide · ${reviewCount} ${reviewWord}` : `${reviewCount} ${reviewWord}`}
          </p>
        </div>
      </div>

      {/* Stars + approximate date */}
      <div className="flex items-center justify-between gap-3 mt-3.5">
        <div className="flex gap-0.5" aria-label={`Rated ${rating} out of 5 stars`}>
          {[0, 1, 2, 3, 4].map(i => (
            <Star
              key={i}
              size={15}
              strokeWidth={1.5}
              fill={i < rating ? '#c39a52' : 'none'}
              className={i < rating ? 'text-[#c39a52]' : 'text-[#dfe9e6]'}
              aria-hidden="true"
            />
          ))}
        </div>
        <time className="text-[11px] text-[#829091] font-medium flex-shrink-0">{formatMonth(approxDate)}</time>
      </div>

      {/* Review text — clamped to 5 lines with a Read more toggle */}
      <p
        ref={textRef}
        className={`text-[13px] text-[#687a7b] leading-[1.75] mt-3 mb-0 ${expanded ? '' : 'line-clamp-5'}`}
      >
        {text}
      </p>
      {overflows && (
        <button
          type="button"
          onClick={() => setExpanded(v => !v)}
          aria-expanded={expanded}
          className="self-start bg-transparent border-0 p-0 mt-1.5 text-xs font-extrabold text-[#236b68] cursor-pointer hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}

      {/* Source — pinned to the bottom of every card */}
      <div className="mt-auto pt-4 flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-[11px] text-[#829091]">
          <GoogleMark />
          <span>Google review</span>
        </div>
        {translatedFrom && (
          <p className="text-[10px] text-[#98a4a4] m-0">Translated from {translatedFrom} by Google</p>
        )}
      </div>
    </article>
  )
}
