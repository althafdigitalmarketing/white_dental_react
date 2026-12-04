import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Stethoscope, ScanLine, Award, Star, Microscope, Siren, MessageCircleHeart, Phone, MessageCircle, MoveHorizontal, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CtaBanner from '@/components/shared/CtaBanner'
import TreatmentsShowcase from '@/components/sections/TreatmentsShowcase'
import ReviewsCarousel from '@/components/ui/ReviewsCarousel'
import CountUp from '@/components/ui/CountUp'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import { googleRating, googleReviewCount } from '@/data/site'
import { stats } from '@/data/stats'

// Hero images — eagerly imported (above the fold)
import smilingPatient from '@/assets/smiling patient.png'
import clinicImg      from '@/assets/Gentle Pediatric Dental Examination.png'
import clinicImg2     from '@/assets/Bright Modern Dental Clinic Interior.png'

// Below-fold images — eagerly imported but rendered with loading="lazy"
import pediatricImg from '@/assets/Gentle Pediatric Dental Examination.png'
import whiteSmile   from '@/assets/Bright, Healthy White Smile.png'
import stainedSmile from '@/assets/Close-Up of a Stained Smile.png'

const heroSlides = [
  {
    img: smilingPatient,
    eyebrow: 'White Dental Clinic · Thiruvananthapuram',
    heading: 'Modern Dentistry.\nThoughtful Care.',
    sub: 'Two locations in Manacaud and Kamaleshwaram — bringing professional dental care closer to you.',
    eager: true,
  },
  {
    img: clinicImg,
    eyebrow: 'Your Smile, Our Priority',
    heading: 'A Healthier Smile\nStarts Here.',
    sub: 'From routine check-ups to specialist treatments — experienced care with a gentle, patient-focused approach.',
    eager: false,
  },
  {
    img: clinicImg2,
    eyebrow: 'State-of-the-Art Facility',
    heading: 'Comfortable Care\nIn a Modern Space.',
    sub: 'Our clinics are designed to put you at ease — welcoming, clean and equipped with contemporary dental technology.',
    eager: false,
  },
]

