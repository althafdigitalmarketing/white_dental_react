import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { doctors } from '@/data/doctors'

const CAROUSEL_OPTIONS = { loop: true, align: 'start' }
const AUTOPLAY_DELAY_MS = 5000

const slideCls =
  'min-w-0 shrink-0 grow-0 basis-full sm:basis-[calc(50%_-_10px)] lg:basis-[calc(33.333%_-_13.333px)]'

const arrowCls =
  'w-11 h-11 rounded-full bg-transparent border border-[#d6d3cc] text-[#1a1b1e] grid place-items-center cursor-pointer hover:bg-[#1a1b1e] hover:border-[#1a1b1e] hover:text-white transition-all duration-300 flex-shrink-0'

export default function DoctorCarousel() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [plugins] = useState(() =>
    reducedMotion
      ? []
      : [Autoplay({ delay: AUTOPLAY_DELAY_MS, stopOnInteraction: false })],
  )
  const autoplay = plugins[0]

  const [emblaRef, emblaApi] = useEmblaCarousel(CAROUSEL_OPTIONS, plugins)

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
              <div className="h-full bg-[#f5f4f1] rounded-[20px] overflow-hidden border border-transparent transition-all duration-500 hover:border-[#d6d3cc]">
                <div className="overflow-hidden" style={{ height: 'clamp(240px, 24vw, 320px)' }}>
                  <img
                    src={d.photo}
                    alt={d.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 pb-6">
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8b8e94] mb-2">
                    {d.specialisation}
                  </p>
                  <h3 className="text-[17px] font-medium tracking-[-0.02em] mb-1">{d.name}</h3>
                  <p className="text-[#63666c] text-[12.5px] leading-[1.6] m-0">{d.qualification}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-9">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label="Previous doctors"
          className={arrowCls}
        >
          <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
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
              className={`w-1.5 h-1.5 rounded-full border-0 cursor-pointer transition-all duration-300 min-w-[6px] min-h-[6px] ${
                i === selected ? 'bg-[#1a1b1e] scale-150' : 'bg-[#d6d3cc]'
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
          <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
