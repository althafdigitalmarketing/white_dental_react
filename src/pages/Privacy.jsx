import { PencilLine, Mail, Phone } from 'lucide-react'
import PageHero from '@/components/shared/PageHero'
import { clinicEmail, clinicPhone, clinicPhoneHref } from '@/data/site'

const LAST_UPDATED = '9 December 2026'

const h2Cls = 'text-[20px] sm:text-[22px]  font-bold text-[#1a1b1e] mb-2.5'
const pCls = 'text-[#63666c] leading-[1.85] text-[14px] sm:text-[15px] m-0'

export default function Privacy() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How White Dental Clinic collects, uses and protects the information you share with us."
        breadcrumb="Privacy"
      />

      <section className="pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20 lg:pb-24">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="max-w-[720px]">

            {/* Draft notice — remove once the clinic has reviewed this page */}
            <div role="note" className="flex items-center gap-2.5 rounded-[12px] border border-[#e0d6c2] bg-[#f7f3ea] px-4 py-3 text-[13px] font-semibold text-[#6b5a35]">
              <PencilLine size={16} strokeWidth={2} className="flex-shrink-0" aria-hidden="true" />
              Draft - to be reviewed by the clinic before launch.
            </div>

            <div className="grid gap-9 sm:gap-10 mt-8 sm:mt-10">

              <div>
                <h2 className={h2Cls}>Who we are</h2>
                <p className={pCls}>
                  White Dental Clinic is a dental practice in Thiruvananthapuram, Kerala, with branches in
                  Manacaud and Kamaleshwaram. This website is run by the clinic, and this page explains what
                  happens to the information you share through it.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>What we collect</h2>
                <p className={pCls}>
                  The only information this website collects is what our appointment enquiry form asks for:
                  your name, your phone number, the branch and treatment you select, your preferred date and
                  time, and the optional message if you choose to write one.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>Why we collect it</h2>
                <p className={pCls}>
                  We use these details for a single purpose: to contact you about your appointment enquiry —
                  for example, to confirm availability or answer a question you have asked.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>Where it goes</h2>
                <p className={pCls}>
                  When you send the form, your enquiry is emailed directly to the clinic and saved in a private
                  Google Sheet that clinic staff use to manage appointment requests. To deliver it, the enquiry
                  is processed through Web3Forms (the email service the form uses) and Google's services. Your
                  details are used for this purpose only.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>Who sees it</h2>
                <p className={pCls}>
                  Only authorised clinic staff can see your enquiry. We do not sell your information, and we do
                  not share it with anyone for marketing.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>How long we keep it</h2>
                <p className={pCls}>
                  We keep enquiry details only for as long as we need them to handle your request.{' '}
                  <span className="inline-block border border-dashed border-[#b49a72] bg-[#f7f3ea] text-[#6b5a35] rounded-md px-2 py-0.5 font-semibold">[TODO: retention period - clinic to confirm]</span>
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>Your rights</h2>
                <p className={pCls}>
                  You can ask us to show you the information we hold about you, to correct it, or to delete it —
                  just email us at the clinic address below. This page is written in plain language and follows,
                  in general terms, the approach of the Digital Personal Data Protection Act, 2023 (India). It is
                  a summary, not a legal document or a claim of formal certification.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>Cookies</h2>
                <p className={pCls}>
                  This website does not use advertising cookies. The site currently runs no analytics tools, so
                  nothing of that kind is collected today. If analytics are added later, this page will be
                  updated to describe them before they go live.
                </p>
              </div>

              <div>
                <h2 className={h2Cls}>Contact us about this policy</h2>
                <p className={`${pCls} mb-3`}>
                  Questions about this policy, or about the information we hold about you? Get in touch:
                </p>
                <ul className="list-none m-0 p-0 grid gap-2.5">
                  <li className="flex items-center gap-2.5 text-[14px] sm:text-[15px]">
                    <Mail size={15} strokeWidth={1.75} className="text-[#33353a] flex-shrink-0" aria-hidden="true" />
                    <a href={`mailto:${clinicEmail}`} className="text-[#33353a] font-bold hover:underline break-all">{clinicEmail}</a>
                  </li>
                  <li className="flex items-center gap-2.5 text-[14px] sm:text-[15px]">
                    <Phone size={15} strokeWidth={1.75} className="text-[#33353a] flex-shrink-0" aria-hidden="true" />
                    <a href={clinicPhoneHref} className="text-[#33353a] font-bold hover:underline">{clinicPhone}</a>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#e4e2dc] pt-6 text-[13px] text-[#8b8e94]">
                Last updated: {LAST_UPDATED}
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}
