import { Link } from 'react-router-dom'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'
import { Button } from '@/components/ui/button'

import clinicImg from '@/assets/Bright Modern Dental Clinic Interior.png'
import pediatricImg from '@/assets/Gentle Pediatric Dental Examination.png'
import smilingPatient from '@/assets/smiling patient.png'

const missionCards = [
  { icon: '🏅', title: 'Excellence in Care', desc: 'We hold ourselves to the highest standards of dental practice — using proven techniques and staying current with advances in the field.' },
  { icon: '❤️', title: 'Compassion First', desc: 'We listen, we understand, and we treat every patient as an individual. Dental anxiety is real, and we work to make every visit calm and reassuring.' },
  { icon: '🤝', title: 'Transparency & Trust', desc: 'We explain your options clearly and honestly, so you can make informed decisions about your dental health with full confidence.' },
]

const whyPoints = [
  { icon: '🏅', title: 'Quality Dental Care', desc: 'Our dedicated team provides care with attention to your individual needs.' },
  { icon: '🔬', title: 'Modern Treatment Approaches', desc: 'We offer contemporary dental treatment options suited to different oral health concerns.' },
  { icon: '🚨', title: 'Emergency Dental Care', desc: 'Contact our clinic for urgent dental concerns and guidance.' },
  { icon: '💬', title: 'Patient-focused Attention', desc: 'We take time to understand your concerns and help you make informed decisions about your dental health.' },
]

export default function About() {
  return (
    <>
      <PageHero
        title="About White Dental Clinic"
        subtitle="Our story, our mission, and the values that guide every smile we care for."
        breadcrumb="About"
      />

      {/* OUR STORY */}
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
            <Button asChild><Link to="/contact">Book a Visit →</Link></Button>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[620px] mx-auto reveal">
            <span className="eyebrow justify-center">WHAT WE STAND FOR</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">Our Mission &amp; Values</h2>
            <p className="text-[#718082] leading-[1.8] mt-3">Everything we do is guided by a commitment to your well-being, your confidence, and your long-term oral health.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-11">
            {missionCards.map((m, i) => (
              <div
                key={m.title}
                className="bg-white border border-[#dfe9e6] rounded-[20px] p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <div className="w-[60px] h-[60px] rounded-[18px] bg-[#eaf4f1] grid place-items-center text-[26px] mx-auto mb-5">{m.icon}</div>
                <h3 className="text-[19px] font-bold mb-3">{m.title}</h3>
                <p className="text-[13px] text-[#778586] leading-[1.75] m-0">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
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
              {whyPoints.map(({ icon, title, desc }) => (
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

      {/* STATS */}
      <section className="bg-[#153f43] text-white py-12">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          {[['20+', 'Years of Experience'], ['2', 'Clinic Locations'], ['OPG & IOPA', 'Imaging at Manacaud'], ['10+', 'Treatment Options']].map(([val, label]) => (
            <div key={label} className="reveal">
              <b className="block font-[Manrope] text-[clamp(34px,4vw,50px)] font-extrabold text-[#a5cbc3]">{val}</b>
              <small className="text-[#b7ccca] text-xs tracking-[0.08em] uppercase">{label}</small>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM TEASER */}
      <section className="py-24 bg-[#f7f9f8]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <span className="eyebrow">THE PEOPLE BEHIND YOUR SMILE</span>
              <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">Meet our doctors.</h2>
              <p className="text-[#718082] max-w-[570px] leading-[1.8] mt-2">Our team of qualified dental professionals is here to guide you every step of the way.</p>
            </div>
            <Button variant="ghost" asChild><Link to="/team">Meet the Full Team →</Link></Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Dr. [Name]', role: 'BDS, MDS (Oral Medicine & Radiology) · Oral Diagnosis & Comprehensive Dental Care' },
              { name: 'Dr. [Name]', role: 'BDS, MDS (Orthodontics) · Braces & Clear Aligners' },
              { name: 'Dr. [Name]', role: 'BDS, MDS (Oral & Maxillofacial Surgery) · Implants & Surgical Care' },
            ].map((d, i) => (
              <div key={i} className="bg-white rounded-[20px] overflow-hidden border border-[#dfe9e6] reveal" style={{ '--d': `${i * 0.09}s` }}>
                <div className="h-[300px] bg-[#eaf4f1] grid place-items-center text-center p-4">
                  <div>
                    <div className="text-4xl mb-3">👨‍⚕️</div>
                    <span className="text-xs font-bold text-[#236b68]">Doctor photo — 800×800</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-[19px] font-bold mb-1.5">{d.name}</h3>
                  <p className="text-[#758586] text-[13px] m-0">{d.role}</p>
                </div>
              </div>
            ))}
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
