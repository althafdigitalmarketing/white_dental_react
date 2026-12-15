import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import CtaBanner from '@/components/shared/CtaBanner'
import HeroCanvas from '@/components/shared/HeroCanvas'
import ArcList from '@/components/shared/ArcList'

// Below-fold images — rendered with loading="lazy"
import clinicImg      from '@/assets/Gentle Pediatric Dental Examination.png'
import clinicImg2     from '@/assets/Bright Modern Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'
import rootcanal      from '@/assets/treatments/rootcanal.jpg'
import pediatricImg   from '@/assets/Gentle Pediatric Dental Examination.png'
import whiteSmile     from '@/assets/Bright, Healthy White Smile.png'
import stainedSmile   from '@/assets/Close-Up of a Stained Smile.png'

const trustItems = [
  { icon: '🏥', title: '2 Clinic Locations', sub: 'Manacaud & Kamaleshwaram' },
  { icon: '🦷', title: '10+ Treatments', sub: 'Comprehensive dental care' },
  { icon: '📸', title: 'OPG & IOPA Imaging', sub: 'At Manacaud clinic' },
  { icon: '🌟', title: '20+ Years Experience', sub: 'Established 2004' },
]

const treatments = [
  { title: 'Root Canal Treatment', desc: 'Preserve your natural tooth by treating deep decay or infection with modern endodontic care.', img: rootcanal },
  { title: 'Dental Implants', desc: 'A long-term solution for replacing missing teeth that restores natural function and appearance.', img: clinicImg2 },
  { title: 'Clear Aligners', desc: 'Discreet, removable trays that gradually straighten your teeth with minimal impact on daily life.', img: smilingPatient },
  { title: 'Teeth Whitening', desc: 'Professional whitening to address discolouration and brighten the appearance of your smile.', img: whiteSmile },
  { title: 'Crowns & Bridges', desc: 'Restorative options to protect damaged teeth or fill the gap left by a missing tooth.', img: pediatricImg },
  { title: 'Braces & Orthodontics', desc: 'Correct misaligned teeth and bite issues with braces suited to children, teens and adults.', img: clinicImg },
]

