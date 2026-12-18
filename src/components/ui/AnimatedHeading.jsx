import { Fragment, useEffect, useRef, useState } from 'react'

// Normalises a word for highlight matching (ignores case + punctuation)
const STRIP = s => s.toLowerCase().replace(/[^a-z0-9]/g, '')

/**
 * AnimatedHeading — masked word-by-word reveal once the heading enters view.
 * Highlighted words are set in the editorial serif italic face.
 *
 * Props
 *   text      full heading text (supports "\n" for deliberate line breaks)
 *   tag       semantic tag: 'h1' | 'h2' | 'h3' (default 'h2')
 *   className extra classes — font size / colour / spacing stay untouched
 *   highlight optional word or phrase rendered in serif italic
 *   immediate reveal right after mount (hero headings), no observer needed
 *   delay     reveal start delay in milliseconds (mainly with immediate)
 */
export default function AnimatedHeading({
  text,
  tag: Tag = 'h2',
  className = '',
  highlight,
  immediate = false,
  delay = 0,
}) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  const lines = String(text)
    .split('\n')
    .map(line => line.trim().split(/\s+/).filter(Boolean))
    .filter(line => line.length > 0)

  const words = lines.flat()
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

    if (reduce) {
      const t = setTimeout(() => setShown(true), 0)
      return () => clearTimeout(t)
    }

    if (immediate) {
      const t = setTimeout(() => setShown(true), 60)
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
      { threshold: 0.25 }
    )
    io.observe(el)

    return () => {
      clearTimeout(fallback)
      io.disconnect()
    }
  }, [immediate])

  let wordIndex = 0

  return (
    <Tag
      ref={ref}
      className={`ah${shown ? ' is-shown' : ''} ${className}`}
      aria-label={String(text).replace(/\s+/g, ' ').trim()}
      style={{ '--ah-delay': `${delay}ms` }}
    >
      {lines.map((line, lineIdx) => (
        <Fragment key={lineIdx}>
          {lineIdx > 0 ? <br /> : null}
          {line.map((w, i) => {
            const currentIndex = wordIndex++
            return (
              <Fragment key={i}>
                {i > 0 ? ' ' : null}
                <span className="ah-mask" aria-hidden="true">
                  <span className="ah-word" style={{ '--i': currentIndex }}>
                    {isHighlighted(currentIndex) ? <span className="ah-em">{w}</span> : w}
                  </span>
                </span>
              </Fragment>
            )
          })}
        </Fragment>
      ))}
    </Tag>
  )
}
