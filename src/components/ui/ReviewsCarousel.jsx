import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { reviews } from '@/data/reviews'
import GoogleReviewCard from '@/components/ui/GoogleReviewCard'

const approvedReviews = reviews.filter(r => r.approved)

// `duration` tunes Embla's scroll-body spring so next/prev clicks glide to
// the next snap with a natural ease-out (settles in ~1.1s, never abrupt).
const CAROUSEL_OPTIONS = { loop: true, align: 'start', duration: 30 }
// Slightly slower than the doctors carousel — review text takes longer to read.
const AUTOPLAY_DELAY_MS = 6000

// 1 card on mobile, 2 on tablet, 3 on desktop. The calc() subtracts each
// slide's share of the container gap (gap-4 = 16px → 8px; sm:gap-5 = 20px →
// 10px / 13.333px) so exactly 1 / 2 / 3 cards fill the viewport with no overhang.
const slideCls =
  'min-w-0 shrink-0 grow-0 basis-full sm:basis-[calc(50%_-_10px)] lg:basis-[calc(33.333%_-_13.333px)]'

const arrowCls =
  'w-11 h-11 rounded-full bg-transparent border border-[#c9d9d3] text-[#141311] grid place-items-center cursor-pointer hover:bg-[#141311] hover:border-[#141311] hover:text-white transition-all duration-300 flex-shrink-0'

export default function ReviewsCarousel() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Plugin array is created once and keeps the same identity for the
  // component's lifetime, so embla never tears the carousel down to
  // re-initialise it. Under reduced motion there is no plugin at all.
  const [plugins] = useState(() =>
    reducedMotion
      ? []
      : [Autoplay({ delay: AUTOPLAY_DELAY_MS, stopOnInteraction: false })],
  )
  const autoplay = plugins[0]

  const [emblaRef, emblaApi] = useEmblaCarousel(CAROUSEL_OPTIONS, plugins)

  // Re-render when embla selects a slide or re-initialises (breakpoint change)
  // so the dot indicators stay in sync. setState only fires inside callbacks.
  const [, setSlideVersion] = useState(0)
  useEffect(() => {
    if (!emblaApi) return
    const sync = () => setSlideVersion(v => v + 1)
    emblaApi.on('select', sync)
    emblaApi.on('reInit', sync)
    return () => {
      emblaApi.off('select', sync)
      emblaApi.off('reInit', sync)
    }
  }, [emblaApi])

  const snapCount = emblaApi ? emblaApi.scrollSnapList().length : 0
  const selected = emblaApi ? emblaApi.selectedScrollSnap() : 0

  // Gentle autoplay — pause while the visitor is hovering or touching.
  const pause = useCallback(() => autoplay?.stop(), [autoplay])
  const resume = useCallback(() => {
    if (!reducedMotion) autoplay?.play()
  }, [autoplay, reducedMotion])

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Patient reviews"
      className="relative"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 sm:gap-5 touch-pan-y select-none">
          {approvedReviews.map((review, i) => (
            <div
              key={review.id}
              className={slideCls}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${approvedReviews.length}`}
            >
              <GoogleReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>

      {/* Controls — prev/next arrows + dot indicators */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous reviews"
          className={arrowCls}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-0.5 sm:gap-2" role="tablist" aria-label="Review slides">
          {Array.from({ length: snapCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className="w-6 h-6 min-w-[24px] min-h-[24px] grid place-items-center bg-transparent border-0 cursor-pointer p-0"
            >
              <span
                aria-hidden="true"
                className={`block w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === selected ? 'bg-[#141311] scale-150' : 'bg-[#b3c8c1]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next reviews"
          className={arrowCls}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
