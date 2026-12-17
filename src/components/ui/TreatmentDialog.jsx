import * as Dialog from '@radix-ui/react-dialog'
import { Link } from 'react-router-dom'
import { X, ArrowUpRight, MessageCircle } from 'lucide-react'

const pad = n => String(n).padStart(2, '0')

/** Last word in the editorial serif italic face */
function ModalTitle({ title }) {
  const words = title.trim().split(/\s+/)
  const last = words.pop()
  return (
    <>
      {words.join(' ')}{' '}
      <span className="font-serif italic font-normal">{last}</span>
    </>
  )
}

export default function TreatmentDialog({ treatment, open, onOpenChange }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {treatment && (
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay fixed inset-0 z-[80] bg-[rgba(12,13,15,0.72)] backdrop-blur-sm" />
          <Dialog.Content
            className="dialog-content z-[90] w-[min(960px,92vw)] h-[min(660px,88vh)] overflow-hidden rounded-[26px] bg-white shadow-[0_40px_120px_rgba(0,0,0,0.45)] focus:outline-none"
            aria-describedby="treatment-dialog-desc"
          >
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close treatment details"
                className="absolute right-4 top-4 z-30 w-10 h-10 rounded-full bg-white/95 backdrop-blur border border-[#e4e2dc] text-[#1a1b1e] grid place-items-center cursor-pointer transition-all duration-300 hover:bg-[#1a1b1e] hover:text-white hover:border-[#1a1b1e] active:scale-95 shadow-[0_6px_20px_rgba(20,21,24,0.12)]"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </Dialog.Close>

            <div className="flex flex-col md:grid md:grid-cols-[0.88fr_1.12fr] h-full min-h-0">
              {/* Image panel — fixed in place, never scrolls */}
              <div className="relative shrink-0 overflow-hidden bg-[#f1f0ec] h-[190px] sm:h-[220px] md:h-full md:min-h-0">
                <img
                  src={treatment.img}
                  alt={treatment.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.55)_0%,transparent_45%)]"
                  aria-hidden="true"
                />
                <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-[rgba(22,23,25,0.65)] backdrop-blur-sm px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-white">
                  ({pad(treatment.number)}) — Treatment
                </span>
                <span className="absolute left-5 bottom-5 text-[10px] font-semibold tracking-[0.22em] uppercase text-white/70">
                  White Dental Clinic
                </span>
                <div
                  className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-px bg-white/15"
                  aria-hidden="true"
                />
              </div>

              {/* Content — the ONLY scrollable area inside the popup */}
              <div className="treatment-scroll flex-1 min-h-0 md:h-full overflow-y-auto overscroll-contain p-7 sm:p-9 lg:p-11">
                <span className="eyebrow mb-5">Treatment Details</span>

                <Dialog.Title className="text-[length:clamp(26px,3vw,40px)] leading-[1.05] tracking-[-0.035em] font-medium m-0 text-[#1a1b1e]">
                  <ModalTitle title={treatment.title} />
                </Dialog.Title>

                <Dialog.Description
                  id="treatment-dialog-desc"
                  className="text-[#63666c] leading-[1.8] text-[14px] sm:text-[15px] mt-4 mb-0"
                >
                  {treatment.desc}
                </Dialog.Description>

                <div className="mt-7">
                  {treatment.details.map(d => (
                    <div key={d.label} className="border-t border-[#e4e2dc] pt-4 pb-4 last:pb-0">
                      <h4 className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#8b8e94] mb-1.5">
                        {d.label}
                      </h4>
                      <p className="text-[13.5px] sm:text-[14px] leading-[1.8] text-[#5c5f65] m-0">
                        {d.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-7 pt-6 border-t border-[#e4e2dc]">
                  <Dialog.Close asChild>
                    <Link
                      to="/contact"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#1a1b1e] text-white pl-6 pr-2 py-2 text-[12.5px] font-semibold transition-all duration-300 hover:bg-[#33353a] hover:scale-[0.97]"
                    >
                      Book Appointment
                      <span className="w-8 h-8 rounded-full bg-white text-[#1a1b1e] grid place-items-center transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </Link>
                  </Dialog.Close>
                  <a
                    href={`https://wa.me/919747405236?text=I%20would%20like%20to%20enquire%20about%20${treatment.wa}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#d6d3cc] px-5 py-3 text-[12.5px] font-semibold text-[#1a1b1e] transition-all duration-300 hover:border-[#1a1b1e] hover:bg-[#f5f4f1]"
                  >
                    <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  )
}
