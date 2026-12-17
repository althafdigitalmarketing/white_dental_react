import { ArrowRight, Siren } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import ContactWithGlobe from '@/components/ui/contact-with-globe'

export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact & Book Appointment"
        subtitle="Reach out to our team — we're happy to help you find the right care."
        breadcrumb="Contact"
      />

      {/* Contact channels + globe + booking form */}
      <ContactWithGlobe />

      {/* Map */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f5f4f1]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="mb-6 sm:mb-8 reveal">
            <span className="eyebrow">Find Us</span>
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
            <span className="eyebrow">When We're Open</span>
            <h2 className="leading-[1.05] mt-4 font-medium tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              Opening <span className="font-serif italic font-normal">hours.</span>
            </h2>
            <table className="border-collapse w-full max-w-[380px] mt-5">
              <tbody>
                {[['Monday – Saturday', '[Opening Hours]'], ['Sunday', '[Please call to confirm]'], ['Emergency', '+91 97474 05236']].map(([day, time]) => (
                  <tr key={day}>
                    <td className="py-3.5 border-b border-[#e4e2dc] text-[14px]">{day}</td>
                    <td className="py-3.5 border-b border-[#e4e2dc] text-[14px] text-right font-semibold">{time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[13px] text-[#8b8e94] leading-[1.65]">Hours may vary. Please call or WhatsApp us to confirm before travelling.</p>
          </div>
          <div className="reveal">
            <span className="eyebrow">Urgent Care</span>
            <h2 className="leading-[1.05] mt-4 font-medium tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
              Emergency <span className="font-serif italic font-normal">contact.</span>
            </h2>
            <div className="mt-5 bg-[#f5f4f1] border border-[#e4e2dc] rounded-[20px] p-6 sm:p-8 flex gap-4 sm:gap-5 items-start">
              <div className="flex-shrink-0 mt-1 w-11 h-11 rounded-full bg-[#1a1b1e] text-white grid place-items-center" aria-hidden="true">
                <Siren size={19} strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-[16px] sm:text-[17px] font-medium tracking-[-0.02em] text-[#1a1b1e] mb-2">Dental Emergency?</h3>
                <p className="text-[13.5px] text-[#63666c] leading-[1.8] mb-3">If you are experiencing severe tooth pain, swelling, a knocked-out tooth or any other dental emergency, please contact us immediately.</p>
                <p className="text-[13.5px] text-[#63666c] leading-[1.8] m-0">
                  <strong className="font-semibold text-[#1a1b1e]">Call us:</strong>{' '}
                  <a href="tel:+919747405236" className="text-[#1a1b1e] font-semibold hover:underline">+91 97474 05236</a><br />
                  <strong className="font-semibold text-[#1a1b1e]">WhatsApp:</strong>{' '}
                  <a href="https://wa.me/919747405236?text=I+have+a+dental+emergency" className="inline-flex items-center gap-1 text-[#1a1b1e] font-semibold hover:underline">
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
