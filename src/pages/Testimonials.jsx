import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'

const reviews = [
  { stars: 5, text: '"The team at White Dental made me feel completely comfortable. I had been putting off my root canal for months — wish I\'d come sooner."', name: 'Priya R.', loc: 'Manacaud', treat: 'Root Canal Treatment' },
  { stars: 5, text: '"Excellent service and very professional staff. The clinic is clean and modern. Dr. Fayaz took the time to explain my treatment options clearly."', name: 'Arun K.', loc: 'Kamaleshwaram', treat: 'Dental Consultation' },
  { stars: 5, text: '"My daughter was terrified of dentists. The team here was incredibly patient and gentle with her. She actually enjoyed the visit!"', name: 'Sindhu M.', loc: 'Thiruvananthapuram', treat: 'Paediatric Dentistry' },
  { stars: 5, text: '"I had my clear aligners done here and the results are fantastic. The process was explained at every step. Highly recommend."', name: 'Rahul T.', loc: 'Thiruvananthapuram', treat: 'Clear Aligners' },
  { stars: 5, text: '"Very clean clinic, friendly staff and affordable treatment. I\'ve been bringing my whole family here for years."', name: 'Meena P.', loc: 'Manacaud', treat: 'Family Dental Care' },
  { stars: 5, text: '"Got my teeth whitening done and I\'m so happy with the results. The dentist was careful and professional throughout."', name: 'Jijo V.', loc: 'Kamaleshwaram', treat: 'Teeth Whitening' },
]

const highlights = [
  { num: '100+', label: 'Patient Reviews', desc: 'Across Google and in-clinic feedback' },
  { num: '4.9★', label: 'Average Rating', desc: 'Based on verified Google reviews' },
  { num: '20+', label: 'Years Trusted', desc: 'By families across Thiruvananthapuram' },
  { num: '2', label: 'Clinic Locations', desc: 'Manacaud & Kamaleshwaram' },
]

export default function Testimonials() {
  return (
    <>
      <PageHero
        title="Patient Testimonials"
        subtitle="Real feedback from real patients about their experience at White Dental Clinic."
        breadcrumb="Testimonials"
      />

      {/* Rating badge */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto text-center reveal">
          <span className="eyebrow justify-center">GOOGLE REVIEWS</span>
          <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>What our patients say.</h2>
          <p className="text-[#718082] max-w-[570px] mx-auto leading-[1.8] mt-3 text-[14px] sm:text-[15px]">We're proud of the trust our patients place in us. Here's what some of them have shared about their experience.</p>
          <div className="inline-flex items-center gap-2.5 mt-6 sm:mt-7 bg-[#eaf4f1] text-[#236b68] font-bold text-[13px] px-4 sm:px-5 py-3 rounded-full">
            <span className="text-[#c39a52] tracking-[2px]" aria-hidden="true">★★★★★</span>
            4.9 Google Rating · 100+ Verified Reviews
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="pb-14 sm:pb-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {reviews.map((r, i) => (
              <article
                key={i}
                className="border border-[#dfe9e6] rounded-[18px] p-5 sm:p-7 bg-white reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <div className="text-[#c39a52] tracking-[2px]" aria-label={`${r.stars} stars`}>{'★'.repeat(r.stars)}</div>
                <p className="text-[#687a7b] leading-[1.8] text-sm mt-3 mb-4">{r.text}</p>
                <div className="pt-4 border-t border-[#dfe9e6]">
                  <h4 className="text-[13px] font-bold mb-0.5">{r.name}</h4>
                  <small className="text-[#98a4a4] block">{r.loc}</small>
                  <span className="inline-block mt-2 text-[11px] font-bold text-[#236b68] bg-[#eaf4f1] px-2.5 py-1 rounded-full">{r.treat}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights strip */}
      <section className="py-10 sm:py-14 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          {/* Desktop: bordered grid */}
          <div className="hidden sm:grid sm:grid-cols-4 border border-[#dfe9e6] rounded-[22px] overflow-hidden mt-8 sm:mt-11">
            {highlights.map((h, i) => (
              <div
                key={h.label}
                className="py-6 sm:py-7 px-4 sm:px-6 text-center border-r border-[#dfe9e6] last:border-r-0 hover:bg-[#e3efeb] transition-colors reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <span className="font-[Manrope] font-extrabold text-[#236b68] block mb-2" style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}>{h.num}</span>
                <span className="text-[14px] font-bold text-[#153f43] block mb-1.5">{h.label}</span>
                <span className="text-[12px] text-[#829091]">{h.desc}</span>
              </div>
            ))}
          </div>
          {/* Mobile: 2-col simple grid */}
          <div className="grid grid-cols-2 gap-3 mt-8 sm:hidden">
            {highlights.map((h, i) => (
              <div
                key={h.label}
                className="py-5 px-4 text-center bg-white border border-[#dfe9e6] rounded-[16px] reveal"
                style={{ '--d': `${i * 0.07}s` }}
              >
                <span className="font-[Manrope] font-extrabold text-[#236b68] block mb-1.5" style={{ fontSize: 'clamp(24px, 7vw, 34px)' }}>{h.num}</span>
                <span className="text-[13px] font-bold text-[#153f43] block mb-1">{h.label}</span>
                <span className="text-[11px] text-[#829091]">{h.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Write a review CTA */}
      <section className="py-14 sm:py-24 bg-white">
        <div className="w-[min(760px,92%)] mx-auto text-center reveal">
          <span className="eyebrow justify-center">SHARE YOUR EXPERIENCE</span>
          <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)' }}>Had a great visit?</h2>
          <p className="text-[#718082] leading-[1.8] mt-3 mb-6 sm:mb-7 text-[14px] sm:text-[15px]">We'd love to hear about your experience. Leave us a review on Google and help others discover trusted dental care in Thiruvananthapuram.</p>
          <a
            href="https://g.page/r/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#153f43] text-white rounded-full px-6 sm:px-7 py-3.5 sm:py-4 font-bold text-[14px] hover:bg-[#236b68] hover:-translate-y-0.5 transition-all min-h-[52px]"
          >
            Leave a Google Review ↗
          </a>
        </div>
      </section>

      <CtaBanner
        title="Ready to become our next happy patient?"
        subtitle="Book an appointment and experience the White Dental difference for yourself."
      />
    </>
  )
}
