import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight, ArrowRight, ArrowDown, MoveHorizontal, Plus,
  Phone, MessageCircle, MapPin, Star, Stethoscope, ScanLine, Award,
} from 'lucide-react'
import CtaBanner from '@/components/shared/CtaBanner'
import TreatmentsShowcase from '@/components/sections/TreatmentsShowcase'
import WhyUsStack from '@/components/sections/WhyUsStack'
import ReviewsCarousel from '@/components/ui/ReviewsCarousel'
import TeamShowcase from '@/components/sections/TeamShowcase'
import CountUp from '@/components/ui/CountUp'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import { googleRating, googleReviewCount } from '@/data/site'
import { stats } from '@/data/stats'

// Tiny 64px base64 preview of the hero photo — shows instantly, blurred,
// while the optimised WebP downloads (no dark/empty hero flash).
const HERO_BLUR =
  'data:image/webp;base64,UklGRpIBAABXRUJQVlA4IIYBAAAQCgCdASpAACQAPzmEuVOvKKWoMBgMAeAnCWwAwRABR6RayofyePiBHvq3/vILIFzICFFiL5IqoMjhZMpuJ5Mws8E9xVJRSZivNYXtUFp2I0kMsmbFB5iNAADibxomW6lI6OZCgRN5Dy+N5fUqIky291Cv4utHUqwkVy/rGG1GeMXUI1P+kQeS3vSCvyOO3xjLTeT0uIUptVeqpQ0xPjM+r6zyMnF7UtrBgtGcJ9VjSsZa7nwLsEOoHMTtO9eYxtMAdY4WneQUHceET/nH41jEkiybEdAJnRwmkFyPYgjwG+EPPtczN6VmzNCPSvNieuoHx0Cwf8IWJMlPBrry3iKJLI7dn50K0oxel2FeXzy05I6/1Vp/YD/s0ERCZ9tSXTfXGLUuR2nuXTZ+062t8Do+T2LEyQWGow4UGfYiTUy5krviLKMo2zO7XQ5FuI0QQdtMuaG1QXahd6kKYagAaehvLxwyHavGmVj0Ct3MjOcU9kWTDxhtL89UBlW5RBhlwAUD5EnuwAA='

// Below-fold imagery
import clinicImg      from '@/assets/Bright Modern Dental Clinic Interior.png'
import whiteSmile     from '@/assets/Bright, Healthy White Smile.png'
import stainedSmile   from '@/assets/Close-Up of a Stained Smile.png'

const trustItems = [
  { icon: MapPin,      title: '2 Clinic Locations',   sub: 'Manacaud & Kamaleshwaram' },
  { icon: Stethoscope, title: '10+ Treatments',       sub: 'Comprehensive dental care' },
  { icon: ScanLine,    title: 'OPG & IOPA Imaging',   sub: 'At Manacaud clinic' },
  { icon: Award,       title: '20+ Years Experience', sub: 'Established 2004' },
]

const steps = [
  { num: '01', title: 'Book a Consultation', desc: 'Call, WhatsApp or use our online form to schedule an appointment at a time that suits you.' },
  { num: '02', title: 'Assessment & Diagnosis', desc: 'Your dentist will evaluate your oral health and discuss your concerns in detail.' },
  { num: '03', title: 'Your Treatment Plan', desc: 'We explain your options clearly so you can make an informed decision about your care.' },
  { num: '04', title: 'Care & Follow-up', desc: 'Your treatment proceeds at your pace. We stay in touch to ensure ongoing comfort.' },
]

