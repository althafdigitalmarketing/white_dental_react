import { Armchair, Stethoscope } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'

import clinicImg      from '@/assets/Bright Modern Dental Clinic Interior.png'
import clinicImg2     from '@/assets/Modern Teal Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'
import pediatricImg   from '@/assets/Gentle Pediatric Dental Examination.png'

const clinicPhotos = [
  { src: clinicImg,      alt: 'Bright modern dental clinic interior', span: 'row-span-2' },
  { src: clinicImg2,     alt: 'Modern teal dental clinic interior' },
  { src: pediatricImg,   alt: 'Dental care in progress', span: 'row-span-2' },
  { src: smilingPatient, alt: 'Smiling patient' },
]

export default function Gallery() {
  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="A glimpse into our clinic and the smiles we help create."
        breadcrumb="Gallery"
      />

      {/* Clinic Photos */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 bg-white">
        <div className="container-x">
          <div className="reveal max-w-[640px]">
            <span className="eyebrow mb-5">Inside Our Clinic</span>
            <h2 className="leading-[1.05] tracking-[-0.03em] font-medium" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              A Space Designed for <span className="font-serif italic font-normal">Comfort.</span>
            </h2>
            <p className="text-[#63666c] max-w-[570px] leading-[1.8] mt-4 text-[14px] sm:text-[15px]">
              Take a closer look at our clinic, treatment spaces and the facilities designed to support your dental care.
            </p>
          </div>

          {/* Desktop mosaic */}
          <div
            className="hidden sm:grid grid-cols-2 md:grid-cols-3 gap-4 mt-9"
            style={{ gridAutoRows: '220px' }}
            aria-label="Clinic photo gallery"
          >
            {clinicPhotos.map((p, i) => (
              <figure
                key={i}
                className={`m-0 rounded-[20px] overflow-hidden bg-[#f1f0ec] reveal ${p.span || ''}`}
                style={{ '--d': `${i * 0.09}s` }}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-[900ms] ease-out hover:scale-105"
                />
              </figure>
            ))}
            <figure className="m-0 rounded-[20px] overflow-hidden bg-gradient-to-br from-[#e6e4de] to-[#f5f4f1] grid place-items-center text-center p-4 reveal">
              <div>
                <div className="mb-2.5" aria-hidden="true"><Armchair size={34} strokeWidth={1.5} className="text-[#33353a]" /></div>
                <span className="text-xs font-semibold text-[#33353a]">Waiting Area</span>
              </div>
            </figure>
            <figure className="m-0 rounded-[20px] overflow-hidden bg-gradient-to-br from-[#e6e4de] to-[#f5f4f1] grid place-items-center text-center p-4 reveal">
              <div>
                <div className="mb-2.5" aria-hidden="true"><Stethoscope size={34} strokeWidth={1.5} className="text-[#33353a]" /></div>
                <span className="text-xs font-semibold text-[#33353a]">Treatment Room</span>
              </div>
            </figure>
          </div>

          {/* Mobile: simple grid */}
          <div className="grid grid-cols-1 gap-4 mt-9 sm:hidden" aria-label="Clinic photo gallery">
            {clinicPhotos.map((p, i) => (
              <figure key={i} className="m-0 rounded-[18px] overflow-hidden bg-[#f1f0ec] reveal" style={{ height: '220px', '--d': `${i * 0.07}s` }}>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Your best smile is waiting."
        subtitle="Let our team create a treatment plan designed just for you."
        btnLabel="Book a Consultation"
      />
    </>
  )
}
