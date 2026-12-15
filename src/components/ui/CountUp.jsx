import { useEffect, useRef, useState } from 'react'

const DURATION_MS = 1600

const easeOutCubic = t => 1 - (1 - t) ** 3

// Indian short form for lakh-range counts: 124000 → "1.24 Lakh+", 280000 → "2.8 Lakh+".
function formatLakh(n) {
  return `${(n / 100000).toFixed(2).replace(/\.?0+$/, '')} Lakh+`
}

function formatValue(n, value, suffix) {
  return value >= 100000 ? formatLakh(n) : `${Math.round(n)}${suffix}`
}

/**
 * Counts from 0 up to `value` over ~1.6s with an ease-out curve. The animation
 * starts once, when the element is 50% visible (IntersectionObserver). With
 * prefers-reduced-motion the final value is shown immediately, with no motion.
 */
export default function CountUp({
  value,
  suffix = '',
  display,
  duration = DURATION_MS,
  className = '',
  style,
}) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Reduced motion: seed straight to the final value (no setState in an effect).
  const [shown, setShown] = useState(() => (reducedMotion ? value : 0))
  const ref = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return

    let raf
    const io = new IntersectionObserver(
      entries => {
        if (!entries[0]?.isIntersecting || startedRef.current) return
        startedRef.current = true // run once
        io.disconnect()
        const t0 = performance.now()
        const tick = now => {
          const t = Math.min(1, (now - t0) / duration)
          setShown(value * easeOutCubic(t))
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration, reducedMotion])

  const text =
    shown >= value && display != null ? display : formatValue(shown, value, suffix)

  return (
    <span ref={ref} className={className} style={style}>
      {text}
    </span>
  )
}