const faqs = [
  { q: 'Where are your clinics located?', a: 'We have two clinics — one in Manacaud and one in Kamaleshwaram, both in Thiruvananthapuram, Kerala.' },
  { q: 'How do I book an appointment?', a: 'You can book by calling +91 97474 05236, sending a WhatsApp message, or submitting our online booking form on the Contact page.' },
  { q: 'Do you offer emergency dental care?', a: 'Yes. If you have a dental emergency such as severe pain, swelling or a knocked-out tooth, please call or WhatsApp us immediately and we will assist as quickly as possible.' },
  { q: 'What treatments do you offer?', a: 'We offer a full range of dental care including root canal treatment, implants, clear aligners, teeth whitening, crowns and bridges, braces, and more. Visit our Treatments page for details.' },
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null)
  const [baPos, setBaPos] = useState(50)
  const [heroLoaded, setHeroLoaded] = useState(false)
  const heroRef = useRef(null)
  const heroWrapRef = useRef(null)
  const heroImgRef = useRef(null)

  // Handle images restored from cache before React attached onLoad.
  useEffect(() => {
    if (heroImgRef.current?.complete) setHeroLoaded(true)
  }, [])

  // Subtle hero parallax — the image drifts slower than the page scroll.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ticking = false
    const update = () => {
      ticking = false
      const hero = heroRef.current
      const wrap = heroWrapRef.current
      if (!hero || !wrap) return
      const y = window.scrollY
      if (y > window.innerHeight * 1.2) return
      wrap.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden h-[100svh] min-h-[660px] max-h-[1040px] bg-[#161719]"
        aria-label="Hero"
      >
        {/* Instant blurred preview while the full image streams in */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-cover bg-[position:62%_18%] lg:bg-center blur-2xl scale-110 transition-opacity duration-700 ${
            heroLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ backgroundImage: `url(${HERO_BLUR})` }}
        />
        <div ref={heroWrapRef} className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform">
          <img
            ref={heroImgRef}
            src="/hero-smile.webp"
            srcSet="/hero-smile-sm.webp 960w, /hero-smile.webp 1672w"
            sizes="100vw"
            width="1672"
            height="941"
            alt="Smiling patient at White Dental Clinic"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={() => setHeroLoaded(true)}
            className={`w-full h-full object-cover object-[62%_18%] lg:object-center transition-opacity duration-500 ${
              heroLoaded ? 'opacity-100 hero-zoom' : 'opacity-0'
            }`}
          />
        </div>

        {/* Cinematic scrims */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(12,13,15,0.9)_0%,rgba(12,13,15,0.42)_46%,rgba(12,13,15,0.28)_100%)]"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute inset-0 bg-[linear-gradient(to_right,rgba(12,13,15,0.62)_0%,rgba(12,13,15,0.18)_55%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* Copy */}
        <div className="absolute inset-0 z-10 flex items-end pb-16 sm:pb-20 lg:pb-24">
          <div className="container-x">
            <div className="max-w-[1000px]">
              <span
                className="hero-in eyebrow text-white/60 mb-6 sm:mb-8"
                style={{ '--hd': '0.15s' }}
              >
                White Dental Clinic — Thiruvananthapuram
              </span>
              <AnimatedHeading
                tag="h1"
                text="Your Smile, Our Commitment to Excellence."
                highlight="Commitment"
                immediate
                delay={320}
                className="text-white font-medium leading-[0.98] tracking-[-0.04em] text-[length:clamp(42px,6.6vw,100px)]"
              />
              <div className="hero-in mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7" style={{ '--hd': '0.65s' }}>
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 self-start rounded-full bg-white text-[#1a1b1e] pl-7 pr-2.5 py-2.5 text-[13px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97]"
                >
                  Book an Appointment
                  <span className="w-9 h-9 rounded-full bg-[#1a1b1e] text-white grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </Link>
                <Link
                  to="/treatments"
                  className="link-roll text-[13px] font-semibold text-white/80 hover:text-white self-start"
                >
                  Explore Treatments <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
              <p
                className="hero-in text-white/55 max-w-[460px] leading-[1.75] mt-8 text-[14px] sm:text-[15px]"
                style={{ '--hd': '0.85s' }}
              >
                Professional dental care across two clinics in Manacaud and Kamaleshwaram — thoughtful treatment that puts your comfort and confidence first.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="hidden lg:flex absolute right-8 bottom-8 z-10 flex-col items-center gap-4 text-white/45" aria-hidden="true">
          <span className="text-[10px] tracking-[0.26em] uppercase [writing-mode:vertical-rl]">Scroll</span>
          <span className="scroll-line block w-[1px] h-14 bg-white/40" />
        </div>
        <ArrowDown
          size={16}
          strokeWidth={1.5}
          className="lg:hidden absolute right-5 bottom-6 z-10 text-white/45"
          aria-hidden="true"
        />
      </section>

      {/* ── CLINIC HIGHLIGHTS — floating glass bar below the hero ── */}
      <section className="relative z-20 bg-white pt-7 sm:pt-9 lg:pt-11" aria-label="Clinic highlights">
        <div className="container-x">
          <div className="reveal relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-white/15 bg-[#141518]/80 backdrop-blur-2xl shadow-[0_32px_90px_rgba(10,11,13,0.32),inset_0_1px_0_rgba(255,255,255,0.14)]">
            {/* Top glass sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_140%_at_15%_0%,rgba(255,255,255,0.14)_0%,transparent_55%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />

            <div className="relative grid grid-cols-2 lg:grid-cols-4">
              {trustItems.map((t, i) => (
                <div
                  key={t.title}
                  className={`group flex items-center gap-3.5 sm:gap-4 px-5 sm:px-7 py-6 sm:py-8 border-white/10 transition-colors duration-500 hover:bg-white/[0.05]
                    ${i > 0 ? 'lg:border-l' : ''}
                    ${i % 2 === 1 ? 'border-l' : ''}
                    ${i >= 2 ? 'border-t lg:border-t-0' : ''}`}
                >
                  <div
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border border-white/15 bg-white/[0.08] backdrop-blur-md grid place-items-center flex-shrink-0 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-500 group-hover:bg-white group-hover:text-[#1a1b1e] group-hover:border-white"
                    aria-hidden="true"
                  >
                    <t.icon size={19} strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-serif italic text-[13px] leading-none text-white/35 mb-1.5">
                      ({String(i + 1).padStart(2, '0')})
                    </span>
                    <strong className="block text-[13.5px] sm:text-[15.5px] font-medium tracking-[-0.02em] leading-tight text-white">
                      {t.title}
                    </strong>
                    <small className="block text-[11.5px] sm:text-[12px] text-white/45 mt-1 leading-snug">
                      {t.sub}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────── */}
      <section className="section-py bg-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-[0.92fr_1.08fr] gap-12 lg:gap-24 items-center">

          {/* Image */}
          <div className="relative reveal">
            <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] max-h-[660px] bg-[#f1f0ec]">
              <img
                src={clinicImg}
                alt="White Dental Clinic interior"
                loading="lazy"
                decoding="async"
                className="media-zoom w-full h-full object-cover"
              />
            </div>
            <div className="absolute right-4 bottom-4 sm:-right-5 sm:bottom-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#1a1b1e] text-white flex flex-col items-center justify-center text-center shadow-[0_20px_50px_rgba(20,21,24,0.25)]">
              <span className="text-[9px] tracking-[0.24em] uppercase text-white/50">Since</span>
              <span className="font-serif italic text-[32px] sm:text-[40px] leading-none mt-1">2004</span>
            </div>
            <div className="hidden sm:flex absolute -top-4 -left-4 w-16 h-16 rounded-full border border-[#d6d3cc] bg-white items-center justify-center text-[#1a1b1e]" aria-hidden="true">
              <Plus size={22} strokeWidth={1.25} />
            </div>
          </div>

          {/* Copy */}
          <div>
            <span className="eyebrow mb-6 reveal">About</span>
            <AnimatedHeading
              tag="h2"
              text="At White Dental Clinic, we provide exceptional dental care in a warm, welcoming environment."
              highlight="exceptional"
              className="text-[length:clamp(28px,3.2vw,46px)] leading-[1.14] tracking-[-0.03em] font-medium"
            />
            <p className="reveal mt-6 text-[#63666c] leading-[1.85] text-[14.5px] sm:text-[15px] max-w-[580px]" style={{ '--d': '0.1s' }}>
              We offer top-tier dental care in a welcoming space, using advanced technology for tailored treatments that prioritize your smile.
            </p>
            <p className="reveal mt-4 text-[#63666c] leading-[1.85] text-[14.5px] sm:text-[15px] max-w-[580px]" style={{ '--d': '0.16s' }}>
              From routine dental care to specialised treatments, our team focuses on understanding your needs and guiding you towards suitable options. Because every smile is different, every patient deserves attention that feels personal.
            </p>

            <div className="reveal grid sm:grid-cols-2 gap-x-6 gap-y-0 mt-8 mb-9" style={{ '--d': '0.22s' }}>
              {['Comprehensive Dental Care', 'Modern Treatment Approaches', 'Patient-focused Attention', 'Care for Every Stage of Life'].map(p => (
                <div key={p} className="flex items-center gap-3 py-3 border-b border-[#e4e2dc] text-[13px] font-medium tracking-[-0.01em]">
                  <span className="font-serif italic text-[#b49a72] text-[17px] leading-none" aria-hidden="true">+</span>
                  {p}
                </div>
              ))}
            </div>

            <Link to="/about" className="link-roll reveal text-[13px] font-semibold text-[#1a1b1e]" style={{ '--d': '0.28s' }}>
              Learn About Us <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS — premium floating dark panel ───────────── */}
      <section className="bg-white py-12 sm:py-16 lg:py-20" aria-label="Clinic statistics">
        <div className="container-x">
          <div className="reveal relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/10 bg-[#161719] shadow-[0_44px_110px_-30px_rgba(10,11,13,0.55)]">
            {/* Ambient sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_140%_at_85%_0%,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.02)_42%,transparent_68%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
            {/* Subtle oversized watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-6 -bottom-16 font-serif italic text-[240px] leading-none text-white/[0.035]"
            >
              care
            </span>

            <div className="relative grid grid-cols-2 lg:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`group relative px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 border-white/10 transition-colors duration-500 hover:bg-white/[0.035]
                    ${i > 0 ? 'lg:border-l' : ''}
                    ${i % 2 === 1 ? 'border-l' : ''}
                    ${i >= 2 ? 'border-t lg:border-t-0' : ''}`}
                >
                  <span className="block font-serif italic text-[14px] leading-none text-white/30 mb-5 sm:mb-6">
                    ({String(i + 1).padStart(2, '0')})
                  </span>
                  <CountUp
                    value={s.value}
                    suffix={s.suffix}
                    display={s.display}
                    className="block whitespace-nowrap font-medium tracking-[-0.045em] text-white tabular-nums leading-none"
                    style={{ fontSize: 'clamp(22px, 3vw, 48px)' }}
                  />
                  <span className="flex items-center gap-2.5 mt-5 sm:mt-6">
                    <span className="w-5 h-px bg-white/25 flex-shrink-0" aria-hidden="true" />
                    <span className="block text-[10px] sm:text-[10.5px] tracking-[0.2em] uppercase text-white/45 leading-snug">
                      {s.label}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TREATMENTS SHOWCASE ────────────────────────────── */}
      <TreatmentsShowcase />

      {/* ── WHY US — scroll-driven card deck ───────────────── */}
      <WhyUsStack />

      {/* ── JOURNEY / STEPS ───────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-[660px] reveal">
              <span className="eyebrow mb-5">Your Experience With Us</span>
              <AnimatedHeading
                tag="h2"
                text="Your journey to a healthier smile."
                highlight="smile"
                className="section-heading"
              />
            </div>
            <p className="text-[#63666c] max-w-[320px] leading-[1.8] text-[14px] sm:text-[15px] reveal" style={{ '--d': '0.1s' }}>
              We make the process simple, clear and stress-free from first contact to final treatment.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">
            {steps.map((s, i) => (
              <div key={s.num} className="reveal border-t border-[#1a1b1e]/15 pt-6" style={{ '--d': `${i * 0.08}s` }}>
                <span className="font-serif italic text-[26px] leading-none text-[#8b8e94]">{s.num}</span>
                <h3 className="text-[17px] font-medium tracking-[-0.02em] mt-4 mb-2.5">{s.title}</h3>
                <p className="text-[13.5px] leading-[1.8] text-[#63666c] m-0">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ────────────────────────────────── */}
      <section className="section-py bg-[#f5f4f1]">
        <div className="container-x">
          <div className="text-center reveal">
            <span className="eyebrow justify-center mb-5">Smile Transformations</span>
            <AnimatedHeading
              tag="h2"
              text="See the difference."
              highlight="difference"
              className="section-heading"
            />
            <p className="text-[#63666c] max-w-[520px] mx-auto leading-[1.8] mt-4 text-[14px] sm:text-[15px]">
              Slide to compare before and after treatment results.
            </p>
          </div>
          <div
            className="ba-container max-w-[840px] mx-auto mt-10 sm:mt-14 shadow-[0_30px_80px_rgba(20,21,24,0.12)] reveal"
            style={{ '--p': `${baPos}%`, aspectRatio: '2/1' }}
            aria-label="Before and after smile comparison slider"
          >
            <img
              src={stainedSmile}
              alt="Smile before treatment"
              loading="lazy"
              decoding="async"
              className="ba-layer w-full h-full object-cover"
            />
            <div className="ba-layer ba-after" style={{ clipPath: `inset(0 0 0 ${baPos}%)` }}>
              <img
                src={whiteSmile}
                alt="Smile after treatment"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute left-4 top-4 bg-[rgba(22,23,25,.72)] backdrop-blur-sm text-white text-[10px] font-semibold tracking-[0.18em] uppercase px-3.5 py-2 rounded-full z-10">Before</span>
            <span className="absolute right-4 top-4 bg-[rgba(22,23,25,.72)] backdrop-blur-sm text-white text-[10px] font-semibold tracking-[0.18em] uppercase px-3.5 py-2 rounded-full z-10">After</span>
            <div className="ba-line" style={{ left: `${baPos}%` }}>
              <i className="ba-handle" aria-hidden="true"><MoveHorizontal size={19} strokeWidth={1.5} /></i>
            </div>
            <input
              type="range"
              min="0" max="100"
              value={baPos}
              onChange={e => setBaPos(Number(e.target.value))}
              aria-label="Before/after comparison slider"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize m-0"
            />
          </div>
        </div>
      </section>

      {/* ── REVIEWS ───────────────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="container-x">
          <div className="text-center reveal max-w-[620px] mx-auto mb-10 sm:mb-14">
            <span className="eyebrow justify-center mb-5">Patient Reviews</span>
            <AnimatedHeading
              tag="h2"
              text="What our patients say."
              highlight="say."
              className="section-heading"
            />
          </div>
          <ReviewsCarousel />
          {googleRating != null && googleReviewCount != null && (
            <div className="text-center mt-7">
              <span className="inline-flex items-center gap-2 border border-[#e4e2dc] text-[#1a1b1e] font-medium text-[12px] px-4 py-2.5 rounded-full">
                <Star size={13} fill="#b49a72" strokeWidth={0} aria-hidden="true" />
                {googleRating} Google Rating · {googleReviewCount} Reviews
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ + QUICK CONTACT ───────────────────────────── */}
      <section className="section-py bg-[#f5f4f1]">
        <div className="container-x grid lg:grid-cols-[0.85fr_1.15fr] gap-10 sm:gap-16 items-start">

          {/* Quick contact */}
          <div>
            <span className="eyebrow mb-5 reveal">Quick Contact</span>
            <AnimatedHeading
              tag="h2"
              text="Get in touch."
              highlight="touch."
              className="section-heading"
            />
            <p className="text-[#63666c] leading-[1.8] mt-4 text-[14px] sm:text-[15px] reveal" style={{ '--d': '0.08s' }}>
              Have a question or ready to book? Our team is happy to help you take the first step.
            </p>
            <div className="mt-8 sm:mt-10 p-7 sm:p-9 bg-[#1a1b1e] text-white rounded-[24px] reveal" style={{ '--d': '0.14s' }}>
              <h3 className="text-[19px] font-medium tracking-[-0.02em] mb-4">Contact us directly</h3>
              <div className="grid gap-3.5 text-[14px] text-white/60">
                <a href="tel:+919747405236" className="flex items-start gap-3 hover:text-white transition-colors">
                  <Phone size={16} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-white/40" aria-hidden="true" />
                  +91 97474 05236
                </a>
                <a href="https://wa.me/919747405236" className="flex items-start gap-3 hover:text-white transition-colors">
                  <MessageCircle size={16} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-white/40" aria-hidden="true" />
                  WhatsApp us
                </a>
                <span className="flex items-start gap-3">
                  <MapPin size={16} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-white/40" aria-hidden="true" />
                  Manacaud &amp; Kamaleshwaram, Thiruvananthapuram
                </span>
              </div>
              <Link
                to="/contact"
                className="group mt-6 inline-flex items-center gap-2.5 rounded-full bg-white text-[#1a1b1e] pl-5 pr-1.5 py-1.5 text-[12.5px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97]"
              >
                Book Appointment
                <span className="w-8 h-8 rounded-full bg-[#1a1b1e] text-white grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <span className="eyebrow mb-5 reveal">Common Questions</span>
            <AnimatedHeading
              tag="h2"
              text="FAQs."
              className="section-heading mb-7 sm:mb-9"
            />
            <div className="reveal" style={{ '--d': '0.08s' }}>
              {faqs.map((f, i) => (
                <div key={i} className="border-b border-[#d6d3cc]">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    className="w-full bg-transparent border-0 py-5 sm:py-6 px-0 flex justify-between items-center text-left text-[#1a1b1e] font-medium text-[15px] sm:text-[17px] tracking-[-0.015em] cursor-pointer min-h-[52px] gap-4"
                  >
                    <span>{f.q}</span>
                    <span
                      className={`w-8 h-8 rounded-full border border-[#cfccc4] grid place-items-center flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45 bg-[#1a1b1e] border-[#1a1b1e] text-white' : ''}`}
                      aria-hidden="true"
                    >
                      <Plus size={15} strokeWidth={1.5} />
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="pr-8 pb-6 text-[13.5px] sm:text-[14px] text-[#63666c] leading-[1.85] max-w-[620px]">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────────── */}
      <TeamShowcase />

      <CtaBanner
        title="Experience dental care, redefined."
        subtitle="Take the first step towards a healthier, more confident smile. Schedule your consultation today."
        highlight="redefined."
      />
    </>
  )
}
