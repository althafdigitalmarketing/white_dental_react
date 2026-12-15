import { Link } from 'react-router-dom'
import { ArrowRight, HeartPulse, Award, ScanLine, MessagesSquare, Users, MapPin, Check, Building2 } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'
import { Button } from '@/components/ui/button'

import clinicImg      from '@/assets/Bright Modern Dental Clinic Interior.png'
import clinicImg2     from '@/assets/Modern Teal Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'

const values = [
  { icon: HeartPulse, title: 'Patient-First Philosophy', desc: 'Every decision we make centres on your comfort, your concerns and your long-term oral health.' },
  { icon: Award, title: 'Clinical Excellence', desc: 'Our dentists are qualified and experienced professionals committed to high standards in every procedure.' },
  { icon: ScanLine, title: 'Modern Technology', desc: 'From digital X-rays to OPG imaging, we use contemporary tools to support accurate diagnosis and treatment.' },
  { icon: MessagesSquare, title: 'Honest Communication', desc: 'We explain your diagnosis and treatment options clearly so you can make decisions with confidence.' },
  { icon: Users, title: 'Care for All Ages', desc: 'From young children to seniors, our team is experienced in providing appropriate care at every life stage.' },
  { icon: MapPin, title: 'Two Convenient Locations', desc: "With clinics in Manacaud and Kamaleshwaram, we're accessible to more people across Thiruvananthapuram." },
]

const reasons = [
  { title: 'Experienced Clinical Team', desc: 'Over two decades of combined dental experience across general and specialist dentistry.' },
  { title: 'Personalised Treatment Plans', desc: 'Every patient receives a plan tailored to their individual needs, not a one-size-fits-all approach.' },
  { title: 'OPG & IOPA Imaging On-Site', desc: 'Advanced diagnostic imaging available at our Manacaud clinic for accurate assessments.' },
  { title: 'Emergency Dental Support', desc: 'Urgent dental concerns are handled with priority — just call or WhatsApp us.' },
  { title: 'Transparent Pricing', desc: 'We discuss treatment costs upfront so there are no surprises along the way.' },
  { title: 'Child-Friendly Environment', desc: 'We take extra care with younger patients to ensure their visits are calm and positive.' },
]

