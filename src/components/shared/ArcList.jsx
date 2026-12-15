import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

/* ── Arc List (straight vertical carousel) ────────────────
   Titles flow in a perfectly straight vertical column beside
   an image preview. A single continuous `offset` (float,
   never resets) drives each item's vertical position via
   modulo-wrapped distance from the active centre, so the
   last → first transition is seamless. No rotation, no curve.
─────────────────────────────────────────────────────────── */

// Wrap a raw distance into [-n/2, n/2) — shortest signed path
function wrapDelta(x, n) {
  let r = x % n
  if (r < -n / 2) r += n
  else if (r >= n / 2) r -= n
  return r
}

// easeInOutCubic on the fractional part of `offset`
function easeOffset(o) {
  const i = Math.floor(o)
  const f = o - i
  const ef = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2
  return i + ef
}

export default function ArcList({
  items = [],
  interval = 3,
  to = '/treatments',
  offset,
  className = '',
}) {
  const navigate = useNavigate()
  const n = items.length
  const controlled = offset !== undefined

  const [internal, setInternal] = useState(0)
  const [hover, setHover]       = useState(false)
  const [dragging, setDragging] = useState(false)
  const [compact, setCompact]   = useState(false)

  const rafRef     = useRef(0)
  const lastRef    = useRef(0)
  const pointerRef = useRef(null)
  const reducedRef = useRef(false)
  const pausedRef  = useRef(false)
  const titlesRef  = useRef(null)

  const intervalMs = Math.round(interval * 1000)
  const value = controlled ? offset : internal

  // Reduced motion ----------------------------------------------------
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => { reducedRef.current = mq.matches }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Compact / mobile geometry ----------------------------------------
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setCompact(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Autoplay loop (only when not scroll-driven) ----------------------
  useEffect(() => {
    if (controlled) return
    const tick = (now) => {
      if (!lastRef.current) lastRef.current = now
      const dt = now - lastRef.current
      lastRef.current = now
      if (!pausedRef.current && !reducedRef.current && n > 1) {
        setInternal((o) => o + dt / intervalMs)
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafRef.current)
      lastRef.current = 0
    }
  }, [controlled, intervalMs, n])

  useEffect(() => {
    pausedRef.current = hover || dragging
  }, [hover, dragging])

  // Geometry ----------------------------------------------------------
  const spacing   = compact ? 64 : 82      // px between adjacent titles
  const shrink    = 0.2                    // scale reduction per step
  const fade      = 0.5                    // opacity reduction per step (→0 at |d|=2)
  const fontSize  = compact ? 19 : 28
  const rightGap  = compact ? 14 : 22
  const listH     = compact ? 300 : 420
  const imgW      = compact ? 210 : 320

  // Wheel — native, non-passive so we can keep the page from scrolling
  // away while the user turns the titles (the section stays put).
  useEffect(() => {
    const el = titlesRef.current
    if (!el) return
    const handler = (e) => {
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      if (Math.abs(delta) < 2) return
      e.preventDefault()
      if (controlled) return
      setInternal((o) => o + (delta > 0 ? 1 : -1))
    }
    el.addEventListener('wheel', handler, { passive: false })
    return () => el.removeEventListener('wheel', handler)
  }, [controlled])

  // Drag --------------------------------------------------------------
  const onPointerDown = (e) => {
    pointerRef.current = { y: e.clientY, base: value, moved: false }
    setDragging(true)
  }
  const onPointerMove = (e) => {
    const p = pointerRef.current
    if (!p) return
    const dy = e.clientY - p.y
    if (Math.abs(dy) > 6) p.moved = true
    if (controlled) return
    setInternal(p.base - dy / spacing)
  }
  const endPointer = () => {
    const p = pointerRef.current
    pointerRef.current = null
    setDragging(false)
    if (p && !controlled) setInternal((o) => Math.round(o))
  }

  // Click → navigate (suppressed after a drag) ------------------------
  const handleClick = () => {
    if (pointerRef.current?.moved) return
    navigate(to)
  }

  const showOffset = easeOffset(value)

  return (
    <div className={`arc-list ${className}`}>
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">

        {/* Image preview ------------------------------------------------- */}
        <div className="relative shrink-0">
          <div
            className="relative overflow-hidden rounded-[18px] mx-auto"
            style={{
              width: imgW,
              aspectRatio: '0.78',
              background: 'rgba(255,255,255,.06)',
              boxShadow: '0 30px 80px rgba(0,0,0,.4)',
            }}
          >
            {items.map((it, i) => {
              const d = wrapDelta(i - value, n)
              const op = Math.max(0, 1 - Math.abs(d) * 2.4)
              return (
                <img
                  key={i}
                  src={it.img}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ opacity: op }}
                />
              )
            })}
            <span className="absolute inset-0 rounded-[18px] ring-1 ring-inset ring-white/15" aria-hidden="true" />
          </div>
        </div>

        {/* Titles -------------------------------------------------------- */}
        <div
          ref={titlesRef}
          className="arc-titles relative shrink-0 w-full md:w-[440px]"
          style={{ height: listH, touchAction: 'pan-y' }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
        >
          <ul className="absolute inset-0 m-0 p-0 list-none">
            {items.map((it, i) => {
              const d   = wrapDelta(i - showOffset, n)
              const abs = Math.abs(d)
              const op  = Math.max(0, 1 - abs * fade)
              if (op <= 0.001) return null

              const y   = d * spacing
              const sc  = 1 - abs * shrink
              const isActive = abs < 0.5

              return (
                <li
                  key={i}
                  className="absolute top-1/2 w-full"
                  style={{
                    right: rightGap,
                    transform: `translate3d(0, calc(-50% + ${y}px), 0) scale(${sc})`,
                    transformOrigin: '100% 50%',
                    opacity: op,
                    transition: dragging ? 'none' : 'opacity .18s ease',
                    willChange: 'transform, opacity',
                    pointerEvents: abs <= 1.5 ? 'auto' : 'none',
                  }}
                >
                  <button
                    type="button"
                    onClick={handleClick}
                    aria-current={isActive ? 'true' : undefined}
                    className="arc-title inline-flex items-center justify-end gap-3 bg-transparent border-0 p-0 cursor-pointer w-full"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: isActive ? 800 : 600,
                      fontSize,
                      lineHeight: 1.15,
                      letterSpacing: '-0.02em',
                      color: isActive ? '#ffffff' : 'rgba(224,240,236,.55)',
                    }}
                  >
                    {isActive && <span className="arc-arrow" aria-hidden="true">›</span>}
                    <span className="arc-title-text">
                      {it.title}
                      {isActive && !controlled && (
                        <span className="arc-fill-track" aria-hidden="true">
                          <i className="arc-fill" style={{ animationDuration: `${interval}s` }} />
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
