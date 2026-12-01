import { useRef, useCallback } from 'react'

/**
 * 3D Depth Card — cursor-responsive perspective tilt.
 *
 * On desktop the card tracks the cursor position and tilts in 3D.
 * On mobile / touch the card is static (no tilt) for usability.
 * Respects prefers-reduced-motion.
 */

const MAX_TILT   = 12   // degrees — keep it subtle / professional
const LIFT_PX    = 6    // translateY lift on hover
const SCALE_UP   = 1.02 // slight scale on hover

export default function TestimonialCard3D({ stars, text, name, loc, treat, style }) {
  const cardRef    = useRef(null)
  const rafRef     = useRef(null)
  const activeRef  = useRef(false)

  // Detect reduced-motion once
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const setTransform = useCallback((rx, ry, lift, scale, shine) => {
    const el = cardRef.current
    if (!el) return
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${lift}px) scale(${scale})`
    // Shine overlay
    const overlay = el.querySelector('.card-shine')
    if (overlay) overlay.style.background = shine
  }, [])

  const onMouseEnter = useCallback(() => {
    if (reducedMotion) return
    activeRef.current = true
    const el = cardRef.current
    if (el) {
      el.style.transition = 'transform 0.15s ease, box-shadow 0.15s ease'
      el.style.boxShadow = '0 24px 60px rgba(22,63,67,.14), 0 6px 20px rgba(22,63,67,.08)'
    }
  }, [reducedMotion])

  const onMouseMove = useCallback((e) => {
    if (reducedMotion || !activeRef.current) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    rafRef.current = requestAnimationFrame(() => {
      const el = cardRef.current
      if (!el) return
      const { left, top, width, height } = el.getBoundingClientRect()
      // Normalise cursor position to -1 … +1
      const nx = ((e.clientX - left) / width  - 0.5) * 2
      const ny = ((e.clientY - top)  / height - 0.5) * 2

      const ry =  nx * MAX_TILT   // cursor right → positive rotateY
      const rx = -ny * MAX_TILT   // cursor down  → negative rotateX

      // Shine: a soft radial highlight that follows the cursor
      const shineX = ((e.clientX - left) / width)  * 100
      const shineY = ((e.clientY - top)  / height) * 100
      const shine  = `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 65%)`

      // During move, suppress transition for real-time response
      el.style.transition = 'box-shadow 0.15s ease'
      setTransform(rx, ry, -LIFT_PX, SCALE_UP, shine)
    })
  }, [reducedMotion, setTransform])

  const onMouseLeave = useCallback(() => {
    if (reducedMotion) return
    activeRef.current = false
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const el = cardRef.current
    if (el) {
      el.style.transition = 'transform 0.55s cubic-bezier(.23,1,.32,1), box-shadow 0.55s ease'
      el.style.boxShadow = ''
    }
    setTransform(0, 0, 0, 1, 'none')
  }, [reducedMotion, setTransform])

  return (
    <article
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative rounded-[20px] bg-white border border-[#e4eeec] overflow-hidden cursor-default select-none reveal"
      style={{
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        boxShadow: '0 4px 24px rgba(22,63,67,.07)',
        ...style,
      }}
    >
      {/* Shine overlay — purely decorative, hidden from AT */}
      <div
        className="card-shine absolute inset-0 pointer-events-none z-10 rounded-[20px]"
        style={{ background: 'none', transition: 'background 0.1s ease' }}
        aria-hidden="true"
      />

      {/* Subtle top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[20px]"
        style={{
          background: 'linear-gradient(90deg, #236b68, #c6a66b)',
          transformStyle: 'preserve-3d',
          transform: 'translateZ(2px)',
        }}
        aria-hidden="true"
      />

      {/* Card body */}
      <div
        className="p-6 sm:p-7 flex flex-col h-full"
        style={{ transform: 'translateZ(8px)', transformStyle: 'preserve-3d' }}
      >
        {/* Quote mark */}
        <div
          className="text-[42px] leading-none font-[Manrope] font-extrabold text-[#ddecea] mb-3 select-none"
          aria-hidden="true"
          style={{ transform: 'translateZ(4px)' }}
        >
          "
        </div>

        {/* Stars */}
        <div
          className="flex gap-0.5 mb-3"
          aria-label={`${stars} out of 5 stars`}
          style={{ transform: 'translateZ(4px)' }}
        >
          {Array.from({ length: stars }).map((_, i) => (
            <svg
              key={i}
              width="14" height="14"
              viewBox="0 0 24 24"
              fill="#c39a52"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          ))}
        </div>

        {/* Review text */}
        <p
          className="text-[#4a6264] leading-[1.82] text-[13.5px] sm:text-[14px] flex-1 mb-5"
          style={{ transform: 'translateZ(4px)' }}
        >
          {text}
        </p>

        {/* Divider */}
        <div
          className="h-px bg-[#e4eeec] mb-4"
          aria-hidden="true"
          style={{ transform: 'translateZ(2px)' }}
        />

        {/* Patient info */}
        <div
          className="flex items-end justify-between gap-3"
          style={{ transform: 'translateZ(6px)' }}
        >
          <div>
            <h4 className="text-[13px] font-bold text-[#153f43] mb-0.5">{name}</h4>
            <small className="text-[#98a4a4] text-[12px]">{loc}</small>
          </div>
          <span className="text-[11px] font-bold text-[#236b68] bg-[#eaf4f1] px-2.5 py-1 rounded-full whitespace-nowrap flex-shrink-0">
            {treat}
          </span>
        </div>
      </div>
    </article>
  )
}
