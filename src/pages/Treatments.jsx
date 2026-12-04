import { ArrowRight } from 'lucide-react'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'
import { Card, CardContent } from '@/components/ui/card'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'

import rootcanal      from '@/assets/treatments/rootcanal.jpg'
import clinicImg      from '@/assets/Bright Modern Dental Clinic Interior.png'
import clinicImg2     from '@/assets/Modern Teal Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'
import pediatricImg   from '@/assets/Gentle Pediatric Dental Examination.png'
import whiteSmile     from '@/assets/Bright, Healthy White Smile.png'

const treatmentCards = [
  { id: 'root-canal',    title: 'Root Canal Treatment', desc: 'When a tooth is affected by deep decay or infection, root canal treatment can help preserve it and address the source of discomfort.',      img: rootcanal,      wa: 'Root%20Canal%20Treatment' },
  { id: 'implants',      title: 'Dental Implants',      desc: 'A treatment option for replacing missing teeth and restoring everyday functions such as chewing and speaking.',                             img: clinicImg2,     wa: 'Dental%20Implants' },
  { id: 'aligners',      title: 'Clear Aligners',       desc: 'A discreet teeth-straightening option that uses custom-made transparent trays to gradually move teeth.',                                    img: whiteSmile,     wa: 'Clear%20Aligners' },
  { id: 'bleaching',     title: 'Teeth Whitening',      desc: 'Professional whitening helps address tooth discolouration and improve the appearance of your smile.',                                       img: smilingPatient, wa: 'Teeth%20Whitening' },
  { id: 'crown-bridge',  title: 'Crowns & Bridges',     desc: 'Restorative options that help protect damaged teeth or replace missing teeth.',                                                              img: pediatricImg,   wa: 'Crowns%20and%20Bridges' },
  { id: 'orthodontics',  title: 'Braces & Orthodontics',desc: 'Treatment focused on improving the alignment of teeth and addressing bite-related concerns.',                                               img: clinicImg,      wa: 'Braces%20and%20Orthodontics' },
]

const accordionItems = [
  {
    value: 'root-canal',
    trigger: 'Root Canal Treatment',
    content: (
      <>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What is it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Root canal treatment involves removing infected or inflamed pulp from inside a tooth, cleaning the root canals, and sealing them to prevent future infection.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">Who needs it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Patients who experience severe toothache, prolonged sensitivity to hot or cold, swelling or darkening of a tooth may need root canal treatment.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What to expect?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75]">Performed over one or two appointments under local anaesthetic. Modern techniques make the experience comfortable for most patients.</p>
      </>
    ),
  },
  {
    value: 'implants',
    trigger: 'Implants Surgery',
    content: (
      <>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What is it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Dental implants are titanium posts surgically placed into the jawbone to act as artificial tooth roots. A crown, bridge or denture is attached on top.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">Who needs it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Adults with one or more missing teeth, sufficient jaw bone density and good general health are usually suitable candidates.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What to expect?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75]">The implant process takes place in stages over several months. Our team will walk you through each step in your consultation.</p>
      </>
    ),
  },
  {
    value: 'aligners',
    trigger: 'Aligners',
    content: (
      <>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What is it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Clear aligners are a series of custom-made, removable plastic trays that gradually shift teeth into better alignment. They are virtually invisible.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">Who needs it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Aligners are suited to patients with mild to moderate crowding, spacing or bite issues who prefer a discreet alternative to traditional braces.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What to expect?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75]">Each aligner tray is worn for a prescribed period before moving to the next. Regular check-ins allow your dentist to monitor progress.</p>
      </>
    ),
  },
  {
    value: 'bleaching',
    trigger: 'Bleaching (Teeth Whitening)',
    content: (
      <>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What is it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Professional teeth bleaching uses a dental-grade whitening agent to lighten the natural colour of your teeth under professional supervision.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">Who needs it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Patients with tooth discolouration caused by food, drinks, smoking or ageing are good candidates.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What to expect?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75]">Results vary depending on the initial shade. Some patients experience temporary sensitivity following treatment.</p>
      </>
    ),
  },
  {
    value: 'crown-bridge',
    trigger: 'Crown & Bridge Work',
    content: (
      <>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What is it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">A dental crown is a cap placed over a damaged or weakened tooth. A bridge uses crowns on adjacent teeth to fill the gap left by a missing tooth.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">Who needs it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Crowns are recommended for cracked, heavily filled or discoloured teeth, or following a root canal.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What to expect?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75]">The affected tooth is prepared and impressions taken. A temporary restoration is placed while your permanent restoration is made.</p>
      </>
    ),
  },
  {
    value: 'orthodontics',
    trigger: 'Orthodontic Treatment',
    content: (
      <>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What is it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Orthodontics involves the use of braces, retainers or other appliances to correct misaligned teeth and jaw positions.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">Who needs it?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75] mb-2">Suitable for children, teenagers and adults. Common indications include crowded teeth, overbite, underbite, crossbite and gaps.</p>
        <h4 className="text-[14px] font-bold text-[#236b68] mt-4 mb-1.5">What to expect?</h4>
        <p className="text-[13px] text-[#778586] leading-[1.75]">Treatment duration ranges from several months to a couple of years. Regular appointments allow adjustments and progress checks.</p>
      </>
    ),
  },
]