const trustItems = [
  { icon: MapPin,      title: '2 Clinic Locations',   sub: 'Manacaud & Kamaleshwaram' },
  { icon: Stethoscope, title: '10+ Treatments',      sub: 'Comprehensive dental care' },
  { icon: ScanLine,    title: 'OPG & IOPA Imaging',  sub: 'At Manacaud clinic' },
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
  const [slide, setSlide]       = useState(0)
  const [openFaq, setOpenFaq]   = useState(null)
  const [baPos, setBaPos]       = useState(50)
  const autoRef = useRef(null)
  const stripRef = useRef(null)

  const startAuto = () => {
    clearInterval(autoRef.current)
    autoRef.current = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5000)
  }

  useEffect(() => {
    startAuto()
    return () => clearInterval(autoRef.current)
  }, [])

  // Safety net for the trust strip. Its cards rely on the shared .reveal
  // IntersectionObserver in Layout.jsx to gain .visible; if that observer
  // never fires (element outside its threshold, script hiccup) the section
  // would keep its height but show as blank white space. Force them visible
  // shortly after mount so no card can ever stay at opacity 0.
  useEffect(() => {
    const el = stripRef.current
    if (!el) return
    const t = setTimeout(() => {
      el.querySelectorAll('.reveal').forEach(node => node.classList.add('visible'))
    }, 1200)
    return () => clearTimeout(t)
  }, [])

  const goTo = (i) => { setSlide(i); startAuto() }
  const prev = () => goTo((slide - 1 + heroSlides.length) % heroSlides.length)
  const next = () => goTo((slide + 1) % heroSlides.length)

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ height: 'clamp(520px, 92vh, 860px)' }}
        aria-label="Hero slideshow"
      >
        {heroSlides.map((s, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
            aria-hidden={i !== slide}
            className={`absolute inset-0 transition-opacity duration-[1100ms] ease-in-out ${i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <img
              src={s.img}
              alt=""
              loading={s.eager ? 'eager' : 'lazy'}
              decoding={s.eager ? 'sync' : 'async'}
              fetchpriority={s.eager ? 'high' : 'low'}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[7000ms] ease-in-out ${i === slide ? 'scale-100' : 'scale-105'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,30,28,.75)] via-[rgba(10,30,28,.45)] to-transparent" />
          </div>
        ))}

        {/* Copy */}
        <div className="absolute inset-0 flex items-center z-10 pt-[96px] sm:pt-[112px]">
          <div className="w-[min(1160px,92%)] mx-auto px-0">
            <div className="max-w-[760px]">
              <span className="block text-[11px] tracking-[0.2em] uppercase font-bold text-white/75 mb-4 sm:mb-5">
                {heroSlides[slide].eyebrow}
              </span>
              <h1 className="font-[Manrope] leading-[1.05] font-extrabold text-white mb-4 sm:mb-5 whitespace-pre-line max-w-[720px]"
                style={{ fontSize: 'clamp(38px, 5vw, 68px)' }}>
                {heroSlides[slide].heading}
              </h1>
              <p className="text-white/82 leading-[1.75] max-w-[460px] mb-7 sm:mb-8"
                style={{ fontSize: 'clamp(14px, 1.4vw, 17px)' }}>
                {heroSlides[slide].sub}
              </p>
              <Button variant="on-image" size="default" asChild className="min-h-[44px]">
                <Link to="/contact">
                  Book an Appointment <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/18 backdrop-blur-[8px] border border-white/25 text-white grid place-items-center hover:bg-white/32 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/18 backdrop-blur-[8px] border border-white/25 text-white grid place-items-center hover:bg-white/32 transition-colors"
        >
          <ChevronRight size={18} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 sm:bottom-7 left-1/2 -translate-x-1/2 flex gap-2.5 z-10" role="tablist" aria-label="Slides">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === slide}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={`w-2 h-2 rounded-full border-0 cursor-pointer transition-all duration-300 min-w-[8px] min-h-[8px] ${i === slide ? 'bg-white scale-125' : 'bg-white/40'}`}
            />
          ))}
        </div>
      </section>

      {/* ── TRUST STRIP ───────────────────────────────────── */}
      <section ref={stripRef} className="relative z-20 -mt-10 pb-6 sm:pb-7" aria-label="Clinic highlights">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustItems.map((t, i) => (
            <div key={i} className="reveal h-full" style={{ '--d': `${i * 0.09}s` }}>
              {/* Card styling + hover lift live on this inner wrapper so they
                  can't fight the reveal's opacity/transform on the outer element. */}
              <div className="h-full flex items-center gap-3 bg-white border border-[#dfe9e6] rounded-[20px] px-[22px] py-5 shadow-[0_10px_30px_rgba(26,70,72,0.08)] transition-all duration-[250ms] ease-out hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(26,70,72,0.16)] hover:border-[rgba(35,107,104,0.35)]">
                <div className="w-10 h-10 sm:w-11 sm:h-11 grid place-items-center bg-[#eaf4f1] rounded-[14px] flex-shrink-0" aria-hidden="true"><t.icon size={24} strokeWidth={1.75} className="text-[#153f43]" /></div>
                <div>
                  <strong className="block text-[12px] sm:text-[13px] leading-tight">{t.title}</strong>
                  <small className="block text-[10px] sm:text-[11px] text-[#5f7172] mt-0.5">{t.sub}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Image stack — mobile: simple single image */}
          <div className="relative reveal">
            {/* Mobile: simple image */}
            <div className="md:hidden rounded-[16px] overflow-hidden shadow-[0_12px_40px_rgba(22,63,67,.09)]" style={{ height: '240px' }}>
              <img
                src={clinicImg}
                alt="White Dental Clinic interior"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Desktop: stacked layout */}
            <div className="hidden md:block" style={{ height: '500px' }}>
              <div className="absolute left-0 top-0 w-[83%] h-[88%] rounded-[18px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)]">
                <img
                  src={clinicImg}
                  alt="White Dental Clinic interior"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-0 w-[43%] h-[45%] rounded-[18px] border-[10px] border-white overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)]">
                <img
                  src={pediatricImg}
                  alt="Gentle dental care"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-6 right-[3%] bg-[#153f43] text-white px-5 py-4 rounded-[15px] shadow-[0_22px_70px_rgba(22,63,67,.09)]">
                <b className="block text-[27px] font-[Manrope]">Since 2004</b>
                <small className="text-[10px] text-[#c8dad7] tracking-[0.1em]">CARING FOR SMILES</small>
              </div>
            </div>
          </div>

          <div className="reveal">
            <span className="eyebrow">GET TO KNOW US</span>
            <h2 className="leading-[1.1] mt-4 mb-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
              More Than Dental Care.<br />A Commitment to Your Smile.
            </h2>
            <p className="text-[#718082] leading-[1.85] mb-4 text-[14px] sm:text-[15px]">At White Dental Clinic, we believe good dental care begins with understanding people, not just their dental concerns. With a commitment to thoughtful treatment and patient well-being, we aim to make every visit a comfortable and reassuring experience.</p>
            <p className="text-[#718082] leading-[1.85] mb-6 text-[14px] sm:text-[15px]">From routine dental care to specialised treatments, our team focuses on understanding your needs and guiding you towards suitable treatment options. Because every smile is different, we believe every patient deserves attention that feels personal.</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mb-6 sm:mb-7">
              {['Comprehensive Dental Care', 'Modern Treatment Approaches', 'Patient-focused Attention', 'Care for Every Stage of Life'].map(p => (
                <div key={p} className="flex gap-2 items-start text-[12px] sm:text-[13px] font-bold">
                  <Check size={16} strokeWidth={2.5} className="text-[#236b68] flex-shrink-0 mt-0.5" aria-hidden="true" /> {p}
                </div>
              ))}
            </div>
            <Button asChild>
              <Link to="/about">
                Learn About Us <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────── */}
      <section className="bg-[#153f43] text-white py-10 sm:py-12" aria-label="Clinic statistics">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {stats.map(s => (
            <div key={s.label} className="reveal">
              <CountUp
                value={s.value}
                suffix={s.suffix}
                display={s.display}
                className="block font-[Manrope] font-extrabold text-[#a5cbc3] tabular-nums"
                style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}
              />
              <small className="text-[#b7ccca] text-[11px] tracking-[0.07em] uppercase leading-tight block mt-1">{s.label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* ── TREATMENTS SHOWCASE ────────────────────────────── */}
      <TreatmentsShowcase />

      {/* ── WHY US ────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image — hidden on small mobile, shown md+ */}
          <div className="hidden md:block rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal" style={{ height: '480px' }}>
            <img
              src={smilingPatient}
              alt="Happy patient at White Dental Clinic"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="reveal">
            <span className="eyebrow">THE WHITE DENTAL DIFFERENCE</span>
            <AnimatedHeading
              tag="h2"
              text="Care That Puts You First."
              highlight="First"
              className="leading-[1.1] mt-4 mb-4 font-[Manrope] font-extrabold section-heading"
            />
            <p className="text-[#718082] max-w-[570px] leading-[1.8] mb-6 sm:mb-7 text-[14px] sm:text-[15px]">We believe a dental visit should feel reassuring. Our team is committed to quality care, modern treatment options and making your experience as comfortable as possible.</p>
            <div className="grid gap-4 sm:gap-5">
              {[
                { icon: Award, title: 'Quality Dental Care', desc: 'Our dedicated team provides care with attention to your individual needs.' },
                { icon: Microscope, title: 'Modern Treatment Approaches', desc: 'We offer contemporary dental treatment options suited to different oral health concerns.' },
                { icon: Siren, title: 'Emergency Dental Care', desc: 'Contact our clinic for urgent dental concerns and guidance.' },
                { icon: MessageCircleHeart, title: 'Patient-focused Attention', desc: 'We take time to understand your concerns and help you make informed decisions.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-3.5 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-[14px] sm:rounded-[15px] bg-[#eaf4f1] grid place-items-center" aria-hidden="true">
                    <item.icon size={24} strokeWidth={1.75} className="text-[#153f43]" />
                  </div>
                  <div>
                    <h3 className="text-[15px] sm:text-[16px] font-bold mb-1">{item.title}</h3>
                    <p className="text-[13px] text-[#788687] leading-[1.65] m-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── JOURNEY / STEPS ───────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#153f43] text-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="max-w-[520px] reveal">
            <span className="eyebrow" style={{ color: '#a5cbc3' }}>YOUR EXPERIENCE WITH US</span>
            <AnimatedHeading
              tag="h2"
              text="Your journey to a healthier smile."
              highlight="smile"
              gradient
              className="leading-[1.1] mt-4 mb-3 font-[Manrope] font-extrabold section-heading"
            />
            <p className="text-[#b7ccca] leading-[1.8] text-[14px] sm:text-[15px]">We make the process simple, clear and stress-free from first contact to final treatment.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 sm:mt-12">
            {steps.map((s, i) => (
              <div key={s.num} className="reveal" style={{ '--d': `${i * 0.09}s` }}>
                {/* Hover lift lives on this inner wrapper so it can't fight
                    the reveal's transform on the outer element. */}
                <div className="h-full border border-[rgba(165,203,195,0.30)] hover:border-[rgba(165,203,195,0.55)] rounded-[18px] p-5 sm:p-6 transition-all duration-300 ease-out hover:-translate-y-1">
                  <span className="font-[Manrope] text-[34px] sm:text-[37px] font-extrabold text-[#a5cbc3]">{s.num}</span>
                  <h3 className="text-[16px] sm:text-[17px] font-bold mt-4 mb-2">{s.title}</h3>
                  <p className="text-[13px] leading-[1.7] text-[#b7ccca] m-0">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ────────────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center reveal">
            <span className="eyebrow justify-center">SMILE TRANSFORMATIONS</span>
            <AnimatedHeading
              tag="h2"
              text="See the difference."
              highlight="difference"
              className="leading-[1.1] mt-4 font-[Manrope] font-extrabold section-heading"
            />
            <p className="text-[#718082] max-w-[570px] mx-auto leading-[1.8] mt-3 text-[14px] sm:text-[15px]">Slide to compare before and after treatment results.</p>
          </div>
          <div
            className="ba-container relative max-w-[760px] mx-auto mt-8 sm:mt-12 shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal"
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
            <span className="absolute left-3.5 top-3.5 bg-[rgba(21,63,67,.85)] text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10">Before</span>
            <span className="absolute right-3.5 top-3.5 bg-[rgba(21,63,67,.85)] text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10">After</span>
            <div className="ba-line" style={{ left: `${baPos}%` }}>
              <i className="ba-handle" aria-hidden="true"><MoveHorizontal size={20} strokeWidth={1.75} /></i>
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
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center reveal">
            <span className="eyebrow justify-center">PATIENT REVIEWS</span>
            <AnimatedHeading
              tag="h2"
              text="What our patients say."
              highlight="patients"
              className="leading-[1.1] mt-4 font-[Manrope] font-extrabold section-heading"
            />
          </div>
          <div className="mt-8 sm:mt-10">
            <ReviewsCarousel />
          </div>
          {googleRating != null && googleReviewCount != null && (
            <div className="text-center mt-5">
              <span className="inline-flex items-center gap-2 bg-[#eaf4f1] text-[#236b68] font-bold text-[13px] px-4 py-2.5 rounded-full">
                <Star size={14} fill="#c39a52" strokeWidth={0} aria-hidden="true" />
                {googleRating} Google Rating · {googleReviewCount} Reviews
              </span>
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ + QUICK CONTACT ───────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-[.85fr_1.15fr] gap-10 sm:gap-16 items-start">

          {/* Quick contact */}
          <div>
            <span className="eyebrow">QUICK CONTACT</span>
            <AnimatedHeading
              tag="h2"
              text="Get in touch."
              highlight="touch"
              className="leading-[1.1] mt-4 font-[Manrope] font-extrabold section-heading"
            />
            <p className="text-[#718082] leading-[1.8] mt-3 text-[14px] sm:text-[15px]">Have a question or ready to book? Our team is happy to help you take the first step.</p>
            <div className="mt-7 sm:mt-9 p-5 sm:p-6 bg-[#153f43] text-white rounded-[18px]">
              <h3 className="text-lg font-bold mb-3">Contact us directly</h3>
              <p className="text-[#c0d3d1] text-sm leading-[1.7]">
                <Phone size={18} strokeWidth={1.75} className="inline-block align-[-0.15em] text-[#a5cbc3] mr-1.5" aria-hidden="true" /><a href="tel:+919747405236" className="text-white hover:text-[#a5cbc3]">+91 97474 05236</a><br />
                <MessageCircle size={18} strokeWidth={1.75} className="inline-block align-[-0.15em] text-[#a5cbc3] mr-1.5" aria-hidden="true" /><a href="https://wa.me/919747405236" className="text-white hover:text-[#a5cbc3]">WhatsApp us</a><br />
                <MapPin size={18} strokeWidth={1.75} className="inline-block align-[-0.15em] text-[#a5cbc3] mr-1.5" aria-hidden="true" />Manacaud & Kamaleshwaram, Thiruvananthapuram
              </p>
              <Button variant="on-image" size="sm" asChild className="mt-4 min-h-[44px]">
                <Link to="/contact">
                  Book Appointment <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <span className="eyebrow">COMMON QUESTIONS</span>
            <AnimatedHeading
              tag="h2"
              text="FAQs."
              className="leading-[1.1] mt-4 mb-6 sm:mb-7 font-[Manrope] font-extrabold section-heading"
            />
            <div>
              {faqs.map((f, i) => (
                <div key={i} className="border border-[#dfe9e6] bg-white rounded-[14px] overflow-hidden mb-2.5">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    className="w-full bg-transparent border-0 px-4 sm:px-5 py-4 sm:py-5 flex justify-between items-center text-left text-[#153f43] font-bold text-[13px] sm:text-sm cursor-pointer min-h-[52px] gap-3"
                  >
                    <span>{f.q}</span>
                    <span className={`text-xl text-[#236b68] transition-transform duration-200 flex-shrink-0 ${openFaq === i ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                  </button>
                  {openFaq === i && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm text-[#687a7b] leading-[1.8]">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to book your appointment?"
        subtitle="Take the first step towards a healthier, more confident smile today."
        headingClassName="section-heading"
      />
    </>
  )
}
