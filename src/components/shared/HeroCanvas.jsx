/**
 * HeroCanvas — scroll-driven frame-sequence animation
 *
 * 83 frames are served from /public/hero/ as static assets.
 * GSAP ScrollTrigger pins the section while scrolling advances
 * through every frame, then releases into the page naturally.
 *
 * Performance notes:
 *  - Images are loaded with new Image() + decode() in batches
 *    so the first frame shows immediately and the rest catch up.
 *  - Canvas is only redrawn when the target frame changes.
 *  - resize uses a debounced handler that only re-scales
 *    the draw call, not the image cache.
 *  - prefers-reduced-motion: pinning is disabled and frame 1 is shown.
 */

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// ── constants ────────────────────────────────────────────
const TOTAL_FRAMES = 83
const FRAME_BASE   = '/hero/ezgif-frame-'  // served from /public/hero/
const SCROLL_HEIGHT = '500vh'               // pin duration

// Generate padded URL: 001 … 083
const frameUrl = (i) =>
  `${FRAME_BASE}${String(i).padStart(3, '0')}.png`

// ── draw helper ───────────────────────────────────────────
function drawFrame(ctx, img, w, h) {
  if (!img || !img.complete) return
  const iw = img.naturalWidth  || img.width
  const ih = img.naturalHeight || img.height
  if (!iw || !ih) return

  // cover-fit: fill the canvas, keeping centre
  const scale = Math.max(w / iw, h / ih)
  const sw    = iw * scale
  const sh    = ih * scale
  const sx    = (w - sw) / 2
  const sy    = (h - sh) / 2

  ctx.clearRect(0, 0, w, h)
  ctx.drawImage(img, sx, sy, sw, sh)
}

