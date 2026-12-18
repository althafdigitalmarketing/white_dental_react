import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import TreatmentDialog from '@/components/ui/TreatmentDialog'

// Optimised ~24–47 KB WebP images
import imgRootCanal   from '@/assets/treatments/root-canal.webp'
import imgClinicTeal  from '@/assets/treatments/clinic-teal.webp'
import imgAligners    from '@/assets/treatments/aligners.webp'
import imgWhitening   from '@/assets/treatments/whitening.webp'
import imgCrowns      from '@/assets/treatments/crowns.webp'
import imgClinicBright from '@/assets/treatments/implants.webp'

const treatments = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    desc: 'When a tooth is affected by deep decay or infection, root canal treatment can help preserve it and address the source of discomfort.',
    img: imgRootCanal,
    wa: 'Root%20Canal%20Treatment',
    details: [
      { label: 'What is it?', text: 'Root canal treatment involves removing infected or inflamed pulp from inside a tooth, cleaning the root canals, and sealing them to prevent future infection.' },
      { label: 'Who needs it?', text: 'Patients who experience severe toothache, prolonged sensitivity to hot or cold, swelling or darkening of a tooth may need root canal treatment.' },
      { label: 'What to expect?', text: 'Performed over one or two appointments under local anaesthetic. Modern techniques make the experience comfortable for most patients.' },
    ],
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    desc: 'A treatment option for replacing missing teeth and restoring everyday functions such as chewing and speaking.',
    img: imgClinicTeal,
    wa: 'Dental%20Implants',
    details: [
      { label: 'What is it?', text: 'Dental implants are titanium posts surgically placed into the jawbone to act as artificial tooth roots. A crown, bridge or denture is attached on top.' },
      { label: 'Who needs it?', text: 'Adults with one or more missing teeth, sufficient jaw bone density and good general health are usually suitable candidates.' },
      { label: 'What to expect?', text: 'The implant process takes place in stages over several months. Our team will walk you through each step in your consultation.' },
    ],
  },
  {
    id: 'aligners',
    title: 'Clear Aligners',
    desc: 'A discreet teeth-straightening option that uses custom-made transparent trays to gradually move teeth.',
    img: imgAligners,
    wa: 'Clear%20Aligners',
    details: [
      { label: 'What is it?', text: 'Clear aligners are a series of custom-made, removable plastic trays that gradually shift teeth into better alignment. They are virtually invisible.' },
      { label: 'Who needs it?', text: 'Aligners are suited to patients with mild to moderate crowding, spacing or bite issues who prefer a discreet alternative to traditional braces.' },
      { label: 'What to expect?', text: 'Each aligner tray is worn for a prescribed period before moving to the next. Regular check-ins allow your dentist to monitor progress.' },
    ],
  },
  {
    id: 'bleaching',
    title: 'Teeth Whitening',
    desc: 'Professional whitening helps address tooth discolouration and improve the appearance of your smile.',
    img: imgWhitening,
    wa: 'Teeth%20Whitening',
    details: [
      { label: 'What is it?', text: 'Professional teeth bleaching uses a dental-grade whitening agent to lighten the natural colour of your teeth under professional supervision.' },
      { label: 'Who needs it?', text: 'Patients with tooth discolouration caused by food, drinks, smoking or ageing are good candidates.' },
      { label: 'What to expect?', text: 'Results vary depending on the initial shade. Some patients experience temporary sensitivity following treatment.' },
    ],
  },
  {
    id: 'crown-bridge',
    title: 'Crowns & Bridges',
    desc: 'Restorative options that help protect damaged teeth or replace missing teeth.',
    img: imgCrowns,
    wa: 'Crowns%20and%20Bridges',
    details: [
      { label: 'What is it?', text: 'A dental crown is a cap placed over a damaged or weakened tooth. A bridge uses crowns on adjacent teeth to fill the gap left by a missing tooth.' },
      { label: 'Who needs it?', text: 'Crowns are recommended for cracked, heavily filled or discoloured teeth, or following a root canal.' },
      { label: 'What to expect?', text: 'The affected tooth is prepared and impressions taken. A temporary restoration is placed while your permanent restoration is made.' },
    ],
  },
  {
    id: 'orthodontics',
    title: 'Braces & Orthodontics',
    desc: 'Treatment focused on improving the alignment of teeth and addressing bite-related concerns.',
    img: imgClinicBright,
    wa: 'Braces%20and%20Orthodontics',
    details: [
      { label: 'What is it?', text: 'Orthodontics involves the use of braces, retainers or other appliances to correct misaligned teeth and jaw positions.' },
      { label: 'Who needs it?', text: 'Suitable for children, teenagers and adults. Common indications include crowded teeth, overbite, underbite, crossbite and gaps.' },
      { label: 'What to expect?', text: 'Treatment duration ranges from several months to a couple of years. Regular appointments allow adjustments and progress checks.' },
    ],
  },
]

