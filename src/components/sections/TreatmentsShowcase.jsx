import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import { treatments } from '@/data/treatments'

const pad = n => String(n).padStart(2, '0')

/** Last word in the editorial serif italic face */
function TreatmentTitle({ title }) {
  const words = title.trim().split(/\s+/)
  const last = words.pop()
  return (
    <>
      {words.join(' ')}{' '}
      <span className="font-serif italic font-normal">{last}</span>
    </>
  )
}

export default function TreatmentsShowcase() {
  const [active, setActive] = useState(0)
  const btnRefs = useRef([])
  const activeTreatment = treatments[active]

  const hoverActive = i => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setActive(i)
    }
  }

  const onKeyDown = e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const next = (active + (e.key === 'ArrowDown' ? 1 : -1) + treatments.length) % treatments.length
    setActive(next)
    btnRefs.current[next]?.focus()
  }

  return (
    <section className="section-py bg-[#141517] text-white" aria-label="Our treatments">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 lg:gap-10">
          <div className="max-w-[720px] reveal">
            <span className="eyebrow text-white/50 mb-5">What We Offer</span>
            <AnimatedHeading
              tag="h2"
              text="Transforming smiles with modern treatments."
              highlight="modern treatments"
              className="text-white section-heading"
            />
            <p className="text-white/50 max-w-[520px] leading-[1.8] mt-5 text-[14px] sm:text-[15px]">
              Every smile has different needs. Explore our comprehensive range of dental treatments — from routine care to complete smile restoration.
            </p>
          </div>
          <Link
            to="/treatments"
            className="group self-start lg:self-auto inline-flex items-center gap-3 rounded-full bg-white text-[#1a1b1e] pl-6 pr-2 py-2 text-[12.5px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97] whitespace-nowrap"
          >
            View All Treatments
            <span className="w-8 h-8 rounded-full bg-[#1a1b1e] text-white grid place-items-center transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Body — accordion list + sticky preview */}
        <div className="mt-10 sm:mt-14 grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-14 xl:gap-20 items-start">

          {/* Accordion list */}
          <div
            className="reveal border-t border-white/12"
            onKeyDown={onKeyDown}
            role="presentation"
          >
            {treatments.map((t, i) => {
              const isActive = active === i
              const panelId = `treatment-panel-${t.id}`
              return (
                <div key={t.id} className="border-b border-white/12">
                  <button
                    ref={el => { btnRefs.current[i] = el }}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => hoverActive(i)}
                    className="w-full bg-transparent border-0 text-left py-5 sm:py-6 px-0 flex items-center gap-4 sm:gap-6 cursor-pointer group min-h-[64px]"
                  >
                    <span
                      className={`font-serif italic text-[17px] sm:text-[19px] leading-none transition-colors duration-300 flex-shrink-0 ${
                        isActive ? 'text-white' : 'text-white/30'
                      }`}
                    >
                      ({pad(i + 1)})
                    </span>
                    <span
                      className={`flex-1 text-[length:clamp(20px,2.5vw,34px)] leading-[1.08] tracking-[-0.03em] font-medium transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-white/45 group-hover:text-white/80'
                      }`}
                    >
                      <TreatmentTitle title={t.title} />
                    </span>
                    <span
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border grid place-items-center flex-shrink-0 transition-all duration-500 ${
                        isActive
                          ? 'bg-white text-[#1a1b1e] border-white rotate-45'
                          : 'border-white/20 text-white/60 group-hover:border-white/50'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={16} strokeWidth={1.5} />
                    </span>
                  </button>

                  {/* Smoothly expanding panel */}
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`pb-6 sm:pb-7 pl-9 sm:pl-[3.1rem] pr-2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                        }`}
                      >
                        {/* Mobile inline image */}
                        <div className="lg:hidden mb-5 overflow-hidden rounded-[20px] aspect-[16/10] bg-[#22242a]">
                          <img
                            src={t.image}
                            alt={t.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <p className="text-white/55 text-[13.5px] sm:text-[14.5px] leading-[1.8] max-w-[470px] m-0">
                          {t.shortDesc}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5">
                          <Link
                            to="/contact"
                            tabIndex={isActive ? 0 : -1}
                            className="group inline-flex items-center gap-2.5 rounded-full bg-white text-[#1a1b1e] pl-5 pr-1.5 py-1.5 text-[12px] font-semibold transition-all duration-300 hover:bg-white/90 hover:scale-[0.97]"
                          >
                            Book Appointment
                            <span className="w-7 h-7 rounded-full bg-[#1a1b1e] text-white grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                              <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                            </span>
                          </Link>
                          <Link
                            to="/treatments"
                            tabIndex={isActive ? 0 : -1}
                            className="link-roll text-[12.5px] font-semibold text-white/75 hover:text-white"
                          >
                            Learn More
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Sticky image preview — desktop */}
          <div className="hidden lg:block lg:sticky lg:top-28 reveal" style={{ '--d': '0.12s' }}>
            <div className="relative overflow-hidden rounded-[28px] aspect-[4/5] bg-[#22242a]">
              {treatments.map((t, i) => (
                <img
                  key={t.id}
                  src={t.image}
                  alt={i === active ? t.title : ''}
                  aria-hidden={i !== active}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-cover will-change-[opacity,transform] transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'
                  }`}
                />
              ))}
              <div
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.78)_0%,rgba(10,11,13,0.12)_45%,transparent_100%)]"
                aria-hidden="true"
              />
              <div className="absolute left-6 right-6 bottom-6 flex items-end justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-white/55 mb-2">
                    Treatment
                  </span>
                  <span className="block text-[length:clamp(20px,1.9vw,27px)] leading-[1.08] tracking-[-0.03em] font-medium text-white">
                    {activeTreatment.title}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white whitespace-nowrap">
                  <span className="font-serif italic text-[16px] tracking-normal normal-case leading-none">
                    {pad(active + 1)}
                  </span>
                  <span className="text-white/40">/</span>
                  <span className="text-white/60 tabular-nums">{pad(treatments.length)}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