export default function HeroCanvas() {
  const wrapRef    = useRef(null)   // outer pinning wrapper
  const stickyRef  = useRef(null)   // sticky 100vh inner
  const canvasRef  = useRef(null)
  const imagesRef  = useRef([])     // decoded Image objects
  const frameRef   = useRef(0)      // last rendered frame index
  const rafRef     = useRef(null)
  const stRef      = useRef(null)   // ScrollTrigger instance
  const resizeTimer = useRef(null)

  const [loaded, setLoaded]   = useState(false) // first frame ready
  const [progress, setProgress] = useState(0)   // 0–100 for progress bar

  // Detect reduced-motion once
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // ── render ──────────────────────────────────────────────
  const render = (frameIdx) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const img = imagesRef.current[frameIdx]
    if (!img) return
    const ctx = canvas.getContext('2d')
    drawFrame(ctx, img, canvas.width, canvas.height)
  }

  const scheduleRender = (frameIdx) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => render(frameIdx))
  }

  // ── resize ──────────────────────────────────────────────
  const handleResize = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight
    scheduleRender(frameRef.current)
  }

  const debouncedResize = () => {
    clearTimeout(resizeTimer.current)
    resizeTimer.current = setTimeout(handleResize, 120)
  }

  // ── load images ─────────────────────────────────────────
  useEffect(() => {
    const imgs = new Array(TOTAL_FRAMES).fill(null)
    imagesRef.current = imgs
    let firstReady = false

    // Load frame 0 eagerly, then the rest
    const loadOne = (i) => {
      const img = new Image()
      img.src = frameUrl(i + 1)         // 1-indexed filenames
      img.decoding = 'async'
      const onDone = () => {
        imgs[i] = img
        if (!firstReady) {
          firstReady = true
          setLoaded(true)
          scheduleRender(0)
        }
      }
      if (img.decode) {
        img.decode().then(onDone).catch(onDone)
      } else {
        img.onload  = onDone
        img.onerror = onDone
      }
    }

    // Frame 0 immediately, rest in small batches to avoid 83 simultaneous requests
    loadOne(0)
    let i = 1
    const batch = () => {
      const end = Math.min(i + 8, TOTAL_FRAMES)
      for (; i < end; i++) loadOne(i)
      if (i < TOTAL_FRAMES) setTimeout(batch, 60)
    }
    setTimeout(batch, 50)

    return () => {
      imagesRef.current = []
    }
  }, [])

  // ── canvas size ─────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight
  }, [])

  // ── GSAP ScrollTrigger ───────────────────────────────────
  useEffect(() => {
    if (!loaded) return
    if (reducedMotion) {
      scheduleRender(0)
      return
    }

    // small delay so layout is settled
    const id = setTimeout(() => {
      const obj = { frame: 0 }

      stRef.current = ScrollTrigger.create({
        trigger : wrapRef.current,
        start   : 'top top',
        end     : `+=${window.innerHeight * 5}`,   // ~500vh of scrolling
        pin     : stickyRef.current,
        pinSpacing: true,
        scrub   : 0.4,                              // slight smoothing
        onUpdate: (self) => {
          const raw = self.progress * (TOTAL_FRAMES - 1)
          const idx = Math.min(Math.floor(raw), TOTAL_FRAMES - 1)
          setProgress(Math.round(self.progress * 100))
          if (idx !== frameRef.current) {
            frameRef.current = idx
            scheduleRender(idx)
          }
        },
      })

      // initial frame
      scheduleRender(0)
    }, 80)

    return () => {
      clearTimeout(id)
      if (stRef.current) {
        stRef.current.kill()
        stRef.current = null
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [loaded, reducedMotion])

  // ── resize listener ──────────────────────────────────────
  useEffect(() => {
    window.addEventListener('resize', debouncedResize)
    return () => {
      window.removeEventListener('resize', debouncedResize)
      clearTimeout(resizeTimer.current)
    }
  }, [])

  // ── reduced-motion: static frame ────────────────────────
  if (reducedMotion) {
    return (
      <section
        className="relative w-full overflow-hidden bg-[#0d2b2d]"
        style={{ height: '100vh' }}
        aria-label="Hero — White Dental Clinic"
      >
        <img
          src={frameUrl(42)}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <HeroOverlay />
      </section>
    )
  }

  return (
    /*
      wrapRef  — the tall scroll-space that ScrollTrigger measures
      stickyRef — the 100vh sticky viewport that gets pinned
    */
    <div
      ref={wrapRef}
      style={{ height: SCROLL_HEIGHT }}
      aria-label="Scroll to watch the animation"
    >
      <div
        ref={stickyRef}
        className="relative w-full overflow-hidden bg-[#0d2b2d]"
        style={{ height: '100vh' }}
      >
        {/* Canvas — full-viewport frame renderer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ display: 'block' }}
          aria-hidden="true"
        />

        {/* Loading shimmer — shown until first frame is ready */}
        {!loaded && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-[#0d2b2d]"
            aria-live="polite"
            aria-label="Loading hero animation"
          >
            <div className="flex flex-col items-center gap-3">
              <div
                className="w-10 h-10 rounded-full border-2 border-white/20 border-t-white/80"
                style={{ animation: 'spin 0.8s linear infinite' }}
                aria-hidden="true"
              />
              <span className="text-white/50 text-xs tracking-[0.15em] uppercase">Loading</span>
            </div>
          </div>
        )}

        {/* Gradient overlay — keeps text legible over bright frames */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to right, rgba(10,30,28,.68) 0%, rgba(10,30,28,.35) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* Hero copy */}
        <HeroOverlay progress={progress} />

        {/* Scroll indicator — fades once user starts scrolling */}
        {progress < 5 && loaded && (
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
            aria-hidden="true"
            style={{ opacity: progress < 5 ? 1 : 0, transition: 'opacity 0.4s' }}
          >
            <span className="text-white/50 text-[11px] tracking-[0.2em] uppercase">Scroll</span>
            <div
              className="w-[1px] h-8 bg-gradient-to-b from-white/50 to-transparent"
              style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

// ── Overlay: headline + CTA ──────────────────────────────
function HeroOverlay({ progress = 0 }) {
  // Fade copy out gently as user scrolls deeper into the sequence
  const opacity = progress < 30 ? 1 : Math.max(0, 1 - (progress - 30) / 25)

  return (
    <div
      className="absolute inset-0 flex items-center z-10 pointer-events-none"
      style={{ opacity, transition: 'opacity 0.1s linear' }}
    >
      <div className="w-[min(1160px,92%)] mx-auto px-0 pointer-events-auto">
        <div className="max-w-[580px]">
          <span className="block text-[11px] tracking-[0.22em] uppercase font-bold text-white/75 mb-4">
            White Dental Clinic · Thiruvananthapuram
          </span>
          <h1
            className="font-[Manrope] leading-[1.05] font-extrabold text-white mb-5 tracking-[-0.03em]"
            style={{ fontSize: 'clamp(32px, 5.8vw, 76px)' }}
          >
            Modern Dentistry.<br />Thoughtful Care.
          </h1>
          <p
            className="text-white/82 leading-[1.75] max-w-[460px] mb-7"
            style={{ fontSize: 'clamp(14px, 1.4vw, 17px)' }}
          >
            Two locations in Manacaud and Kamaleshwaram — bringing professional dental care closer to you.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2.5 bg-white text-[#153f43] rounded-full px-6 py-3 sm:px-7 sm:py-3.5 font-extrabold text-[13px] tracking-[0.06em] uppercase hover:bg-[#e8f5f2] hover:-translate-y-0.5 transition-all min-h-[44px]"
          >
            Book an Appointment <ArrowRight size={15} />
          </Link>
          <p className="mt-4 text-xs text-white/50 italic hidden sm:block">
            Two locations · Manacaud & Kamaleshwaram, Thiruvananthapuram
          </p>
        </div>
      </div>
    </div>
  )
}
