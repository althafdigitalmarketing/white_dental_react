import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import CtaBanner from '@/components/shared/CtaBanner'
import rootcanal from '@/assets/treatments/rootcanal.jpg'
import clinicImg from '@/assets/Gentle Pediatric Dental Examination.png'
import clinicImg2 from '@/assets/Bright Modern Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'
import pediatricImg from '@/assets/Gentle Pediatric Dental Examination.png'
import whiteSmile from '@/assets/Bright, Healthy White Smile.png'
import stainedSmile from '@/assets/Close-Up of a Stained Smile.png'

const heroSlides = [
  {
    img: smilingPatient,
    eyebrow: 'White Dental Clinic · Thiruvananthapuram',
    heading: 'Modern Dentistry.\nThoughtful Care.',
    sub: 'Two locations in Manacaud and Kamaleshwaram — bringing professional dental care closer to you.',
  },
  {
    img: clinicImg,
    eyebrow: 'Your Smile, Our Priority',
    heading: 'A Healthier Smile\nStarts Here.',
    sub: 'From routine check-ups to specialist treatments — experienced care with a gentle, patient-focused approach.',
  },
  {
    img: clinicImg2,
    eyebrow: 'State-of-the-Art Facility',
    heading: 'Comfortable Care\nIn a Modern Space.',
    sub: 'Our clinics are designed to put you at ease — welcoming, clean and equipped with contemporary dental technology.',
  },
]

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
    text: "The team at White Dental made me feel completely comfortable. I had been putting off my root canal for months - wish I'd come sooner.",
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
  const [slide, setSlide] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)
  const [baPos, setBaPos] = useState(50)
  const autoRef = useRef(null)

  const startAuto = () => {
    clearInterval(autoRef.current)
    autoRef.current = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5000)
  }

  useEffect(() => {
    startAuto()
    return () => clearInterval(autoRef.current)
  }, [])

  const goTo = (i) => { setSlide(i); startAuto() }
  const prev = () => goTo((slide - 1 + heroSlides.length) % heroSlides.length)
  const next = () => goTo((slide + 1) % heroSlides.length)

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden h-[92vh] min-h-[560px] max-h-[860px]">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-[1100ms] ease-in-out ${i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <img
              src={s.img}
              alt={s.heading}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[7000ms] ease-in-out ${i === slide ? 'scale-100' : 'scale-105'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,30,28,.72)] via-[rgba(10,30,28,.45)] to-transparent" />
          </div>
        ))}

        {/* Copy */}
        <div className="absolute inset-0 flex items-center z-10">
          <div className="w-[min(1160px,92%)] mx-auto">
            <div className="max-w-[580px]">
              <span className="block text-[11px] tracking-[0.22em] uppercase font-bold text-white/75 mb-5">
                {heroSlides[slide].eyebrow}
              </span>
              <h1 className="font-[Manrope] text-[clamp(42px,5.8vw,80px)] leading-[1.04] font-extrabold text-white mb-5 tracking-[-0.03em] whitespace-pre-line">
                {heroSlides[slide].heading}
              </h1>
              <p className="text-white/82 text-[clamp(14px,1.4vw,17px)] leading-[1.75] max-w-[460px] mb-8">
                {heroSlides[slide].sub}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 bg-white text-[#153f43] rounded-full px-7 py-3.5 font-extrabold text-[13px] tracking-[0.06em] uppercase hover:bg-[#e8f5f2] hover:-translate-y-0.5 transition-all"
              >
                Book an Appointment <ArrowRight size={16} />
              </Link>
              <p className="mt-5 text-xs text-white/55 italic">
                Two locations · Manacaud & Kamaleshwaram, Thiruvananthapuram
              </p>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button onClick={prev} className="absolute left-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/18 backdrop-blur-[8px] border border-white/25 text-white grid place-items-center hover:bg-white/32 transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button onClick={next} className="absolute right-5 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/18 backdrop-blur-[8px] border border-white/25 text-white grid place-items-center hover:bg-white/32 transition-colors">
          <ChevronRight size={20} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2 h-2 rounded-full border-0 cursor-pointer transition-all duration-300 ${i === slide ? 'bg-white scale-125' : 'bg-white/40'}`}
            />
          ))}
        </div>

        {/* Counter */}
        <span className="absolute bottom-8 right-8 z-10 text-white/55 text-xs font-bold tracking-[0.1em]">
          {String(slide + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
        </span>
      </section>

      {/* TRUST STRIP */}
      <section className="py-7 border-b border-[#dfe9e6]">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {trustItems.map((t, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-11 h-11 grid place-items-center bg-[#eaf4f1] rounded-[14px] text-lg flex-shrink-0">{t.icon}</div>
              <div>
                <strong className="block text-[13px]">{t.title}</strong>
                <small className="block text-[11px] text-[#829091] mt-0.5">{t.sub}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] reveal">
            <div className="absolute left-0 top-0 w-[83%] h-[88%] rounded-[18px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)]">
              <img src={clinicImg} alt="White Dental Clinic interior" className="w-full h-full object-cover" />
            </div>
            <div className="absolute right-0 bottom-0 w-[43%] h-[45%] rounded-[18px] border-[10px] border-white overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)]">
              <img src={pediatricImg} alt="Gentle dental care" className="w-full h-full object-cover" />
            </div>
            <div className="absolute top-6 right-[3%] bg-[#153f43] text-white px-5 py-4.5 rounded-[15px] shadow-[0_22px_70px_rgba(22,63,67,.09)]">
              <b className="block text-[27px] font-[Manrope]">Since 2004</b>
              <small className="text-[10px] text-[#c8dad7] tracking-[0.1em]">CARING FOR SMILES</small>
            </div>
          </div>
          <div className="reveal">
            <span className="eyebrow">GET TO KNOW US</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 mb-4 font-[Manrope] font-extrabold">More Than Dental Care.<br />A Commitment to Your Smile.</h2>
            <p className="text-[#718082] leading-[1.85] mb-4">At White Dental Clinic, we believe good dental care begins with understanding people, not just their dental concerns. With a commitment to thoughtful treatment and patient well-being, we aim to make every visit a comfortable and reassuring experience.</p>
            <p className="text-[#718082] leading-[1.85] mb-6">From routine dental care to specialised treatments, our team focuses on understanding your needs and guiding you towards suitable treatment options. Because every smile is different, we believe every patient deserves attention that feels personal.</p>
            <div className="grid grid-cols-2 gap-3.5 mb-7">
              {['Comprehensive Dental Care', 'Modern Treatment Approaches', 'Patient-focused Attention', 'Care for Every Stage of Life'].map(p => (
                <div key={p} className="flex gap-2.5 items-start text-[13px] font-bold">
                  <span className="text-[#236b68] font-black">✓</span> {p}
                </div>
              ))}
            </div>
            <Button asChild><Link to="/about">Learn About Us ↗</Link></Button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#153f43] text-white py-12">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[['20+', 'Years of Experience'], ['2', 'Clinic Locations'], ['OPG & IOPA', 'Imaging at Manacaud'], ['10+', 'Treatment Options']].map(([val, label]) => (
            <div key={label} className="reveal">
              <b className="block font-[Manrope] text-[clamp(34px,4vw,50px)] font-extrabold text-[#a5cbc3]">{val}</b>
              <small className="text-[#b7ccca] text-[12px] tracking-[0.08em] uppercase">{label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* TREATMENTS */}
      <section className="py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">Our Treatments.</h2>
              <p className="text-[#718082] max-w-[570px] leading-[1.8] mt-2">Every smile has different needs. Explore our comprehensive range of dental treatments.</p>
            </div>
            <Button variant="ghost" asChild><Link to="/treatments">View All Treatments →</Link></Button>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {treatments.map((t, i) => (
              <Card key={t.title} className="reveal group transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(26,70,72,.08)]" style={{ '--d': `${i * 0.09}s` }}>
                <div className="h-[215px] overflow-hidden bg-[#e3efec]">
                  <img src={t.img} alt={t.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-[Manrope] font-bold mb-2.5">{t.title}</h3>
                  <p className="text-[13px] text-[#778586] leading-[1.7] mb-4">{t.desc}</p>
                  <Link
                    to="/treatments"
                    className="text-xs font-extrabold text-[#236b68] inline-flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Learn more <ArrowRight size={12} />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="h-[480px] rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal">
            <img src={smilingPatient} alt="Happy patient at White Dental Clinic" className="w-full h-full object-cover" />
          </div>
          <div className="reveal">
            <span className="eyebrow">THE WHITE DENTAL DIFFERENCE</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 mb-4 font-[Manrope] font-extrabold">Care That Puts You First.</h2>
            <p className="text-[#718082] max-w-[570px] leading-[1.8] mb-7">We believe a dental visit should feel reassuring. Our team is committed to quality care, modern treatment options and making your experience as comfortable as possible.</p>
            <div className="grid gap-5">
              {[
                { icon: '🏅', title: 'Quality Dental Care', desc: 'Our dedicated team provides care with attention to your individual needs.' },
                { icon: '🔬', title: 'Modern Treatment Approaches', desc: 'We offer contemporary dental treatment options suited to different oral health concerns.' },
                { icon: '🚨', title: 'Emergency Dental Care', desc: 'Contact our clinic for urgent dental concerns and guidance.' },
                { icon: '💬', title: 'Patient-focused Attention', desc: 'We take time to understand your concerns and help you make informed decisions.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-12 h-12 flex-shrink-0 rounded-[15px] bg-[#eaf4f1] grid place-items-center text-xl">{icon}</div>
                  <div>
                    <h3 className="text-[16px] font-bold mb-1.5">{title}</h3>
                    <p className="text-[13px] text-[#788687] leading-[1.65] m-0">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JOURNEY / STEPS */}
      <section className="py-24 bg-[#153f43] text-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="max-w-[520px] reveal">
            <span className="eyebrow" style={{ color: '#a5cbc3' }}>YOUR EXPERIENCE WITH US</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 mb-3 font-[Manrope] font-extrabold">Your journey to a healthier smile.</h2>
            <p className="text-[#b7ccca] leading-[1.8]">We make the process simple, clear and stress-free from first contact to final treatment.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4.5 mt-12">
            {steps.map((s, i) => (
              <div key={s.num} className="border border-white/14 p-6 rounded-[18px] reveal" style={{ '--d': `${i * 0.09}s` }}>
                <span className="font-[Manrope] text-[37px] font-extrabold text-[#79aaa0]">{s.num}</span>
                <h3 className="text-[17px] font-bold mt-4.5 mb-2.5">{s.title}</h3>
                <p className="text-[13px] leading-[1.7] text-[#b7ccca] m-0">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center reveal">
            <span className="eyebrow justify-center">SMILE TRANSFORMATIONS</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">See the difference.</h2>
            <p className="text-[#718082] max-w-[570px] mx-auto leading-[1.8] mt-3">Slide to compare before and after treatment results.</p>
          </div>
          <div
            className="ba-container relative max-w-[760px] mx-auto mt-12 aspect-[2/1] shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal"
            style={{ '--p': `${baPos}%` }}
          >
            <img src={stainedSmile} alt="Before treatment" className="ba-layer w-full h-full object-cover" />
            <div className="ba-layer ba-after" style={{ clipPath: `inset(0 0 0 ${baPos}%)` }}>
              <img src={whiteSmile} alt="After treatment" className="w-full h-full object-cover" />
            </div>
            <span className="absolute left-3.5 top-3.5 bg-[rgba(21,63,67,.85)] text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10">Before</span>
            <span className="absolute right-3.5 top-3.5 bg-[rgba(21,63,67,.85)] text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10">After</span>
            <div className="ba-line" style={{ left: `${baPos}%` }}>
              <i className="ba-handle">⇔</i>
            </div>
            <input
              type="range"
              min="0" max="100"
              value={baPos}
              onChange={e => setBaPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize m-0"
            />
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center reveal">
            <span className="eyebrow justify-center">PATIENT REVIEWS</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">What our patients say.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {reviews.map((r, i) => (
              <div key={i} className="border border-[#dfe9e6] rounded-[18px] p-7 bg-white reveal" style={{ '--d': `${i * 0.09}s` }}>
                <div className="text-[#c39a52] tracking-[2px]">{'★'.repeat(r.stars)}</div>
                <p className="text-[#687a7b] leading-[1.8] text-sm mt-3">{r.text}</p>
                <h4 className="text-[13px] font-bold mt-4.5 mb-0">{r.name}</h4>
                <small className="text-[#98a4a4]">{r.location}</small>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <span className="inline-block bg-[#eaf4f1] text-[#236b68] font-bold text-[13px] px-4 py-2.5 rounded-full">
              ⭐ 4.9 Google Rating · 100+ Reviews
            </span>
          </div>
        </div>
      </section>

      {/* FAQ + QUICK CONTACT */}
      <section className="py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-[.85fr_1.15fr] gap-16 items-start">
          <div>
            <span className="eyebrow">QUICK CONTACT</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">Get in touch.</h2>
            <p className="text-[#718082] leading-[1.8] mt-3">Have a question or ready to book? Our team is happy to help you take the first step.</p>
            <div className="mt-9 p-6 bg-[#153f43] text-white rounded-[18px]">
              <h3 className="text-lg font-bold mb-3">Contact us directly</h3>
              <p className="text-[#c0d3d1] text-sm leading-[1.7]">
                📞 <a href="tel:+919747405236" className="text-white hover:text-[#a5cbc3]">+91 97474 05236</a><br />
                💬 <a href="https://wa.me/919747405236" className="text-white hover:text-[#a5cbc3]">WhatsApp us</a><br />
                📍 Manacaud & Kamaleshwaram, Thiruvananthapuram
              </p>
              <Button variant="white" size="sm" asChild className="mt-4">
                <Link to="/contact">Book Appointment →</Link>
              </Button>
            </div>
          </div>
          <div>
            <span className="eyebrow">COMMON QUESTIONS</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 mb-7 font-[Manrope] font-extrabold">FAQs.</h2>
            <div>
              {faqs.map((f, i) => (
                <div key={i} className="border border-[#dfe9e6] bg-white rounded-[14px] overflow-hidden mb-2.5">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full bg-transparent border-0 px-5 py-5 flex justify-between items-center text-left text-[#153f43] font-bold text-sm cursor-pointer"
                  >
                    {f.q}
                    <span className={`text-xl text-[#236b68] transition-transform duration-200 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-sm text-[#687a7b] leading-[1.8]">{f.a}</div>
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
