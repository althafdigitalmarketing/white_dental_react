import { ArrowRight, Siren } from 'lucide-react'
import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import ContactWithGlobe from '@/components/ui/contact-with-globe'

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact & Book an Appointment | White Dental Clinic"
        description="Book a dental appointment at White Dental Clinic in Manacaud or Kamaleshwaram, Thiruvananthapuram. Call, WhatsApp or send an appointment request online."
        path="/contact"
      />
      <PageHero
        title="Contact & Book Appointment"
        subtitle="Reach out to our team — we're happy to help you find the right care."
        breadcrumb="Contact"
      />

      {/* Contact channels + globe + booking form */}
      <ContactWithGlobe />

      {/* Map */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#F2FAF7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="mb-6 sm:mb-8 reveal">
            <h2 className="leading-[1.05] mt-4 font-medium tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              We're easy to <span className="font-serif italic font-normal">find.</span>
            </h2>
          </div>
          <div className="rounded-[22px] overflow-hidden shadow-[0_22px_70px_rgba(20,21,24,.08)] reveal">
            <iframe
              loading="lazy"
              title="Map to White Dental Clinic"
              src="https://www.google.com/maps?q=White+Dental+Clinic+Manacaud+Thiruvananthapuram&output=embed"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0 block"
              style={{ height: 'clamp(280px, 40vw, 420px)' }}
            />
          </div>
        </div>
      </section>

      {/* Hours + Emergency */}
      <section className="py-14 sm:py-20 lg:py-24 bg-white">
        <div className="w-[min(1160px,92%)] mx-auto grid md:grid-cols-2 gap-8 sm:gap-10 items-start">
          <div className="reveal">
            <h2 className="leading-[1.05] mt-4 font-medium tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              Opening <span className="font-serif italic font-normal">hours.</span>
            </h2>
            <table className="border-collapse w-full max-w-[380px] mt-5">
              <tbody>
                {[
                  ['Monday – Saturday', 'By appointment'],
                  ['Sunday', 'Call to confirm availability'],
                  ['Emergency', '+91 97474 05236'],
                ].map(([day, time]) => (
                  <tr key={day}>
                    <td className="py-3.5 border-b border-[#CCE3DB] text-[14px]">{day}</td>
                    <td className="py-3.5 border-b border-[#CCE3DB] text-[14px] text-right font-semibold">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[13px] text-[#4F665F] leading-[1.65]">Hours may vary. Please call or WhatsApp us to confirm before travelling.</p>
          </div>
          <div className="reveal">
            <h2 className="leading-[1.05] mt-4 font-medium tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              Emergency <span className="font-serif italic font-normal">contact.</span>
            </h2>
            <div className="mt-5 bg-[#F2FAF7] border border-[#CCE3DB] rounded-[20px] p-6 sm:p-8 flex gap-4 sm:gap-5 items-start">
              <div className="flex-shrink-0 mt-1 w-11 h-11 rounded-full bg-[#037463] text-white grid place-items-center" aria-hidden="true">
                <Siren size={19} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-[16px] sm:text-[17px] font-medium tracking-[-0.02em] text-[#141311] mb-2">Dental Emergency?</h3>
                <p className="text-[13.5px] text-[#4F665F] leading-[1.8] mb-3">If you are experiencing severe tooth pain, swelling, a knocked-out tooth or any other dental emergency, please contact us immediately.</p>
                <p className="text-[13.5px] text-[#4F665F] leading-[1.8] m-0">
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
