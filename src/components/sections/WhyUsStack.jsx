import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

import clinicImg      from '@/assets/Bright Modern Dental Clinic Interior.png'
import clinicImg2     from '@/assets/Modern Teal Dental Clinic Interior.png'
import pediatricImg   from '@/assets/Gentle Pediatric Dental Examination.png'
import smilingPatient from '@/assets/smiling patient.png'

const cards = [
  {
    num: '01',
    tag: 'Precision & Trust',
    title: 'Quality Dental Care',
    accent: 'Care',
    desc: 'Our dedicated team provides care with attention to your individual needs — never rushed, always considered.',
    img: clinicImg,
  },
  {
    num: '02',
    tag: 'Modern Dentistry',
    title: 'Modern Treatment Approaches',
    accent: 'Modern',
    desc: 'We offer contemporary dental treatment options suited to different oral health concerns, using tools that support accurate diagnosis.',
    img: clinicImg2,
  },
  {
    num: '03',
    tag: 'Always Here',
    title: 'Emergency Dental Care',
    accent: 'Emergency',
    desc: 'Contact our clinic for urgent dental concerns and guidance. Severe pain, swelling or a knocked-out tooth — call us right away.',
    img: pediatricImg,
  },
  {
    num: '04',
    tag: 'Focused on You',
    title: 'Patient-Focused Attention',
    accent: 'You',
    desc: 'We take time to understand your concerns and help you make informed decisions about your dental health.',
    img: smilingPatient,
  },
]

/* Renders the title with the accent word in the editorial serif italic face */
function CardTitle({ title, accent }) {
  const words = title.split(' ')
  return (
    <h3 className="text-[length:clamp(26px,3vw,42px)] leading-[1.05] tracking-[-0.035em] font-medium m-0">
      {words.map((w, i) => (
        <span key={i}>
          {i > 0 ? ' ' : ''}
          {w === accent ? <span className="font-serif italic font-normal">{w}</span> : w}
        </span>
      ))}
    </h3>
  )
}

