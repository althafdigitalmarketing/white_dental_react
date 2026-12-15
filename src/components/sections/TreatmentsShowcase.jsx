import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import { treatments } from '@/data/treatments'

const N = treatments.length
const ROW_H = 76                                 // fixed row height — the translate math depends on it
const EDGE_ROWS = 2                              // rows kept faintly visible above/below the active row
const LIST_H = 3 * ROW_H + 32                    // ~3 row pitches + a little extra — active row dead-centre
const COPIES = 5                                 // 5 × 6 = 30 static rows; the active rides the middle copy
const MIDDLE = ((COPIES - 1) / 2) * N            // 12 — first row of the middle copy
const OPACITY = [1, 0.35, 0.08, 0]               // by circular distance from the active item
const MASK =
  'linear-gradient(to bottom, transparent 0, black 12%, black 88%, transparent 100%)'

const AUTOPLAY_MS = 4000
const SLIDE_MS = 400

const easeOutCubic = t => 1 - (1 - t) ** 3
const mod = n => ((n % N) + N) % N

/* ── Crossfading image stack ─────────────────────────────── */
function CrossfadeImage({ activeIdx, className }) {
  return (
    <div className={`relative overflow-hidden bg-[#0e3438] ${className}`}>
      {treatments.map((t, i) => (
        <img
          key={t.id}
          src={t.image}
          alt={i === activeIdx ? `${t.title} — White Dental Clinic` : ''}
          aria-hidden={i === activeIdx ? undefined : true}
          loading="eager"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] motion-reduce:transition-opacity duration-[400ms] ease-out ${
            i === activeIdx ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'
          }`}
        />
      ))}
    </div>
  )
}

/* ── Caption + Learn more under the image ──────────────────── */
function ShowcaseCaption({ active, className }) {
  return (
    <div className={className}>
      <p className="text-[#b7ccca] text-[14px] leading-[1.8] m-0">{active.shortDesc}</p>
      <Link
        to="/treatments"
        className="mt-3 inline-flex items-center gap-2 text-[13px] font-extrabold text-[#a5cbc3] hover:text-white transition-colors min-h-[36px]"
      >
        Learn more <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  )
}

/* ── The showcase ─────────────────────────────────────────── */
export default function TreatmentsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [centerPos, setCenterPos] = useState(0) // logical row position of the centered item (may be ±N)
  const [inView, setInView] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [timerKey, setTimerKey] = useState(0) // bumped on click to restart the autoplay countdown

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const sectionRef = useRef(null)
  const listRef = useRef(null)        // the translating column
  const stripRef = useRef(null)       // mobile pills strip
  const rowBtnRefs = useRef([])       // 30 static row buttons
  const pillRefs = useRef([])         // 6 pill buttons
  const posRef = useRef(0)            // animated position (float, rows)
  const targetRef = useRef(0)         // settled integer target
  const rafRef = useRef(null)
  const stripTimerRef = useRef(null)

  const navigate = useNavigate()
  const active = treatments[activeIdx]

  /* ── slide animation (rAF-driven so rebasing stays glitch-free) ── */
  const applyTransform = useCallback(() => {
    const el = listRef.current
    if (!el) return
    const row = posRef.current + MIDDLE
    el.style.transform = `translateY(${LIST_H / 2 - (row + 0.5) * ROW_H}px)`
  }, [])
  const animateTo = useCallback(
    to => {
      cancelAnimationFrame(rafRef.current)
      if (reducedMotion) {
        // Reduced motion: opacity-only transitions — the list snaps, no slide.
        posRef.current = to
        applyTransform()
        return
      }
      const from = posRef.current
      const t0 = performance.now()
      const frame = now => {
        const t = Math.min(1, (now - t0) / SLIDE_MS)
        posRef.current = from + (to - from) * easeOutCubic(t)
        applyTransform()
        rafRef.current = t < 1 ? requestAnimationFrame(frame) : null
      }
      rafRef.current = requestAnimationFrame(frame)
    },
    [reducedMotion, applyTransform],
  )

  const moveTo = useCallback(
    q => {
      // Rebase into [-2, 3]. Shifting by ±N rows is visually identical — the
      // rendered list repeats every N rows — so posRef travels with the
      // rebase and the slide stays continuous no matter how far the user wheels.
      while (q > 3) { q -= N; posRef.current -= N }
      while (q < -2) { q += N; posRef.current += N }
      targetRef.current = q
      setCenterPos(q)
      setActiveIdx(mod(q))
      animateTo(q)
    },
    [animateTo],
  )

  const step = useCallback(dir => moveTo(targetRef.current + dir), [moveTo])

  const activate = useCallback(
    i => {
      let delta = i - mod(targetRef.current)
      if (delta > N / 2) delta -= N
      if (delta < -N / 2) delta += N
      moveTo(targetRef.current + delta)
    },
    [moveTo],
  )
  // Pointer hover is intentionally inert: rows can only be activated by click
  // or keyboard. Hover just gets a pointer cursor and a subtle highlight.

  /* ── effects: listeners only — state is set in callbacks/timers ── */
  useLayoutEffect(() => { applyTransform() }, [applyTransform])

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  // Autoplay advances continuously while the section is in the viewport. It is
  // not paused by mouse hover — only by keyboard focus inside the list, by
  // touch, or while the tab is hidden.
  useEffect(() => {
    if (!inView || reducedMotion || focused || touching || hidden) return
    const id = setInterval(() => step(1), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [inView, reducedMotion, focused, touching, hidden, timerKey, step])

  // Pause autoplay while the tab is in the background
  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState === 'hidden')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // In-viewport detection
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Preload the next and previous treatment images for an instant crossfade
  useEffect(() => {
    ;[treatments[mod(activeIdx + 1)].image, treatments[mod(activeIdx - 1)].image].forEach(
      src => { const img = new Image(); img.src = src },
    )
  }, [activeIdx])

  // Keep the active pill centered in the strip — scrolls the strip only,
  // never the page, and stays out of the way while a finger is down.
  useEffect(() => {
    const strip = stripRef.current
    const el = pillRefs.current[activeIdx]
    if (!strip || !el || touching) return
    strip.scrollTo({
      left: el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [activeIdx, touching, reducedMotion])

  // Swiping the pill strip selects whichever pill settles at the center
  const onStripScroll = () => {
    clearTimeout(stripTimerRef.current)
    stripTimerRef.current = setTimeout(() => {
      stripTimerRef.current = null
      const strip = stripRef.current
      if (!strip) return
      const target = strip.scrollLeft + strip.clientWidth / 2
      let best = 0
      let bestDist = Infinity
      pillRefs.current.forEach((el, i) => {
        if (!el) return
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - target)
        if (d < bestDist) { bestDist = d; best = i }
      })
      if (best !== mod(targetRef.current)) activate(best)
    }, 150)
  }

  const onKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      step(1)
      rowBtnRefs.current[targetRef.current + MIDDLE]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      step(-1)
      rowBtnRefs.current[targetRef.current + MIDDLE]?.focus()
    }
  }

  // Only genuine keyboard focus (not a mouse/touch click landing on a button)
  // pauses autoplay — `:focus-visible` distinguishes the two for us.
  const onListFocus = e => setFocused(e.target.matches(':focus-visible'))
  const onListBlur = e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
  }

  const rows = Array.from({ length: COPIES * N }, (_, r) => {
    const lin = r - MIDDLE - centerPos
    const near = Math.abs(lin) <= EDGE_ROWS
    const tabbable = Math.abs(lin) <= 2 // active + 2 on each side — five distinct, reachable items
    const d = ((lin % N) + N) % N
    const dist = Math.min(d, N - d)
    const isActive = lin === 0
    return (
      <div key={r} className="flex items-center justify-end" style={{ height: ROW_H }}>
        <button
          ref={el => { rowBtnRefs.current[r] = el }}
          type="button"
          tabIndex={tabbable ? 0 : -1}
          aria-hidden={tabbable ? undefined : true}
          aria-current={isActive ? 'true' : undefined}
          style={{
            opacity: near ? OPACITY[Math.min(dist, OPACITY.length - 1)] : 0,
            fontSize: isActive ? 36 : 30,
            fontWeight: isActive ? 800 : 700,
          }}
          onFocus={() => moveTo(r - MIDDLE)}
          onClick={() => {
            if (isActive) {
              navigate('/treatments')
            } else {
              moveTo(r - MIDDLE)
              setTimerKey(k => k + 1) // restart the 4s countdown from this click
            }
          }}
          className="relative bg-transparent border-0 p-0 rounded-md cursor-pointer text-right whitespace-nowrap leading-none text-white font-[Manrope] transition-[opacity,background-color] duration-300 hover:bg-white/[0.06]"
        >
          {isActive && (
            <ChevronRight
              size={16}
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 -left-7 text-[#c6a66b]"
            />
          )}
          <span style={{ display: 'inline-block', position: 'relative' }}>
            {treatments[r % N].title}
            {/* Underline — draws left→right when the row becomes active. Kept
                mounted so the transition can run from scaleX(0); on deactivate
                the transition is dropped, snapping it back to scaleX(0) with no
                reverse animation. Inline styles (not motion-reduce: utilities)
                because inline declarations win over class-based transitions. */}
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-[-6px] h-[2px] bg-[#c6a66b]"
              style={{
                transformOrigin: 'left',
                transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                transition:
                  !reducedMotion && isActive
                    ? 'transform 1300ms cubic-bezier(0.22, 0.61, 0.36, 1) 150ms'
                    : 'none',
              }}
            />
          </span>
        </button>
      </div>
    )
  })

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 lg:py-24 bg-[#153f43]"
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
    >
      <div className="w-[min(1160px,92%)] mx-auto">
        {/* Heading */}
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10 flex-wrap">
          <div>
            <span className="eyebrow" style={{ color: '#a5cbc3' }}>WHAT WE OFFER</span>
            <AnimatedHeading
              tag="h2"
              text="Our Treatments."
              highlight="Treatments"
              gradient
              className="leading-[1.1] mt-3 font-[Manrope] font-extrabold text-white section-heading"
            />
            <p className="text-[#b7ccca] max-w-[570px] leading-[1.8] mt-2 text-[14px] sm:text-[15px]">
              Every smile has different needs. Explore our comprehensive range of dental treatments.
            </p>
          </div>
          <Button variant="on-image" asChild>
            <Link to="/treatments">
              View All <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Desktop: image preview + circular rolling list */}
        <div className="hidden lg:block max-w-[1080px] mx-auto">
          <div className="grid grid-cols-[420px_1fr] items-center gap-x-[64px] xl:gap-x-[120px]">
            <CrossfadeImage activeIdx={activeIdx} className="aspect-[4/5] w-full rounded-[24px]" />
            <div
              onKeyDown={onKeyDown}
              onFocus={onListFocus}
              onBlur={onListBlur}
              className="relative overflow-hidden pr-[40px] xl:pr-[100px]"
              style={{ height: LIST_H, maskImage: MASK, WebkitMaskImage: MASK }}
            >
              <div ref={listRef} className="will-change-transform">
                {rows}
              </div>
            </div>
          </div>
          <ShowcaseCaption active={active} className="mt-5 w-[420px]" />
        </div>

        {/* Mobile: pill tabs + image + caption */}
        <div className="lg:hidden">
          <div
            ref={stripRef}
            onScroll={onStripScroll}
            onFocus={onListFocus}
            onBlur={onListBlur}
            className="relative flex gap-2 overflow-x-auto snap-x snap-mandatory pb-1"
            role="list"
            aria-label="Treatments"
          >
            {treatments.map((t, i) => (
              <button
                key={t.id}
                ref={el => { pillRefs.current[i] = el }}
                type="button"
                onClick={() => {
                  activate(i)
                  setTimerKey(k => k + 1) // restart the 4s countdown from this click
                }}
                aria-current={i === activeIdx ? 'true' : undefined}
                className={`snap-center shrink-0 rounded-full border px-4 py-2.5 text-[13px] font-bold whitespace-nowrap cursor-pointer transition-colors min-h-[44px] ${
                  i === activeIdx
                    ? 'bg-white text-[#153f43] border-white'
                    : 'bg-transparent text-white/85 border-white/30 hover:border-white/60'
                }`}
              >
                {t.title}
              </button>
            ))}
          </div>
          <CrossfadeImage activeIdx={activeIdx} className="aspect-[4/3] w-full rounded-[20px] mt-4" />
          <ShowcaseCaption active={active} className="mt-4" />
        </div>

        {/* Screen-reader announcement of the active treatment */}
        <p className="sr-only" aria-live="polite">{active.title}</p>
      </div>
    </section>
  )
}