export default function Treatments() {
  return (
    <>
      <PageHero
        title="Our Treatments"
        subtitle="Comprehensive dental care — from restorative procedures to cosmetic enhancements."
        breadcrumb="Treatments"
      />

      {/* Intro */}
      <section className="pt-10 sm:pt-12 pb-0 bg-[#f4f8f7]">
        <div className="w-[min(720px,92%)] mx-auto text-center reveal">
          <span className="eyebrow justify-center">CARE DESIGNED AROUND YOU</span>
          <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>The Right Care for Every Smile.</h2>
          <p className="text-[#718082] leading-[1.85] text-[14px] sm:text-[15px] mt-3">Every smile has different needs. Explore our dental treatments designed to help you maintain oral health, address dental concerns and feel more confident about your smile.</p>
        </div>
      </section>

      {/* Treatment Cards */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {treatmentCards.map((t, i) => (
              <Card
                key={t.id}
                className="reveal group transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(26,70,72,.08)]"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <div className="overflow-hidden bg-[#e3efec] relative" style={{ height: 'clamp(170px, 20vw, 215px)' }}>
                  <img
                    src={t.img}
                    alt={t.title}
                    loading="lazy"
                    decoding="async"
                    width="400"
                    height="215"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(21,63,67,.12)] to-transparent pointer-events-none" />
                </div>
                <CardContent className="p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-[Manrope] font-bold mb-2">{t.title}</h3>
                  <p className="text-[13px] text-[#778586] leading-[1.7] mb-4">{t.desc}</p>
                  <a
                    href={`https://wa.me/919747405236?text=I%20would%20like%20to%20enquire%20about%20${t.wa}.`}
                    className="text-xs font-extrabold text-[#236b68] inline-flex items-center gap-2 hover:gap-3 transition-all min-h-[36px]"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire on WhatsApp <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion Details */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[600px] mx-auto mb-10 sm:mb-12 reveal">
            <span className="eyebrow justify-center">LEARN MORE</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>About each treatment</h2>
            <p className="text-[#718082] leading-[1.8] mt-3 text-[14px] sm:text-[15px]">Expand any treatment below to understand what it involves, who it suits and what to expect.</p>
          </div>
          <Accordion type="single" collapsible defaultValue="root-canal">
            {accordionItems.map(item => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBanner
        title="Ready to book a consultation?"
        subtitle="Speak to our team about the right treatment for your needs. We'll guide you clearly and without pressure."
        btnLabel="Book a Consultation"
      />
    </>
  )
}