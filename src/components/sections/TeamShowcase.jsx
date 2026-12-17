import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import { doctors } from '@/data/doctors'

/** Splits "Oral Diagnosis & Comprehensive Dental Care" into tag-sized pieces */
const specialisationTags = str =>
  String(str)
    .split(/\s*(?:&|,|\/)\s*/)
    .map(s => s.trim())
    .filter(Boolean)

/** Italicises the final word of the doctor's name for the editorial serif accent */
function DoctorName({ name }) {
  const parts = name.trim().split(/\s+/)
  const last = parts.pop()
  return (
    <>
      {parts.join(' ')}{' '}
      <span className="font-serif italic font-normal">{last}</span>
    </>
  )
}

/** One doctor's profile content — reused for the visible slide and the height sizers */
function ProfileContent({ doctor, number, total, active = true }) {
  const tags = specialisationTags(doctor.specialisation)
  return (
    <>
      <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8b8e94] mb-4">
        ({String(number).padStart(2, '0')}) — Doctor
      </span>

      <h3 className="text-[length:clamp(28px,3.2vw,46px)] leading-[1.02] tracking-[-0.035em] font-medium m-0">
        <DoctorName name={doctor.name} />
      </h3>

      <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] uppercase text-[#8b8e94] mt-4 mb-0">
        {doctor.qualification}
      </p>

      <div className="mt-6 sm:mt-7">
        <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8b8e94] mb-3">
          (Specialization)
        </span>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full border border-[#e4e2dc] bg-[#f5f4f1] px-4 py-2 text-[12px] sm:text-[12.5px] font-medium tracking-[-0.01em] text-[#33353a]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="text-[#63666c] leading-[1.8] text-[14px] sm:text-[15px] mt-5 sm:mt-6 mb-0 max-w-[520px]">
        {doctor.bio}
      </p>

      <Link
        to="/contact"
        tabIndex={active ? 0 : -1}
        className="group mt-7 sm:mt-8 inline-flex items-center gap-3 rounded-full bg-[#1a1b1e] text-white pl-6 pr-2 py-2 text-[12.5px] font-semibold transition-all duration-300 hover:bg-[#33353a] hover:scale-[0.97]"
      >
        Book an Appointment
        <span className="w-8 h-8 rounded-full bg-white text-[#1a1b1e] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </Link>
      <span className="sr-only">{doctor.name}, doctor {number} of {total}</span>
    </>
  )
}

const AUTOPLAY_MS = 6000

export default function TeamShowcase() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [touching, setTouching] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const touchStart = useRef(null)
  const total = doctors.length
  const activeDoctor = doctors[index]

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const go = dir => {
    setDirection(dir)
    setIndex(i => (i + dir + total) % total)
  }

  // Autoplay — advances to the next doctor every 6s, paused while the visitor
  // is hovering, touching, keyboard-focused inside, or the tab is hidden.
  useEffect(() => {
    if (reducedMotion || hovered || focused || touching || tabHidden) return
    const id = setTimeout(() => {
      setDirection(1)
      setIndex(i => (i + 1) % total)
    }, AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [index, reducedMotion, hovered, focused, touching, tabHidden, total])

  // Pause when the browser tab goes to the background
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === 'hidden')
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const onKeyDown = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  const onTouchStart = e => {
    setTouching(true)
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = e => {
    setTouching(false)
    const t = touchStart.current
    touchStart.current = null
    if (!t) return
    const dx = e.changedTouches[0].clientX - t.x
    const dy = e.changedTouches[0].clientY - t.y
    if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy)) return
    go(dx < 0 ? 1 : -1)
  }

  // Only keyboard focus pauses autoplay — mouse clicks on arrows shouldn't
  // freeze the carousel permanently.
  const onFocus = e => {
    if (e.target.matches?.(':focus-visible')) setFocused(true)
  }
  const onBlur = e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
  }

  return (
    <section id="team" className="section-py bg-white" aria-label="Our team">
      <div className="container-x">
        {/* Statement header */}
        <div className="max-w-[900px] reveal">
          <span className="eyebrow mb-5">Team</span>
          <AnimatedHeading
            tag="h2"
            text="Our team of skilled professionals is committed to providing you with personalized, high-quality dental care."
            highlight="personalized, high-quality"
            className="text-[length:clamp(24px,3.2vw,44px)] leading-[1.12] tracking-[-0.03em] font-medium"
          />
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Our doctors"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => setTouching(false)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={onFocus}
          onBlur={onBlur}
          className="mt-9 sm:mt-12 lg:mt-14 grid lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-8 sm:gap-10 lg:gap-14 xl:gap-20 items-center focus-visible:outline-none"
        >
          {/* Portrait stack — smooth crossfade between doctors */}
          <div className="reveal w-full mx-auto lg:mx-0 max-w-[250px] sm:max-w-[300px] lg:max-w-none">
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] aspect-[4/5] w-full bg-[#f1f0ec]">
              {doctors.map((d, i) => (
                <img
                  key={d.id}
                  src={d.photo}
                  alt={i === index ? d.name : ''}
                  aria-hidden={i !== index}
                  loading="lazy"
                  fetchPriority={i === index ? 'high' : 'low'}
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover object-top will-change-[opacity,transform] transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.05]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Profile + controls */}
          <div className="reveal min-w-0" style={{ '--d': '0.1s' }}>
            {/* Invisible sizers reserve the tallest profile height so controls never jump */}
            <div className="grid">
              {doctors.map((d, i) => (
                <div
                  key={d.id}
                  aria-hidden="true"
                  className="[grid-area:1/1] invisible pointer-events-none"
                >
                  <ProfileContent doctor={d} number={i + 1} total={total} active={false} />
                </div>
              ))}

              {/* Animated visible profile — re-mounts on change to replay direction-aware motion */}
              <div
                key={index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}: ${activeDoctor.name}`}
                className={`[grid-area:1/1] ${direction === 1 ? 'team-enter-next' : 'team-enter-prev'}`}
              >
                <ProfileContent doctor={activeDoctor} number={index + 1} total={total} />
              </div>
            </div>

            {/* Controls — arrows + counter */}
            <div className="flex items-center gap-4 sm:gap-5 mt-7 sm:mt-9 pt-6 sm:pt-7 border-t border-[#e4e2dc]">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous doctor"
                  className="w-11 h-11 rounded-full border border-[#d6d3cc] text-[#1a1b1e] grid place-items-center cursor-pointer hover:bg-[#1a1b1e] hover:border-[#1a1b1e] hover:text-white active:scale-95 transition-all duration-300"
                >
                  <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next doctor"
                  className="w-11 h-11 rounded-full border border-[#d6d3cc] text-[#1a1b1e] grid place-items-center cursor-pointer hover:bg-[#1a1b1e] hover:border-[#1a1b1e] hover:text-white active:scale-95 transition-all duration-300"
                >
                  <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              <span className="font-serif italic text-[22px] leading-none text-[#1a1b1e] tabular-nums" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-[12px] tracking-[0.16em] text-[#8b8e94] tabular-nums" aria-hidden="true">
                / {String(total).padStart(2, '0')}
              </span>
              <span className="sr-only" aria-live="polite">
                {activeDoctor.name}, doctor {index + 1} of {total}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