const pad = n => String(n).padStart(2, '0')

function CardTitle({ title }) {
  const words = title.trim().split(/\s+/)
  const last = words.pop()
  return (
    <>
      {words.join(' ')}{' '}
      <span className="font-serif italic font-normal">{last}</span>
    </>
  )
}

export default function Treatments() {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <Seo
        title="Dental Treatments | White Dental Clinic, Thiruvananthapuram"
        description="Explore dental treatments at White Dental Clinic — root canal treatment, dental implants, clear aligners, teeth whitening, crowns, bridges, braces and orthodontics."
        path="/treatments"
      />
      <PageHero
        title="Our Treatments"
        subtitle="Comprehensive dental care — from restorative procedures to cosmetic enhancements."
        breadcrumb="Treatments"
      />

      {/* Intro + treatment cards */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 bg-[#f2f6f4]">
        <div className="container-x">
          <div className="max-w-[720px] mx-auto text-center reveal">
            <AnimatedHeading
              tag="h2"
              text="The right care for every smile."
              highlight="smile."
              className="text-[length:clamp(30px,3.8vw,52px)] leading-[1.06] tracking-[-0.035em] font-medium"
            />
            <p className="text-[#56645f] leading-[1.85] text-[14px] sm:text-[15px] mt-4">
              Every smile has different needs. Explore our dental treatments designed to help you maintain oral health, address dental concerns and feel more confident about your smile.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-10 sm:mt-14">
            {treatments.map((t, i) => (
              <div
                key={t.id}
                className="reveal h-full"
                style={{ '--d': `${(i % 3) * 0.08}s` }}
              >
                <button
                  type="button"
                  onClick={() => setSelected({ ...t, number: i + 1 })}
                  className="group h-full w-full text-left flex flex-col bg-white border border-[#d9e5e0] rounded-[24px] overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-[#b3c8c1] hover:shadow-[0_24px_60px_rgba(20,21,24,0.09)] cursor-pointer p-0"
                >
                  <div className="relative overflow-hidden aspect-[4/3] w-full bg-[#eaf2ef]">
                    <img
                      src={t.img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,13,0.28)_0%,transparent_45%)]"
                      aria-hidden="true"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-[rgba(22,23,25,0.62)] backdrop-blur-sm px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-white">
                      ({pad(i + 1)})
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col flex-1 w-full">
                    <h3 className="text-[20px] sm:text-[22px] leading-[1.12] tracking-[-0.025em] font-medium m-0">
                      <CardTitle title={t.title} />
                    </h3>
                    <p className="text-[#56645f] text-[13.5px] leading-[1.75] mt-3 mb-6 flex-1">
                      {t.desc}
                    </p>
                    <span className="flex items-center justify-between pt-4 border-t border-[#d9e5e0] text-[12px] font-semibold tracking-[-0.01em] text-[#141311]">
                      View details
                      <span className="w-8 h-8 rounded-full border border-[#c9d9d3] grid place-items-center transition-all duration-300 group-hover:bg-[#141311] group-hover:border-[#141311] group-hover:text-white group-hover:rotate-45">
                        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TreatmentDialog
        treatment={selected}
        open={!!selected}
        onOpenChange={open => { if (!open) setSelected(null) }}
      />

      <CtaBanner
        title="Ready to book a consultation?"
        subtitle="Speak to our team about the right treatment for your needs. We'll guide you clearly and without pressure."
        btnLabel="Book a Consultation"
      />
    </>
  )
}