const reviews = [
  {
    stars: 5,
    text: "The team at White Dental made me feel completely comfortable. I had been putting off my root canal for months — wish I'd come sooner.",
    name: 'Priya R.',
    location: 'Manacaud',
  },
  {
    stars: 5,
    text: "Excellent service and very professional staff. The clinic is clean and modern. Dr. Fayaz took the time to explain my treatment options clearly.",
    name: 'Arun K.',
    location: 'Kamaleshwaram',
  },
  {
    stars: 5,
    text: "My daughter was terrified of dentists. The team here was incredibly patient and gentle with her. She actually enjoyed the visit!",
    name: 'Sindhu M.',
    location: 'Thiruvananthapuram',
  },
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
  const [baPos, setBaPos]     = useState(50)

  return (
    <>
      {/* ── HERO — scroll-driven frame sequence ───────────── */}
      <HeroCanvas />

      {/* ── TRUST STRIP ───────────────────────────────────── */}
      <section className="py-6 sm:py-7 border-b border-[#dfe9e6]" aria-label="Clinic highlights">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {trustItems.map((t, i) => (
            <div key={i} className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 grid place-items-center bg-[#eaf4f1] rounded-[14px] text-base sm:text-lg flex-shrink-0" aria-hidden="true">{t.icon}</div>
              <div>
                <strong className="block text-[12px] sm:text-[13px] leading-tight">{t.title}</strong>
                <small className="block text-[10px] sm:text-[11px] text-[#829091] mt-0.5">{t.sub}</small>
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
                  <span className="text-[#236b68] font-black mt-0.5" aria-hidden="true">✓</span> {p}
                </div>
              ))}
            </div>
            <Button asChild><Link to="/about">Learn About Us ↗</Link></Button>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────── */}
      <section className="bg-[#153f43] text-white py-10 sm:py-12" aria-label="Clinic statistics">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[['20+', 'Years of Experience'], ['2', 'Clinic Locations'], ['OPG & IOPA', 'Imaging at Manacaud'], ['10+', 'Treatment Options']].map(([val, label]) => (
            <div key={label} className="reveal">
              <b className="block font-[Manrope] font-extrabold text-[#a5cbc3]" style={{ fontSize: 'clamp(28px, 4vw, 50px)' }}>{val}</b>
              <small className="text-[#b7ccca] text-[11px] tracking-[0.07em] uppercase leading-tight block mt-1">{label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* ── TREATMENTS (auto-advancing) ───────────────────── */}
      <section
        className="relative overflow-hidden py-14 sm:py-20 lg:py-24 bg-gradient-to-br from-[#236b68] to-[#153f43] text-white"
        aria-label="Our treatments"
      >
        {/* ambient glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#2f8a84]/25 blur-[130px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#c6a66b]/12 blur-[130px]" aria-hidden="true" />

        <div className="relative w-[min(1160px,92%)] mx-auto">
          <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10 flex-wrap reveal">
            <div>
              <span className="eyebrow" style={{ color: '#a5cbc3' }}>WHAT WE OFFER</span>
              <h2 className="leading-[1.1] mt-3 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Our Treatments.</h2>
              <p className="text-[#b7ccca] max-w-[570px] leading-[1.8] mt-2 text-[14px] sm:text-[15px]">Every smile has different needs. Explore our comprehensive range of dental treatments.</p>
            </div>
            <Button variant="outline-white" asChild className="min-h-[46px]"><Link to="/treatments">View All →</Link></Button>
          </div>

          <ArcList items={treatments} to="/treatments" interval={3} />

          <p className="hidden md:block text-center text-[#a5cbc3] text-[12px] mt-8 tracking-[0.08em] uppercase">
            
          </p>
        </div>
      </section>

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
            <h2 className="leading-[1.1] mt-4 mb-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Care That Puts You First.</h2>
            <p className="text-[#718082] max-w-[570px] leading-[1.8] mb-6 sm:mb-7 text-[14px] sm:text-[15px]">We believe a dental visit should feel reassuring. Our team is committed to quality care, modern treatment options and making your experience as comfortable as possible.</p>
            <div className="grid gap-4 sm:gap-5">
              {[
                { icon: '🏅', title: 'Quality Dental Care', desc: 'Our dedicated team provides care with attention to your individual needs.' },
                { icon: '🔬', title: 'Modern Treatment Approaches', desc: 'We offer contemporary dental treatment options suited to different oral health concerns.' },
                { icon: '🚨', title: 'Emergency Dental Care', desc: 'Contact our clinic for urgent dental concerns and guidance.' },
                { icon: '💬', title: 'Patient-focused Attention', desc: 'We take time to understand your concerns and help you make informed decisions.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-3.5 sm:gap-4">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 rounded-[14px] sm:rounded-[15px] bg-[#eaf4f1] grid place-items-center text-lg sm:text-xl" aria-hidden="true">{icon}</div>
                  <div>
                    <h3 className="text-[15px] sm:text-[16px] font-bold mb-1">{title}</h3>
                    <p className="text-[13px] text-[#788687] leading-[1.65] m-0">{desc}</p>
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
            <h2 className="leading-[1.1] mt-4 mb-3 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Your journey to a healthier smile.</h2>
            <p className="text-[#b7ccca] leading-[1.8] text-[14px] sm:text-[15px]">We make the process simple, clear and stress-free from first contact to final treatment.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 sm:mt-12">
            {steps.map((s, i) => (
              <div key={s.num} className="border border-white/14 p-5 sm:p-6 rounded-[18px] reveal" style={{ '--d': `${i * 0.09}s` }}>
                <span className="font-[Manrope] text-[34px] sm:text-[37px] font-extrabold text-[#79aaa0]">{s.num}</span>
                <h3 className="text-[16px] sm:text-[17px] font-bold mt-4 mb-2">{s.title}</h3>
                <p className="text-[13px] leading-[1.7] text-[#b7ccca] m-0">{s.desc}</p>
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
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>See the difference.</h2>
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
              <i className="ba-handle" aria-hidden="true">⇔</i>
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
            <span className="justify-center">PATIENT REVIEWS</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>What our patients say.</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 mt-8 sm:mt-10">
            {reviews.map((r, i) => (
              <article key={i} className="border border-[#dfe9e6] rounded-[18px] p-5 sm:p-7 bg-white reveal" style={{ '--d': `${i * 0.09}s` }}>
                <div className="text-[#c39a52] tracking-[2px]" aria-label={`${r.stars} stars`}>{'★'.repeat(r.stars)}</div>
                <p className="text-[#687a7b] leading-[1.8] text-sm mt-3">{r.text}</p>
                <h4 className="text-[13px] font-bold mt-4 mb-0">{r.name}</h4>
                <small className="text-[#98a4a4]">{r.location}</small>
              </article>
            ))}
          </div>
          <div className="text-center mt-5">
            <span className="inline-block bg-[#eaf4f1] text-[#236b68] font-bold text-[13px] px-4 py-2.5 rounded-full">
              ⭐ 4.9 Google Rating · 100+ Reviews
            </span>
          </div>
        </div>
      </section>

      {/* ── FAQ + QUICK CONTACT ───────────────────────────── */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-[.85fr_1.15fr] gap-10 sm:gap-16 items-start">

          {/* Quick contact */}
          <div>
            <span className="eyebrow">QUICK CONTACT</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Get in touch.</h2>
            <p className="text-[#718082] leading-[1.8] mt-3 text-[14px] sm:text-[15px]">Have a question or ready to book? Our team is happy to help you take the first step.</p>
            <div className="mt-7 sm:mt-9 p-5 sm:p-6 bg-[#153f43] text-white rounded-[18px]">
              <h3 className="text-lg font-bold mb-3">Contact us directly</h3>
              <p className="text-[#c0d3d1] text-sm leading-[1.7]">
                📞 <a href="tel:+919747405236" className="text-white hover:text-[#a5cbc3]">+91 97474 05236</a><br />
                💬 <a href="https://wa.me/919747405236" className="text-white hover:text-[#a5cbc3]">WhatsApp us</a><br />
                📍 Manacaud & Kamaleshwaram, Thiruvananthapuram
              </p>
              <Button variant="white" size="sm" asChild className="mt-4 min-h-[44px]">
                <Link to="/contact">Book Appointment →</Link>
              </Button>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <span className="eyebrow">COMMON QUESTIONS</span>
            <h2 className="leading-[1.1] mt-4 mb-6 sm:mb-7 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>FAQs.</h2>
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
      />
    </>
  )
}
