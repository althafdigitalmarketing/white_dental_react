import { Link } from 'react-router-dom'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import { Award, HeartHandshake, ShieldCheck, Microscope, Siren, MessageCircleHeart, Check, ArrowRight } from 'lucide-react'
import CtaBanner from '@/components/shared/CtaBanner'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import { Button } from '@/components/ui/button'

// Optimised WebP images for this page
import clinicImg      from '@/assets/about-clinic.webp'
import pediatricImg   from '@/assets/about-pediatric.webp'
import smilingPatient from '@/assets/about-smiling.webp'

const missionCards = [
  { icon: Award, title: 'Excellence in Care', desc: 'We hold ourselves to the highest standards of dental practice — using proven techniques and staying current with advances in the field.' },
  { icon: HeartHandshake, title: 'Compassion First', desc: 'We listen, we understand, and we treat every patient as an individual. Dental anxiety is real, and we work to make every visit calm and reassuring.' },
  { icon: ShieldCheck, title: 'Transparency & Trust', desc: 'We explain your options clearly and honestly, so you can make informed decisions about your dental health with full confidence.' },
]

const whyPoints = [
  { icon: Award, title: 'Quality Dental Care', desc: 'Our dedicated team provides care with attention to your individual needs.' },
  { icon: Microscope, title: 'Modern Treatment Approaches', desc: 'We offer contemporary dental treatment options suited to different oral health concerns.' },
  { icon: Siren, title: 'Emergency Dental Care', desc: 'Contact our clinic for urgent dental concerns and guidance.' },
  { icon: MessageCircleHeart, title: 'Patient-focused Attention', desc: 'We take time to understand your concerns and help you make informed decisions about your dental health.' },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us | White Dental Clinic, Thiruvananthapuram"
        description="Learn about White Dental Clinic — our story, mission and the values behind our gentle, modern dental care in Manacaud and Kamaleshwaram."
        path="/about"
      />
      <PageHero
        title="About White Dental Clinic"
        subtitle="Our story, our mission, and the values that guide every smile we care for."
        breadcrumb="About"
      />

      {/* OUR STORY */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20 lg:pb-24">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Image stack */}
          <div className="relative reveal">
            {/* Mobile: single image */}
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
              <div className="absolute top-6 right-[3%] bg-[#141311] text-white px-5 py-4 rounded-[15px] shadow-[0_22px_70px_rgba(22,63,67,.09)]">
                <b className="block text-[27px] ">Since 2004</b>
                <small className="text-[10px] text-[#adc5bd] tracking-[0.1em]">CARING FOR SMILES</small>
              </div>
            </div>
          </div>

          <div className="reveal">
            <h2 className="leading-[1.1] mb-4 font-semibold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
              More Than Dental Care.<br />A Commitment to Your Smile.
            </h2>
            <p className="text-[#56645f] leading-[1.85] mb-4 text-[14px] sm:text-[15px]">At White Dental Clinic, we believe good dental care begins with understanding people, not just their dental concerns. With a commitment to thoughtful treatment and patient well-being, we aim to make every visit a comfortable and reassuring experience.</p>
            <p className="text-[#56645f] leading-[1.85] mb-6 text-[14px] sm:text-[15px]">From routine dental care to specialised treatments, our team focuses on understanding your needs and guiding you towards suitable treatment options. Because every smile is different, we believe every patient deserves attention that feels personal.</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mb-6 sm:mb-7">
              {['Comprehensive Dental Care', 'Modern Treatment Approaches', 'Patient-focused Attention', 'Care for Every Stage of Life'].map(p => (
                <div key={p} className="flex gap-2 items-start text-[12px] sm:text-[13px] font-bold">
                  <Check size={16} strokeWidth={2.5} className="text-[#1f5f56] flex-shrink-0 mt-0.5" aria-hidden="true" /> {p}
                </div>
              ))}
            </div>
            <Button asChild>
              <Link to="/contact">
                Book a Visit <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f2f6f4]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[620px] mx-auto reveal">
            <h2 className="leading-[1.1] font-semibold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Our Mission &amp; Values</h2>
            <p className="text-[#56645f] leading-[1.8] mt-3 text-[14px] sm:text-[15px]">Everything we do is guided by a commitment to your well-being, your confidence, and your long-term oral health.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 mt-9 sm:mt-11">
            {missionCards.map((m, i) => (
              <div
                key={m.title}
                className="bg-white border border-[#d9e5e0] rounded-[20px] p-6 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <div className="w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-[18px] bg-[#eaf2ef] grid place-items-center mx-auto mb-4 sm:mb-5" aria-hidden="true"><m.icon size={28} strokeWidth={1.75} className="text-[#1f5f56]" /></div>
                <h3 className="text-[17px] sm:text-[19px] font-bold mb-2.5">{m.title}</h3>
                <p className="text-[13px] text-[#56645f] leading-[1.75] m-0">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — modern editorial split */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white overflow-hidden">
        <div className="container-x grid lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-20 items-center">

          {/* Portrait with glass overlays */}
          <div className="relative reveal max-w-[450px] w-full mx-auto lg:mx-0">
            <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] bg-[#eaf2ef]">
              <img
                src={smilingPatient}
                alt="Happy patient at White Dental Clinic"
                loading="lazy"
                decoding="async"
                className="media-zoom w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.5)_0%,transparent_45%)]" aria-hidden="true" />

              {/* Glass icon chip — always legible over the photo */}
              <div
                className="absolute right-5 top-5 w-11 h-11 rounded-full border border-white/20 bg-[#0f1c19]/65 backdrop-blur-md grid place-items-center text-white shadow-[0_8px_24px_rgba(10,11,13,0.25)]"
                aria-hidden="true"
              >
                <Award size={19} strokeWidth={1.5} />
              </div>

              <div className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0f1c19]/70 backdrop-blur-md px-4 py-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-white shadow-[0_8px_24px_rgba(10,11,13,0.22)]">
                <span className="w-1.5 h-1.5 rounded-full bg-white" aria-hidden="true" />
                Patient-first care
              </div>
            </div>
          </div>

          {/* Copy + feature cards */}
          <div>
            <div className="reveal">
              <AnimatedHeading
                tag="h2"
                text="Care That Puts You First."
                highlight="First."
                className="text-[length:clamp(30px,3.8vw,52px)] leading-[1.04] tracking-[-0.035em] font-medium"
              />
              <p className="text-[#56645f] max-w-[560px] leading-[1.85] mt-5 text-[14px] sm:text-[15px]">
                We believe a dental visit should feel reassuring. Our team is committed to quality care, modern treatment options and making your experience as comfortable as possible.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4 mt-7 sm:mt-8">
              {whyPoints.map((item, i) => (
                <div
                  key={item.title}
                  className="reveal group h-full flex flex-col bg-[#f2f6f4] border border-transparent hover:border-[#c9d9d3] rounded-[20px] p-5 sm:p-6 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_44px_rgba(20,21,24,0.07)]"
                  style={{ '--d': `${i * 0.07}s` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#d9e5e0] grid place-items-center transition-all duration-300 group-hover:bg-[#141311] group-hover:border-[#141311]" aria-hidden="true">
                      <item.icon size={19} strokeWidth={1.6} className="text-[#1f5f56] transition-colors duration-300 group-hover:text-white" />
                    </div>
                    <span className="font-serif italic text-[17px] leading-none text-[#5c6a66]">
                      ({String(i + 1).padStart(2, '0')})
                    </span>
                  </div>
                  <h3 className="text-[15.5px] sm:text-[16px] font-medium tracking-[-0.015em] mb-1.5">{item.title}</h3>
                  <p className="text-[13px] text-[#56645f] leading-[1.65] m-0">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS — neat aligned grid */}
      <section className="bg-[#0f1c19] text-white py-12 sm:py-16" aria-label="Clinic statistics">
        <div className="container-x">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10 rounded-[20px] overflow-hidden">
            {[
              ['20+', 'Years of Experience'],
              ['2', 'Clinic Locations'],
              ['OPG & IOPA', 'Imaging at Manacaud'],
              ['10+', 'Treatment Options'],
            ].map(([val, label], i) => {
              const longText = val.length > 4
              return (
                <div
                  key={label}
                  className="reveal bg-[#0f1c19] px-5 sm:px-7 py-6 sm:py-8"
                  style={{ '--d': `${i * 0.07}s` }}
                >
                  <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-white/65 mb-4">
                    ({String(i + 1).padStart(2, '0')})
                  </span>
                  <div className="h-[46px] sm:h-[58px] flex items-center">
                    <b
                      className={`block font-medium leading-none tracking-[-0.04em] text-white whitespace-nowrap ${
                        longText
                          ? 'text-[length:clamp(18px,2.3vw,32px)] tracking-[-0.02em]'
                          : 'text-[length:clamp(32px,3.8vw,54px)]'
                      }`}
                    >
                      {val}
                    </b>
                  </div>
                  <small className="block text-[10px] sm:text-[10.5px] text-white/65 tracking-[0.16em] uppercase mt-3 leading-snug">
                    {label}
                  </small>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to experience the difference?"
        subtitle="Book your appointment today and take the first step toward a healthier, more confident smile."
      />
    </>
  )
}
