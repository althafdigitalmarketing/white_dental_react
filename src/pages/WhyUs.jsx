import { Link } from 'react-router-dom'
import {
  ArrowUpRight, HeartPulse, Award, ScanLine, MessagesSquare, Users, MapPin, Building2,
} from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

// Optimised WebP imagery
import clinicImg      from '@/assets/about-clinic.webp'
import clinicImg2     from '@/assets/treatments/clinic-teal.webp'
import smilingPatient from '@/assets/about-smiling.webp'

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

const stats = [
  ['20+', 'Years of Experience'],
  ['2', 'Clinic Locations'],
  ['10+', 'Treatments Offered'],
  ['OPG & IOPA', 'Imaging Available'],
]

const pad = n => String(n).padStart(2, '0')

function ArrowLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 rounded-full bg-[#037463] text-white pl-6 pr-2 py-2 text-[12.5px] font-semibold transition-all duration-300 hover:bg-[#065F52] hover:scale-[0.97]"
    >
      {children}
      <span className="w-8 h-8 rounded-full bg-white text-[#141311] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </Link>
  )
}

export default function WhyUs() {
  return (
    <>
      <Seo
        title="Why Choose White Dental Clinic | Patient-First Dentistry"
        description="Discover why families across Thiruvananthapuram choose White Dental Clinic — experienced clinicians, modern technology, transparent pricing and two convenient locations."
        path="/why-us"
      />
      <PageHero
        title="Why Choose White Dental"
        subtitle="The qualities that make White Dental Clinic the right choice for your family's dental health."
        breadcrumb="Why Us"
      />

      {/* INTRO — editorial split */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20 lg:pb-24 bg-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-20 items-center">

          {/* Portrait with glass overlays */}
          <div className="relative reveal max-w-[450px] w-full mx-auto lg:mx-0">
            <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] bg-[#E3F2ED]">
              <img
                src={clinicImg}
                alt="White Dental Clinic interior"
                loading="lazy"
                decoding="async"
                className="media-zoom w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.5)_0%,transparent_45%)]" aria-hidden="true" />
              <div
                className="absolute right-5 top-5 w-11 h-11 rounded-full border border-white/20 bg-[#0B2B24]/65 backdrop-blur-md grid place-items-center text-white shadow-[0_8px_24px_rgba(10,11,13,0.25)]"
                aria-hidden="true"
              >
                <Award size={19} strokeWidth={1.5} />
              </div>
              <div className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B2B24]/70 backdrop-blur-md px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-white shadow-[0_8px_24px_rgba(10,11,13,0.22)]">
                <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                20+ years of trusted care
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <div className="reveal">
              <AnimatedHeading
                tag="h2"
                text="Dental care you can count on."
                highlight="count on."
                className="text-[length:clamp(30px,3.8vw,52px)] leading-[1.04] tracking-[-0.035em] font-medium"
              />
              <p className="text-[#4F665F] leading-[1.85] text-[14px] sm:text-[15px] mt-5 mb-4">
                At White Dental Clinic, we've built our reputation on consistent, honest and effective dental care. With two clinic locations in Thiruvananthapuram, our team combines clinical expertise with a genuine commitment to patient comfort.
              </p>
              <p className="text-[#4F665F] leading-[1.85] text-[14px] sm:text-[15px] mb-7">
                We know dental visits can feel daunting. That's why everything about how we work — from how we communicate to how we design our clinics — is aimed at making your experience as smooth and stress-free as possible.
              </p>
            </div>

            <div className="reveal grid sm:grid-cols-2 gap-x-6 gap-y-0 mb-8" style={{ '--d': '0.1s' }}>
              {['Qualified Dental Team', 'Two Clinic Locations', 'Gentle & Caring Approach', 'Emergency Support Available'].map(item => (
                <div key={item} className="flex items-center gap-3 py-3 border-b border-[#CCE3DB] text-[13px] font-medium tracking-[-0.01em]">
                  <span className="font-serif italic text-[#037463] text-[17px] leading-none" aria-hidden="true">+</span>
                  {item}
                </div>
              ))}
            </div>

            <div className="reveal" style={{ '--d': '0.16s' }}>
              <ArrowLink to="/contact">Book a Consultation</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES — 3×2 card grid */}
      <section className="section-py bg-[#F2FAF7]">
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-[620px] reveal">
              <AnimatedHeading
                tag="h2"
                text="Our values in practice."
                highlight="practice."
                className="section-heading"
              />
            </div>
            <p className="text-[#4F665F] max-w-[330px] leading-[1.8] text-[14px] sm:text-[15px] reveal" style={{ '--d': '0.1s' }}>
              These aren't just words on a wall — they're the principles our team applies every single day.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {values.map((item, i) => (
              <div
                key={item.title}
                className="reveal h-full"
                style={{ '--d': `${(i % 3) * 0.08}s` }}
              >
                <div className="group h-full flex flex-col bg-white border border-[#CCE3DB] rounded-[24px] p-6 sm:p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#A6CEC1] hover:shadow-[0_24px_60px_rgba(20,21,24,0.08)]">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-11 h-11 rounded-2xl bg-[#F2FAF7] border border-[#CCE3DB] grid place-items-center transition-all duration-500 group-hover:bg-[#037463] group-hover:border-[#037463]"
                      aria-hidden="true"
                    >
                      <item.icon size={20} strokeWidth={1.5} className="text-[#037463] transition-colors duration-500 group-hover:text-white" />
                    </div>
                    <span className="font-serif italic text-[17px] leading-none text-[#526861]">
                      ({pad(i + 1)})
                    </span>
                  </div>
                  <h3 className="text-[18px] sm:text-[19px] font-medium tracking-[-0.02em] mb-2.5">{item.title}</h3>
                  <p className="text-[13.5px] text-[#4F665F] leading-[1.8] m-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS — neat floating dark panel */}
      <section className="bg-white py-12 sm:py-16" aria-label="Clinic statistics">
        <div className="container-x">
          <div className="reveal relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/10 bg-[#0B2B24] shadow-[0_44px_110px_-30px_rgba(10,11,13,0.55)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_140%_at_85%_0%,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.02)_42%,transparent_68%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-6 -bottom-16 font-serif italic text-[240px] leading-none text-white/[0.035]"
            >
              trust
            </span>

            <div className="relative grid grid-cols-2 lg:grid-cols-4">
              {stats.map(([val, label], i) => {
                const longText = val.length > 4
                return (
                  <div
                    key={label}
                    className={`group relative px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 border-white/10 transition-colors duration-500 hover:bg-white/[0.035]
                      ${i > 0 ? 'lg:border-l' : ''}
                      ${i % 2 === 1 ? 'border-l' : ''}
                      ${i >= 2 ? 'border-t lg:border-t-0' : ''}`}
                  >
                    <span className="block font-serif italic text-[14px] leading-none text-white/65 mb-5 sm:mb-6">
                      ({pad(i + 1)})
                    </span>
                    <div className="h-[42px] sm:h-[52px] flex items-center">
                      <b
                        className={`block font-medium leading-none tracking-[-0.04em] text-white whitespace-nowrap ${
                          longText
                            ? 'text-[length:clamp(18px,2.3vw,32px)] tracking-[-0.02em]'
                            : 'text-[length:clamp(32px,3.6vw,52px)]'
                        }`}
                      >
                        {val}
                      </b>
                    </div>
                    <span className="flex items-center gap-2.5 mt-5 sm:mt-6">
                      <span className="w-5 h-px bg-white/25 flex-shrink-0" aria-hidden="true" />
                      <span className="block text-[10px] sm:text-[10.5px] tracking-[0.2em] uppercase text-white/65 leading-snug">
                        {label}
                      </span>
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* REASONS — editorial numbered list */}
      <section className="section-py bg-[#F2FAF7]">
        <div className="container-x grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28 reveal">
            <AnimatedHeading
              tag="h2"
              text="Reasons patients choose us."
              highlight="choose us."
              className="text-[length:clamp(30px,3.6vw,50px)] leading-[1.05] tracking-[-0.035em] font-medium"
            />
            <p className="text-[#4F665F] leading-[1.8] text-[14px] sm:text-[15px] mt-5 mb-7 max-w-[360px]">
              Thoughtful clinical care, clear communication and a genuinely comfortable experience — every visit, every time.
            </p>
            <div className="hidden lg:block">
              <ArrowLink to="/contact">Book a Consultation</ArrowLink>
            </div>
          </div>

          <div className="border-t border-[#B7D8CD]">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className="reveal group border-b border-[#B7D8CD] py-6 sm:py-7 flex items-start gap-5 sm:gap-8 transition-colors duration-500 hover:bg-white/50"
                style={{ '--d': `${i * 0.05}s` }}
              >
                <span className="font-serif italic text-[20px] sm:text-[24px] leading-none text-[#526861] group-hover:text-[#141311] transition-colors flex-shrink-0 pt-1 w-[38px]">
                  ({pad(i + 1)})
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[18px] sm:text-[22px] leading-[1.2] font-medium tracking-[-0.025em] mb-2 transition-transform duration-500 group-hover:translate-x-1">
                    {r.title}
                  </h3>
                  <p className="text-[13.5px] sm:text-[14px] text-[#4F665F] leading-[1.8] m-0 max-w-[560px]">{r.desc}</p>
                </div>
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="hidden sm:block flex-shrink-0 mt-1.5 text-[#9BC5B7] transition-all duration-300 group-hover:text-[#141311] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            ))}
            <div className="lg:hidden mt-8">
              <ArrowLink to="/contact">Book a Consultation</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="section-py bg-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div>
            <div className="reveal">
              <AnimatedHeading
                tag="h2"
                text="Modern clinics designed around your comfort."
                highlight="comfort."
                className="text-[length:clamp(28px,3.4vw,46px)] leading-[1.06] tracking-[-0.03em] font-medium"
              />
              <p className="text-[#4F665F] leading-[1.85] text-[14px] sm:text-[15px] mt-5 mb-4">
                Our clinics are designed to feel welcoming and calm — a deliberate departure from the clinical anxiety that can come with dental appointments. Clean, modern and well-equipped spaces that reflect the quality of care we provide.
              </p>
              <p className="text-[#4F665F] leading-[1.85] text-[14px] sm:text-[15px] mb-8">
                The Manacaud clinic features OPG and IOPA imaging facilities for comprehensive on-site diagnostics.
              </p>
            </div>
            <div className="reveal" style={{ '--d': '0.1s' }}>
              <ArrowLink to="/contact">Book a Visit</ArrowLink>
            </div>
          </div>

          <div className="relative reveal max-w-[560px] w-full mx-auto lg:mx-0 lg:justify-self-end" style={{ '--d': '0.08s' }}>
            <div className="relative overflow-hidden rounded-[28px] aspect-[4/3] bg-[#E3F2ED] shadow-[0_28px_70px_rgba(20,21,24,0.12)]">
              <img
                src={clinicImg2}
                alt="Modern dental clinic interior"
                loading="lazy"
                decoding="async"
                className="media-zoom w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.45)_0%,transparent_45%)]" aria-hidden="true" />
              <div
                className="absolute right-5 top-5 w-11 h-11 rounded-full border border-white/20 bg-[#0B2B24]/65 backdrop-blur-md grid place-items-center text-white shadow-[0_8px_24px_rgba(10,11,13,0.25)]"
                aria-hidden="true"
              >
                <Building2 size={19} strokeWidth={1.5} />
              </div>
              <div className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B2B24]/70 backdrop-blur-md px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                Manacaud · Kamaleshwaram
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAMILY CARE */}
      <section className="section-py bg-[#F2FAF7] overflow-hidden">
        <div className="container-x grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-20 items-center">
          <div className="relative reveal max-w-[450px] w-full mx-auto lg:mx-0 lg:order-1">
            <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] bg-[#E3F2ED]">
              <img
                src={smilingPatient}
                alt="Smiling patient at White Dental Clinic"
                loading="lazy"
                decoding="async"
                className="media-zoom w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.45)_0%,transparent_45%)]" aria-hidden="true" />
              <div
                className="absolute right-5 top-5 w-11 h-11 rounded-full border border-white/20 bg-[#0B2B24]/65 backdrop-blur-md grid place-items-center text-white shadow-[0_8px_24px_rgba(10,11,13,0.25)]"
                aria-hidden="true"
              >
                <Users size={19} strokeWidth={1.5} />
              </div>
              <div className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B2B24]/70 backdrop-blur-md px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                Care for all ages
              </div>
            </div>
          </div>

          <div className="lg:order-2">
            <div className="reveal">
              <AnimatedHeading
                tag="h2"
                text="Care the whole family can rely on."
                highlight="rely on."
                className="text-[length:clamp(28px,3.4vw,46px)] leading-[1.06] tracking-[-0.03em] font-medium"
              />
              <p className="text-[#4F665F] leading-[1.85] text-[14px] sm:text-[15px] mt-5 mb-4">
                From your child's first dental check-up to restorative care for older family members, our team has the experience and patience to care for patients of all ages.
              </p>
              <p className="text-[#4F665F] leading-[1.85] text-[14px] sm:text-[15px] mb-8">
                We understand that building trust with young patients takes time, and we approach every child's visit with patience, gentleness and a friendly chair-side manner.
              </p>
            </div>
            <div className="reveal" style={{ '--d': '0.1s' }}>
              <ArrowLink to="/contact">Book for Your Family</ArrowLink>
            </div>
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
