import { Star, ArrowRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'
import { Button } from '@/components/ui/button'
import ReviewsCarousel from '@/components/ui/ReviewsCarousel'
import { reviews } from '@/data/reviews'
import { googleRating, googleReviewCount, googleReviewUrl } from '@/data/site'

const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)

const highlights = [
  { num: String(reviews.length), label: 'Patient Reviews', desc: 'Verified Google reviews featured below' },
  { num: avgRating, label: 'Average Rating', desc: 'Across the featured Google reviews', star: true },
  { num: '20+', label: 'Years Trusted', desc: 'By families across Thiruvananthapuram' },
  { num: '2', label: 'Clinic Locations', desc: 'Manacaud & Kamaleshwaram' },
]

export default function Testimonials() {
  return (
    <>
      <Seo
        title="Patient Reviews & Testimonials | White Dental Clinic"
        description="Read real patient experiences at White Dental Clinic, Thiruvananthapuram — gentle care, clear communication and confident smiles."
        path="/testimonials"
      />
      <PageHero
        title="Patient Testimonials"
        subtitle="Real feedback from real patients about their experience at White Dental Clinic."
        breadcrumb="Testimonials"
      />

      {/* Rating badge */}
      <section className="pt-8 sm:pt-10 pb-10 sm:pb-14 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto text-center reveal">
          <h2 className="leading-[1.1] mt-4  font-semibold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
            What our patients say.
          </h2>
          <p className="text-[#4F665F] max-w-[570px] mx-auto leading-[1.8] mt-3 text-[14px] sm:text-[15px]">
            We're proud of the trust our patients place in us. Here's what some of them have shared about their experience.
          </p>
          {googleRating != null && googleReviewCount != null && (
            <div className="inline-flex items-center gap-2.5 mt-6 sm:mt-7 bg-[#E3F2ED] text-[#037463] font-bold text-[13px] px-4 sm:px-5 py-3 rounded-full">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map(i => (
                  <Star key={i} size={14} fill="#037463" strokeWidth={0} className="text-[#037463]" />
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

      {/* Highlights — premium floating dark panel */}
      <section className="bg-[#F2FAF7] py-12 sm:py-16 lg:py-20" aria-label="Review highlights">
        <div className="container-x">
          <div className="reveal relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/10 bg-[#0B2B24] shadow-[0_44px_110px_-30px_rgba(10,11,13,0.45)]">
            {/* Ambient sheen */}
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
              className="pointer-events-none select-none absolute -right-4 -bottom-16 font-serif italic text-[240px] leading-none text-white/[0.035]"
            >
              trust
            </span>

            <div className="relative grid grid-cols-2 lg:grid-cols-4">
              {highlights.map((h, i) => (
                <div
                  key={h.label}
                  className={`group relative px-5 sm:px-8 lg:px-10 py-8 sm:py-10 lg:py-12 border-white/10 transition-colors duration-500 hover:bg-white/[0.035]
                    ${i > 0 ? 'lg:border-l' : ''}
                    ${i % 2 === 1 ? 'border-l' : ''}
                    ${i >= 2 ? 'border-t lg:border-t-0' : ''}`}
                >
                  <span className="block font-serif italic text-[14px] leading-none text-white/65 mb-5 sm:mb-6">
                    ({String(i + 1).padStart(2, '0')})
                  </span>
                  <div className="h-[42px] sm:h-[52px] flex items-center gap-2">
                    <b className="block font-medium leading-none tracking-[-0.04em] text-white whitespace-nowrap text-[length:clamp(32px,3.4vw,50px)]">
                      {h.num}
                    </b>
                    {h.star && (
                      <Star
                        size={22}
                        fill="#7FE3CE"
                        strokeWidth={0}
                        className="text-[#7FE3CE] -mt-1 flex-shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="flex items-center gap-2.5 mt-5 sm:mt-6">
                    <span className="w-5 h-px bg-white/25 flex-shrink-0" aria-hidden="true" />
                    <span className="block text-[10px] sm:text-[10.5px] tracking-[0.2em] uppercase text-white/65 leading-snug">
                      {h.label}
                    </span>
                  </span>
                  <p className="text-[12px] sm:text-[12.5px] text-white/60 leading-[1.65] mt-2.5 mb-0 max-w-[220px]">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Write a review CTA */}
      {googleReviewUrl && (
        <section className="py-14 sm:py-24 bg-white">
          <div className="w-[min(760px,92%)] mx-auto text-center reveal">
            <h2 className="leading-[1.1] mt-4  font-semibold" style={{ fontSize: 'clamp(26px, 3.5vw, 44px)' }}>Had a great visit?</h2>
            <p className="text-[#4F665F] leading-[1.8] mt-3 mb-6 sm:mb-7 text-[14px] sm:text-[15px]">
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
