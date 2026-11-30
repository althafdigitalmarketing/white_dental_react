import { useState } from 'react'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'

import clinicImg from '@/assets/Bright Modern Dental Clinic Interior.png'
import clinicImg2 from '@/assets/Modern Teal Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'
import pediatricImg from '@/assets/Gentle Pediatric Dental Examination.png'
import whiteSmile from '@/assets/Bright, Healthy White Smile.png'
import stainedSmile from '@/assets/Close-Up of a Stained Smile.png'

const clinicPhotos = [
  { src: clinicImg, alt: 'Bright modern dental clinic interior', span: 'row-span-2' },
  { src: clinicImg2, alt: 'Modern teal dental clinic interior' },
  { src: pediatricImg, alt: 'Dental care in progress', span: 'row-span-2' },
  { src: smilingPatient, alt: 'Smiling patient' },
]

const smilePhotos = [
  { src: smilingPatient, alt: 'Smiling patient after dental treatment' },
  { src: whiteSmile, alt: 'Bright healthy white smile' },
  { src: pediatricImg, alt: 'Gentle dental care' },
]

export default function Gallery() {
  const [baPos, setBaPos] = useState(50)

  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="A glimpse into our clinic and the smiles we help create."
        breadcrumb="Gallery"
      />

      {/* Clinic Photos */}
      <section className="py-24">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="reveal">
            <span className="eyebrow">INSIDE OUR CLINIC</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">A Space Designed for Comfort.</h2>
            <p className="text-[#718082] max-w-[570px] leading-[1.8] mt-3">Take a closer look at our clinic, treatment spaces and the facilities designed to support your dental care.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[220px] gap-4 mt-9">
            {clinicPhotos.map((p, i) => (
              <figure
                key={i}
                className={`m-0 rounded-[18px] overflow-hidden bg-[#e3efec] reveal ${p.span || ''}`}
                style={{ '--d': `${i * 0.09}s` }}
              >
                <img src={p.src} alt={p.alt} className="w-full h-full object-cover transition-transform duration-[800ms] hover:scale-105" />
              </figure>
            ))}
            <figure className="m-0 rounded-[18px] overflow-hidden bg-gradient-to-br from-[#d6ede9] to-[#eaf4f1] grid place-items-center text-center p-4 reveal">
              <div>
                <div className="text-4xl mb-2.5">🦷</div>
                <span className="text-xs font-bold text-[#236b68]">Waiting Area</span>
              </div>
            </figure>
            <figure className="m-0 rounded-[18px] overflow-hidden bg-gradient-to-br from-[#d6ede9] to-[#eaf4f1] grid place-items-center text-center p-4 reveal">
              <div>
                <div className="text-4xl mb-2.5">🏥</div>
                <span className="text-xs font-bold text-[#236b68]">Treatment Room</span>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center reveal">
            <span className="eyebrow justify-center">SMILE TRANSFORMATIONS</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">Before &amp; After.</h2>
            <p className="text-[#718082] max-w-[570px] mx-auto leading-[1.8] mt-3">Slide to compare before and after treatment results from our patients.</p>
          </div>
          <div
            className="relative max-w-[820px] mx-auto mt-12 aspect-[2/1] rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(22,63,67,.09)] select-none reveal"
          >
            <img src={stainedSmile} alt="Before treatment" className="absolute inset-0 w-full h-full object-cover" />
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 0 0 ${baPos}%)` }}
            >
              <img src={whiteSmile} alt="After treatment" className="w-full h-full object-cover" />
            </div>
            <span className="absolute left-3.5 top-3.5 bg-[rgba(21,63,67,.85)] text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10">Before</span>
            <span className="absolute right-3.5 top-3.5 bg-[rgba(21,63,67,.85)] text-white text-[11px] font-bold px-3 py-1.5 rounded-full z-10">After</span>
            <div
              className="absolute top-0 bottom-0 w-[3px] bg-white pointer-events-none z-10"
              style={{ left: `${baPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white text-[#236b68] grid place-items-center shadow-[0_6px_20px_rgba(0,0,0,.2)] text-sm font-bold">⇔</div>
            </div>
            <input
              type="range"
              min="0" max="100"
              value={baPos}
              onChange={e => setBaPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize m-0 z-20"
            />
          </div>
        </div>
      </section>

      {/* Patient Smiles */}
      <section className="py-24">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="reveal">
            <span className="eyebrow">HAPPY PATIENTS</span>
            <h2 className="text-[clamp(32px,4vw,52px)] leading-[1.1] mt-4 font-[Manrope] font-extrabold">Patient smiles.</h2>
            <p className="text-[#718082] max-w-[570px] leading-[1.8] mt-3">Confident, healthy smiles — the result of treatment plans tailored to each individual.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mt-9">
            {smilePhotos.map((p, i) => (
              <div
                key={i}
                className="rounded-[18px] overflow-hidden h-[260px] bg-[#e3efec] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <img src={p.src} alt={p.alt} className="w-full h-full object-cover transition-transform duration-[800ms] hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Your best smile is waiting."
        subtitle="Let our team create a treatment plan designed just for you."
        btnLabel="Book a Consultation →"
      />
    </>
  )
}
