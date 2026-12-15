import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { doctors } from '@/data/doctors'

const CAROUSEL_OPTIONS = { loop: true, align: 'start' }
const AUTOPLAY_DELAY_MS = 5000

// 1 card on mobile, 2 on tablet, 3 on desktop. The calc() subtracts each
// slide's share of the container gap (gap-4 = 16px → 8px; sm:gap-5 = 20px →
// 10px / 13.333px) so exactly 1 / 2 / 3 cards fill the viewport with no overhang.
const slideCls =
  'min-w-0 shrink-0 grow-0 basis-full sm:basis-[calc(50%_-_10px)] lg:basis-[calc(33.333%_-_13.333px)]'

const arrowCls =
  'w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#dfe9e6] text-[#153f43] grid place-items-center cursor-pointer hover:bg-[#eaf4f1] hover:border-[#b9d3cc] transition-colors flex-shrink-0'

export default function DoctorCarousel() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Plugin array is created once and keeps the same identity for the
  // component's lifetime (StrictMode double-render included), so embla never
  // tears the carousel down to re-initialise it. Under reduced motion there is
  // no plugin at all — autoplay stays fully off.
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
      aria-label="Our doctors"
      className="relative"
      onMouseEnter={pause}
      onMouseLeave={resume}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 sm:gap-5 touch-pan-y select-none">
          {doctors.map((d, i) => (
            <div
              key={d.id}
              className={slideCls}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${doctors.length}`}
            >
              <div className="h-full bg-white rounded-[20px] overflow-hidden border border-[#dfe9e6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(26,70,72,.09)]">
                <div className="overflow-hidden bg-[#eaf4f1]" style={{ height: 'clamp(200px, 20vw, 260px)' }}>
                  <img
                    src={d.photo}
                    alt={d.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-[15px] font-bold mb-1">{d.name}</h3>
                  <p className="text-[#758586] text-[12px] leading-[1.6] m-0">
                    {d.qualification} · {d.specialisation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls — prev/next arrows + dot indicators */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous doctors"
          className={arrowCls}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2.5" role="tablist" aria-label="Doctor slides">
          {Array.from({ length: snapCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`w-2 h-2 rounded-full border-0 cursor-pointer transition-all duration-300 min-w-[8px] min-h-[8px] ${
                i === selected ? 'bg-[#236b68] scale-125' : 'bg-[#c9d9d5]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          aria-label="Next doctors"
          className={arrowCls}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
