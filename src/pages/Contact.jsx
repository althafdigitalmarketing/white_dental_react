import { ArrowRight, ArrowUpRight, MapPin, Phone, Siren } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import ContactWithGlobe from '@/components/ui/contact-with-globe'

const locations = [
  {
    name: 'Manacaud',
    phone: '+91 83019 62191',
    phoneHref: 'tel:+918301962191',
    directions: 'https://maps.app.goo.gl/jhggvFrYeaaxteZ6A',
    embed:
      'https://www.google.com/maps?q=White+Dental+Clinic+Manacaud&ll=8.4767613,76.9481351&z=16&hl=en&output=embed',
  },
  {
    name: 'Kamaleshwaram',
    phone: '+91 97466 53443',
    phoneHref: 'tel:+919746653443',
    directions: 'https://maps.app.goo.gl/iigh7zC8UF2hQFhz6',
    embed:
      'https://www.google.com/maps?q=White+Dental+Clinic+Kamaleshwaram&ll=8.4665353,76.9483705&z=16&hl=en&output=embed',
  },
]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact & Book an Appointment | White Dental Clinic"
        description="Book a dental appointment at White Dental Clinic in Manacaud or Kamaleshwaram, Thiruvananthapuram. Call, WhatsApp or send an appointment request online."
        path="/contact"
      />
      <PageHero
        title="Contact & Book an Appointment"
        subtitle="Reach out to our team — we're happy to help you find the right care."
        breadcrumb="Contact"
      />

      {/* Contact channels + globe + booking form */}
      <ContactWithGlobe />

      {/* Two clinic locations — map cards */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#F2FAF7]">
        <div className="container-x">
          <div className="max-w-[620px] mb-8 sm:mb-10 reveal">
            <h2 className="type-h2">
              We're easy to <span className="font-serif italic font-normal text-[#037463]">find.</span>
            </h2>
            <p className="type-body text-[#4F665F] mt-4">
              Two clinics across Thiruvananthapuram — visit the one closest to you, or call the branch directly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {locations.map((loc, i) => (
              <article
                key={loc.name}
                className="reveal group rounded-[24px] overflow-hidden bg-white border border-[#CCE3DB] shadow-[0_24px_60px_rgba(20,21,24,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_rgba(20,21,24,0.10)]"
                style={{ '--d': `${i * 0.09}s` }}
              >
                {/* Map */}
                <div className="relative overflow-hidden bg-[#E3F2ED]">
                  <iframe
                    loading="lazy"
                    title={`Map to White Dental Clinic ${loc.name}`}
                    src={loc.embed}
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-[200px] sm:h-[240px] lg:h-[300px] border-0 block"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B2B24]/75 backdrop-blur-md px-3.5 py-2 type-label text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7FE3CE]" aria-hidden="true" />
                    {loc.name}
                  </span>
                </div>

                {/* Info — stacks until there's room for a row */}
                <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-5">
                  <div className="min-w-0">
                    <h3 className="type-h3 text-[#141311] mb-1.5">
                      {loc.name}{' '}
                      <span className="font-serif italic font-normal text-[#037463]">Clinic</span>
                    </h3>
                    <p className="type-small text-[#4F665F] flex items-start gap-2 mb-2.5">
                      <MapPin size={14} strokeWidth={1.75} className="text-[#037463] flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Thiruvananthapuram, Kerala</span>
                    </p>
                    <a
                      href={loc.phoneHref}
                      className="inline-flex items-center gap-2 type-small font-semibold text-[#037463] hover:text-[#065F52] transition-colors"
                    >
                      <Phone size={14} strokeWidth={1.75} className="flex-shrink-0" aria-hidden="true" />
                      {loc.phone}
                    </a>
                  </div>

                  <a
                    href={loc.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/dir inline-flex w-full sm:w-auto lg:w-auto items-center justify-center gap-2.5 rounded-full bg-[#037463] text-white pl-5 pr-2 py-2 type-btn transition-all duration-300 hover:bg-[#065F52] hover:scale-[0.97] whitespace-nowrap flex-shrink-0"
                  >
                    Get Directions
                    <span className="w-8 h-8 rounded-full bg-white text-[#037463] grid place-items-center transition-transform duration-300 group-hover/dir:rotate-45">
                      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hours + Emergency */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="container-x grid md:grid-cols-2 gap-8 sm:gap-10 items-start">
          <div className="reveal">
            <h2 className="type-h2">
              Opening <span className="font-serif italic font-normal text-[#037463]">hours.</span>
            </h2>
            <table className="border-collapse w-full max-w-[380px] mt-5">
              <tbody>
                {[
                  ['Monday – Saturday', 'By appointment'],
                  ['Sunday', 'Call to confirm availability'],
                  ['Emergency', '+91 97474 05236'],
                ].map(([day, time]) => (
                  <tr key={day}>
                    <td className="py-3.5 border-b border-[#CCE3DB] type-body">{day}</td>
                    <td className="py-3.5 border-b border-[#CCE3DB] type-body text-right font-semibold">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 type-small text-[#4F665F]">Hours may vary. Please call or WhatsApp us to confirm before travelling.</p>
          </div>
          <div className="reveal">
            <h2 className="type-h2">
              Emergency <span className="font-serif italic font-normal text-[#037463]">contact.</span>
            </h2>
            <div className="mt-5 bg-[#F2FAF7] border border-[#CCE3DB] rounded-[20px] p-6 sm:p-8 flex gap-4 sm:gap-5 items-start">
              <div className="flex-shrink-0 mt-1 w-11 h-11 rounded-full bg-[#037463] text-white grid place-items-center" aria-hidden="true">
                <Siren size={19} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="type-h3 text-[#141311] mb-2">Dental Emergency?</h3>
                <p className="type-body text-[#4F665F] mb-3">If you are experiencing severe tooth pain, swelling, a knocked-out tooth or any other dental emergency, please contact us immediately.</p>
                <p className="type-body text-[#4F665F] m-0">
                  <strong className="font-semibold text-[#141311]">Call us:</strong>{' '}
                  <a href="tel:+919747405236" className="text-[#141311] font-semibold hover:underline">+91 97474 05236</a><br />
                  <strong className="font-semibold text-[#141311]">WhatsApp:</strong>{' '}
                  <a href="https://wa.me/919747405236?text=I+have+a+dental+emergency" className="inline-flex items-center gap-1 text-[#141311] font-semibold hover:underline">
                    Message us now <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
