import { Fragment, useEffect, useRef, useState } from 'react'

// Normalises a word for highlight matching (ignores case + punctuation)
const STRIP = s => s.toLowerCase().replace(/[^a-z0-9]/g, '')

/**
 * AnimatedHeading — reveals a heading word by word once it is 30% visible.
 *
 * Props
 *   text      full heading text (kept intact for screen readers via aria-label)
 *   tag       semantic tag: 'h1' | 'h2' | 'h3' (default 'h2')
 *   className extra classes — font size / colour / spacing stay untouched
 *   highlight optional word or phrase that gets the gold underline
 *   gradient  optional very subtle white → #cfe5df vertical gradient (dark sections)
 */
export default function AnimatedHeading({
  text,
  tag: Tag = 'h2',
  className = '',
  highlight,
  gradient = false,
}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  const words = String(text).split(' ')
  const hlTokens = highlight ? highlight.split(' ').map(STRIP).filter(Boolean) : []

  // First word index of the highlight phrase (word-level match, punctuation-insensitive)
  let hlStart = -1
  if (hlTokens.length) {
    for (let i = 0; i + hlTokens.length <= words.length; i++) {
      const seg = words.slice(i, i + hlTokens.length).map(STRIP).join('\u0000')
      if (seg === hlTokens.join('\u0000')) { hlStart = i; break }
    }
  }
  const isHighlighted = i =>
    hlStart !== -1 && i >= hlStart && i < hlStart + hlTokens.length

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Reduced motion — show immediately, no word motion. State set from a timer only.
    if (reduce) {
      const t = setTimeout(() => setShown(true), 0)
      return () => clearTimeout(t)
    }

    // Fallback: if the observer never fires, reveal everything after 1.5s so
    // no word can stay hidden.
    const fallback = setTimeout(() => setShown(true), 1500)

    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      }),
      { threshold: 0.3 }
    )
    io.observe(el)

    return () => {
      clearTimeout(fallback)
      io.disconnect()
    }
  }, [])

  // When the words have finished appearing, the underline starts drawing.
  const underlineDelay = (words.length - 1) * 60 + 500

  return (
    <Tag
      ref={ref}
      className={`ah${shown ? ' is-shown' : ''}${gradient ? ' ah--gradient' : ''} ${className}`}
      aria-label={String(text)}
      style={{ '--ah-total': `${underlineDelay}ms` }}
    >
      {words.map((w, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span className="ah-word" style={{ '--i': i }} aria-hidden="true">
            {w}
            {isHighlighted(i) ? <span className="ah-underline" aria-hidden="true" /> : null}
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
