import { Star, ArrowRight } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'
import { Button } from '@/components/ui/button'
import ReviewsCarousel from '@/components/ui/ReviewsCarousel'
import { reviews } from '@/data/reviews'
import { googleRating, googleReviewCount, googleReviewUrl } from '@/data/site'

const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)

const highlights = [
  { num: String(reviews.length), label: 'Patient Reviews', desc: 'Verified Google reviews featured below' },
  { num: <>{avgRating}<Star size="1em" fill="#c39a52" strokeWidth={0} className="inline-block align-[-0.08em] ml-0.5 text-[#c39a52]" /></>, label: 'Average Rating', desc: 'Across the featured Google reviews' },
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
          <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
            What our patients say.
          </h2>
          <p className="text-[#718082] max-w-[570px] mx-auto leading-[1.8] mt-3 text-[14px] sm:text-[15px]">
            We're proud of the trust our patients place in us. Here's what some of them have shared about their experience.
          </p>
          {googleRating != null && googleReviewCount != null && (
            <div className="inline-flex items-center gap-2.5 mt-6 sm:mt-7 bg-[#eaf4f1] text-[#236b68] font-bold text-[13px] px-4 sm:px-5 py-3 rounded-full">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map(i => (
                  <Star key={i} size={14} fill="#c39a52" strokeWidth={0} className="text-[#c39a52]" />
                ))}
              </span>
              {googleRating} Google Rating · {googleReviewCount} Verified Reviews
            </div>
          )}
        </div>
      </section>

      {/* ── Google review cards ─────────────────────────────── */}
      <section className="pb-14 sm:pb-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <ReviewsCarousel />
        </div>
      </section>

      {/* Highlights strip */}
      <section className="py-10 sm:py-14 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          {/* Desktop */}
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
          {/* Mobile */}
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
      {googleReviewUrl && (
        <section className="py-14 sm:py-24 bg-white">
          <div className="w-[min(760px,92%)] mx-auto text-center reveal">
            <span className="eyebrow justify-center">SHARE YOUR EXPERIENCE</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)' }}>Had a great visit?</h2>
            <p className="text-[#718082] leading-[1.8] mt-3 mb-6 sm:mb-7 text-[14px] sm:text-[15px]">
              We'd love to hear about your experience. Leave us a review on Google and help others discover trusted dental care in Thiruvananthapuram.
            </p>
            <Button variant="primary" asChild className="min-h-[52px]">
              <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer">
                Leave a Google Review <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      )}

      <CtaBanner
        title="Ready to become our next happy patient?"
        subtitle="Book an appointment and experience the White Dental difference for yourself."
      />
    </>
  )
}