function CardBody({ card, dark = false }) {
  return (
    <div className={`grid sm:grid-cols-[1.08fr_0.92fr] h-full ${dark ? 'bg-[#1a1b1e] text-white' : 'bg-white text-[#1a1b1e]'}`}>
      {/* Content */}
      <div className="relative flex flex-col justify-between p-7 sm:p-9 lg:p-10 xl:p-12 overflow-hidden">
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -right-2 -bottom-8 font-serif italic leading-none text-[190px] ${dark ? 'text-white/[0.05]' : 'text-black/[0.045]'}`}
        >
          {card.num}
        </span>

        <div className="relative flex items-center justify-between gap-4">
          <span className={`text-[11px] font-semibold tracking-[0.2em] uppercase ${dark ? 'text-white/40' : 'text-[#8b8e94]'}`}>
            ({card.num})
          </span>
          <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${dark ? 'text-white/45' : 'text-[#8b8e94]'}`}>
            ({card.tag})
          </span>
        </div>

        <div className="relative my-6 sm:my-8">
          <CardTitle title={card.title} accent={card.accent} />
          <p className={`mt-4 max-w-[400px] text-[14px] leading-[1.8] m-0 ${dark ? 'text-white/55' : 'text-[#63666c]'}`}>
            {card.desc}
          </p>
        </div>

        <Link
          to="/contact"
          className={`group relative inline-flex items-center gap-2.5 text-[12.5px] font-semibold self-start ${dark ? 'text-white' : 'text-[#1a1b1e]'}`}
        >
          Book an Appointment
          <span
            className={`w-8 h-8 rounded-full grid place-items-center transition-transform duration-300 group-hover:rotate-45 ${
              dark ? 'bg-white text-[#1a1b1e]' : 'bg-[#1a1b1e] text-white'
            }`}
          >
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Image */}
      <div className="relative overflow-hidden order-first sm:order-none h-52 sm:h-auto">
        <img
          src={card.img}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${dark ? 'bg-black/20' : 'bg-black/[0.04]'}`} aria-hidden="true" />
      </div>
    </div>
  )
}

export default function WhyUsStack() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(min-width: 1024px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  // Track breakpoint / reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setIsDesktop(mq.matches && !rm.matches)
    mq.addEventListener('change', update)
    rm.addEventListener('change', update)
    return () => {
      mq.removeEventListener('change', update)
      rm.removeEventListener('change', update)
    }
  }, [])

  // Scroll-driven stacked deck (desktop only) — with smooth damped scrubbing
  // so the cards glide to their scroll position instead of moving 1:1 with
  // every wheel tick.
  useEffect(() => {
    if (!isDesktop) return
    const section = sectionRef.current
    if (!section) return

    const n = cards.length
    const clamp01 = v => Math.min(Math.max(v, 0), 1)
    const easeOutCubic = t => 1 - (1 - t) ** 3

    let rafId = null
    let lastTime = 0
    let current = 0 // smoothed progress (0 … n-1)
    let target = 0  // raw progress from scroll position
    let inView = true

    const computeTarget = () => {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const total = section.offsetHeight - vh // scrollable distance
      if (total <= 0) { target = 0; return }
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      target = (scrolled / total) * (n - 1)
    }

    const render = p => {
      const vh = window.innerHeight
      cardRefs.current.forEach((el, i) => {
        if (!el) return
        if (i === 0) {
          const nextLocal = easeOutCubic(clamp01(p))
          el.style.transform = `translate3d(0,0,0) scale(${(1 - 0.05 * nextLocal).toFixed(4)})`
          el.style.opacity = `${(1 - 0.35 * nextLocal).toFixed(3)}`
          return
        }
        const local = easeOutCubic(clamp01(p - (i - 1)))
        const y = (1 - local) * vh * 1.02
        const depth = easeOutCubic(clamp01(p - i))
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${(1 - 0.05 * depth).toFixed(4)})`
        el.style.opacity = `${(1 - 0.35 * depth).toFixed(3)}`
      })
    }

    const tick = now => {
      rafId = null
      const dt = lastTime ? Math.min(now - lastTime, 64) : 16.67
      lastTime = now
      const diff = target - current
      // Frame-rate independent exponential smoothing (~0.1 per 60fps frame)
      const factor = 1 - Math.exp(-dt * 0.0068)
      current += diff * factor

      if (Math.abs(diff) < 0.0004) {
        current = target
        render(current)
        lastTime = 0
        return
      }
      render(current)
      if (inView) rafId = requestAnimationFrame(tick)
      else lastTime = 0
    }

    const kick = () => {
      if (rafId == null && inView) {
        lastTime = 0
        rafId = requestAnimationFrame(tick)
      }
    }

    const onScroll = () => {
      computeTarget()
      kick()
    }

    const onResize = () => {
      computeTarget()
      current = target // snap on resize so nothing looks stretched
      render(current)
    }

    // Force jump to the exact position when the section (re)enters view
    const io = new IntersectionObserver(
      entries => entries.forEach(entry => {
        inView = entry.isIntersecting
        if (inView) {
          computeTarget()
          kick()
        } else {
          computeTarget()
          current = target
          render(current)
        }
      }),
      { rootMargin: '120px 0px' },
    )
    io.observe(section)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    // Initial paint at the current scroll position (no intro drift)
    computeTarget()
    current = target
    render(current)

    return () => {
      if (rafId != null) cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [isDesktop])

  return (
    <section
      ref={sectionRef}
      aria-label="Why choose White Dental"
      className="relative bg-[#f5f4f1]"
      style={isDesktop ? { height: `${cards.length * 100}vh` } : undefined}
    >
      {isDesktop ? (
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="container-x h-full flex flex-col pt-[88px] lg:pt-24 pb-6">
            {/* Header — kept compact so cards fit on shorter laptop screens */}
            <div className="flex items-end justify-between gap-8 pb-4 lg:pb-5">
              <div className="max-w-[680px]">
                <span className="eyebrow mb-3">Why Us?</span>
                <AnimatedHeading
                  tag="h2"
                  text="Expert solutions with a touch of innovation."
                  highlight="innovation"
                  className="text-[length:clamp(24px,3vw,42px)] leading-[1.05] tracking-[-0.035em] font-medium"
                />
              </div>
              <p className="hidden xl:block max-w-[270px] text-[12.5px] leading-[1.7] text-[#63666c] pb-1">
                Choosing the right dental clinic matters. These are the reasons patients across Thiruvananthapuram trust White Dental.
              </p>
            </div>

            {/* Stacked cards stage */}
            <div className="relative flex-1 min-h-0">
              {cards.map((c, i) => (
                <article
                  key={c.num}
                  ref={el => { cardRefs.current[i] = el }}
                  className="absolute inset-x-0 top-0 h-full will-change-transform"
                  style={{
                    zIndex: i + 1,
                    transformOrigin: 'center top',
                    transform: i === 0 ? 'translate3d(0,0,0)' : 'translate3d(0, 102vh, 0)',
                  }}
                >
                  <div className="h-full rounded-[28px] overflow-hidden border border-[#e4e2dc] shadow-[0_30px_80px_rgba(20,21,24,0.12)]">
                    <CardBody card={c} dark={i === cards.length - 1} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="container-x py-16 sm:py-20 lg:py-28">
          <div className="max-w-[640px] mb-9 sm:mb-12 reveal">
            <span className="eyebrow mb-4">Why Us?</span>
            <AnimatedHeading
              tag="h2"
              text="Expert solutions with a touch of innovation."
              highlight="innovation"
              className="section-heading"
            />
            <p className="text-[#63666c] mt-5 max-w-[540px] leading-[1.8] text-[14px] sm:text-[15px]">
              Choosing the right dental clinic matters. These are the reasons patients across Thiruvananthapuram trust White Dental.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-5">
            {cards.map((c, i) => (
              <div
                key={c.num}
                className="reveal rounded-[24px] overflow-hidden border border-[#e4e2dc] shadow-[0_16px_44px_rgba(20,21,24,0.06)]"
                style={{ '--d': `${i * 0.08}s` }}
              >
                <CardBody card={c} dark={i === cards.length - 1} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