export default function WhyUs() {
  return (
    <>
      <PageHero
        title="Why Choose White Dental"
        subtitle="The qualities that make White Dental Clinic the right choice for your family's dental health."
        breadcrumb="Why Us"
      />

      {/* Intro split */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Image with badge */}
          <div className="relative reveal">
            {/* Mobile: simple image */}
            <div className="md:hidden rounded-[18px] overflow-hidden shadow-[0_12px_40px_rgba(22,63,67,.09)]" style={{ height: '240px' }}>
              <img
                src={clinicImg}
                alt="White Dental Clinic"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Desktop: image + floating badge */}
            <div className="hidden md:block" style={{ height: '500px' }}>
              <div className="absolute inset-0 mr-8 rounded-[20px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)]">
                <img
                  src={clinicImg}
                  alt="White Dental Clinic"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-7 -left-4 bg-white rounded-[16px] p-4 shadow-[0_12px_36px_rgba(21,63,67,.12)] flex items-center gap-3 z-10">
                <div className="w-[42px] h-[42px] rounded-[12px] bg-[#eaf4f1] grid place-items-center flex-shrink-0" aria-hidden="true"><Award size={20} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <div>
                  <strong className="block text-[14px] font-[Manrope] font-extrabold">20+ Years</strong>
                  <span className="text-[11px] text-[#829091]">Of trusted dental care</span>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal">
            <span className="eyebrow">OUR COMMITMENT</span>
            <h2 className="leading-[1.1] mt-4 mb-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Dental care you can count on.</h2>
            <p className="text-[#718082] leading-[1.85] text-[14px] sm:text-[15px] mb-4">At White Dental Clinic, we've built our reputation on consistent, honest and effective dental care. With two clinic locations in Thiruvananthapuram, our team combines clinical expertise with a genuine commitment to patient comfort.</p>
            <p className="text-[#718082] leading-[1.85] text-[14px] sm:text-[15px] mb-6">We know dental visits can feel daunting. That's why everything about how we work — from how we communicate to how we design our clinics — is aimed at making your experience as smooth and stress-free as possible.</p>
            <div className="grid grid-cols-2 gap-3 mb-6 sm:mb-7">
              {['Qualified Dental Team', 'Two Clinic Locations', 'Gentle & Caring Approach', 'Emergency Support Available'].map(item => (
                <div key={item} className="flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold">
                  <Check size={16} strokeWidth={2.5} className="text-[#236b68] flex-shrink-0" aria-hidden="true" /> {item}
                </div>
              ))}
            </div>
            <Button asChild>
              <Link to="/contact">
                Book a Consultation <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="max-w-[520px] mb-10 sm:mb-12 reveal">
            <span className="eyebrow">WHAT SETS US APART</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Our values in practice.</h2>
            <p className="text-[#718082] leading-[1.8] mt-3 text-[14px] sm:text-[15px]">These aren't just words on a wall — they're the principles our team applies every single day.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {values.map((item, i) => (
              <div
                key={item.title}
                className="bg-white border border-[#dfe9e6] rounded-[20px] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_44px_rgba(21,63,67,.08)] reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <div className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] rounded-[14px] sm:rounded-[16px] bg-[#eaf4f1] grid place-items-center mb-4 sm:mb-5" aria-hidden="true"><item.icon size={28} strokeWidth={1.75} className="text-[#236b68]" /></div>
                <h3 className="text-[17px] sm:text-[18px] font-bold mb-2">{item.title}</h3>
                <p className="text-[13px] text-[#778586] leading-[1.72] m-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#153f43] py-12 sm:py-14" aria-label="Clinic statistics">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 text-center">
          {[['20+', 'Years of Experience'], ['2', 'Clinic Locations'], ['10+', 'Treatments Offered'], ['OPG', 'Imaging Available']].map(([val, label], i) => (
            <div key={label} className="md:border-r md:border-white/10 md:last:border-r-0 px-3 sm:px-5 reveal" style={{ '--d': `${i * 0.09}s` }}>
              <b className="block font-[Manrope] font-extrabold text-[#a5cbc3] mb-2" style={{ fontSize: 'clamp(32px, 4.5vw, 54px)' }}>{val}</b>
              <small className="text-[#b7ccca] text-[11px] tracking-[0.08em] uppercase leading-tight block">{label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Reasons grid */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[520px] mx-auto mb-10 sm:mb-12 reveal">
            <span className="eyebrow justify-center">THE DETAIL</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Reasons patients choose us.</h2>
          </div>
          {/* Mobile: simple list; md+: bordered grid */}
          <div className="hidden md:grid md:grid-cols-2 border border-[#dfe9e6] rounded-[22px] overflow-hidden">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className={`flex gap-5 p-7 border-b border-[#dfe9e6] hover:bg-[#f4f8f7] transition-colors reveal
                  ${i % 2 === 0 ? 'md:border-r' : ''}
                  ${i >= reasons.length - 2 ? 'border-b-0' : ''}
                `}
                style={{ '--d': `${i * 0.07}s` }}
              >
                <span className="font-[Manrope] text-[26px] font-extrabold text-[#d4e8e4] flex-shrink-0 leading-none pt-0.5 min-w-[32px]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="text-[15px] font-[Manrope] font-bold mb-1.5">{r.title}</h4>
                  <p className="text-[13px] text-[#788687] leading-[1.65] m-0">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Mobile version */}
          <div className="grid gap-3 md:hidden">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className="flex gap-4 p-5 bg-[#f4f8f7] rounded-[16px] reveal"
                style={{ '--d': `${i * 0.07}s` }}
              >
                <span className="font-[Manrope] text-[22px] font-extrabold text-[#b5d4ce] flex-shrink-0 leading-none pt-0.5 min-w-[28px]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h4 className="text-[14px] font-[Manrope] font-bold mb-1">{r.title}</h4>
                  <p className="text-[13px] text-[#788687] leading-[1.65] m-0">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split section — facilities */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="reveal">
            <span className="inline-flex items-center gap-1.5 bg-[#eaf4f1] text-[#236b68] text-[11px] font-bold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-full mb-4"><Building2 size={13} strokeWidth={1.75} aria-hidden="true" /> OUR FACILITIES</span>
            <h2 className="leading-[1.1] mb-4 font-[Manrope] font-bold" style={{ fontSize: 'clamp(24px, 3.2vw, 38px)' }}>Modern clinics designed around your comfort.</h2>
            <p className="text-[#718082] leading-[1.82] text-[14px] sm:text-[15px] mb-3">Our clinics are designed to feel welcoming and calm — a deliberate departure from the clinical anxiety that can come with dental appointments. Clean, modern and well-equipped spaces that reflect the quality of care we provide.</p>
            <p className="text-[#718082] leading-[1.82] text-[14px] sm:text-[15px] mb-6">The Manacaud clinic features OPG and IOPA imaging facilities for comprehensive on-site diagnostics.</p>
            <Button asChild>
              <Link to="/contact">
                Book a Visit <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal" style={{ height: 'clamp(220px, 30vw, 420px)' }}>
            <img
              src={clinicImg2}
              alt="Modern dental clinic interior"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Split section — family care */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)] order-2 md:order-1 reveal" style={{ height: 'clamp(220px, 30vw, 420px)' }}>
            <img
              src={smilingPatient}
              alt="Smiling patient"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2 reveal">
            <span className="inline-flex items-center gap-1.5 bg-[#eaf4f1] text-[#236b68] text-[11px] font-bold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-full mb-4"><Users size={13} strokeWidth={1.75} aria-hidden="true" /> FAMILY CARE</span>
            <h2 className="leading-[1.1] mb-4 font-[Manrope] font-bold" style={{ fontSize: 'clamp(24px, 3.2vw, 38px)' }}>Care the whole family can rely on.</h2>
            <p className="text-[#718082] leading-[1.82] text-[14px] sm:text-[15px] mb-3">From your child's first dental check-up to restorative care for older family members, our team has the experience and patience to care for patients of all ages.</p>
            <p className="text-[#718082] leading-[1.82] text-[14px] sm:text-[15px] mb-6">We understand that building trust with young patients takes time, and we approach every child's visit with patience, gentleness and a friendly chair-side manner.</p>
            <Button asChild>
              <Link to="/contact">
                Book for Your Family <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Experience the White Dental difference."
        subtitle="Book your appointment and discover what genuinely patient-focused dental care feels like."
      />
    </>
  )
}
