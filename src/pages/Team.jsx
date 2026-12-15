import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'

import doc1 from '@/assets/doctors/Dr. Aneesh Mohan.png'
import doc2 from '@/assets/doctors/Dr. Vinod Nair.png'
import doc3 from '@/assets/doctors/Dr. Priyadarshini G R.png'
import doc4 from '@/assets/doctors/Dr. Darwin Dominic.webp'
import doc5 from '@/assets/doctors/Dr. Anjana Ravindran.webp'
import doc6 from '@/assets/doctors/Dr. Harshita.png'

const doctors = [
  {
    name: 'Dr. Aneesh Mohan',
    qual: 'MDS (Prosthodontist)',
    spec: 'Oral Diagnosis & Comprehensive Dental Care',
    desc: 'Specialising in oral medicine and radiology, providing expert diagnosis and comprehensive dental care at our Manacaud clinic.',
    img: doc1,
  },
  {
    name: 'Dr. Vinod Nair Sreekumar',
    qual: 'BDS, MDS (Oral and maxillofacial surgeon)',
    spec: 'Braces & Clear Aligners',
    desc: 'An experienced orthodontist focused on helping patients achieve well-aligned teeth and confident smiles through braces and aligner therapy.',
    img: doc2,
  },
  {
    name: 'Dr. Priyadarshini G R',
    qual: 'BDS, MDS (Pedodontist)',
    spec: 'Gum Treatment & Preventive Care',
    desc: 'Dedicated to diagnosing and managing gum disease and providing comprehensive preventive dental care for long-term oral health.',
    img: doc3,
  },
  {
    name: 'Dr. Darwin Dominic',
    qual: 'BDS, MDS (Orthodontist)',
    spec: 'Root Canal Treatment & Restorations',
    desc: 'Focused on preserving natural teeth through precise root canal treatment, tooth-coloured restorations and minimally invasive techniques.',
    img: doc4,
  },
  {
    name: 'Dr. ANJANA RAVINDRAN',
    qual: 'BDS, MDS (Prosthodontist)',
    spec: 'Implants & Surgical Care',
    desc: 'Specialising in dental implants and oral surgery, providing precise, comfortable surgical care for patients requiring advanced procedures.',
    img: doc5,
  },
  {
    name: 'Dr. Harshita',
    qual: 'BDS, (Endodontist)',
    spec: 'General & Preventive Dentistry',
    desc: 'Committed to delivering thorough and compassionate general dental care, helping patients of all ages maintain a healthy and confident smile.',
    img: doc6,
  },
]

const values = [
  { icon: GraduationCap, title: 'Qualified Specialists', desc: 'Each doctor holds postgraduate qualifications in their field, bringing specialist-level expertise to your care.' },
  { icon: HeartHandshake, title: 'Patient-Centred Approach', desc: 'Our team takes time to listen, understand your concerns and explain your treatment options without pressure.' },
  { icon: BookOpenCheck, title: 'Ongoing Learning', desc: 'We stay current with advances in dental practice to ensure you receive care that reflects contemporary standards.' },
]

export default function Team() {
  return (
    <>
      <PageHero
        title="Our Dental Team"
        subtitle="Meet the qualified professionals dedicated to your oral health."
        breadcrumb="Team"
      />

      {/* Doctors grid */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[620px] mx-auto mb-10 sm:mb-12 reveal">
            <span className="eyebrow justify-center">THE PEOPLE BEHIND YOUR SMILE</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>Meet our doctors.</h2>
            <p className="text-[#718082] leading-[1.8] mt-3 text-[14px] sm:text-[15px]">Our team of qualified dental professionals is here to guide you every step of the way. Each doctor brings specialist expertise and a genuine commitment to your well-being.</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-7">
            {doctors.map((d, i) => (
              <article
                key={i}
                className="bg-white rounded-[20px] overflow-hidden border border-[#dfe9e6] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(26,70,72,.09)] reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                {/* Photo */}
                <div className="overflow-hidden bg-[#eaf4f1]" style={{ height: 'clamp(260px, 28vw, 340px)' }}>
                  <img
                    src={d.photo}
                    alt={d.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Info */}
                <div className="p-5 sm:p-6">
                  <p className="text-[#236b68] text-xs font-bold tracking-[0.05em] uppercase mb-3">{d.qualification}</p>
                  <h3 className="text-[19px] sm:text-[20px] font-bold mb-0">{d.name}</h3>
                  <div className="w-10 h-[3px] bg-[#c6a66b] rounded my-3" />
                  <p className="font-bold text-[13px] text-[#153f43] mb-2">{d.specialisation}</p>
                  <p className="text-[#718082] text-[13px] leading-[1.75] m-0">{d.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team values */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#f4f8f7]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[520px] mx-auto mb-10 sm:mb-12 reveal">
            <span className="eyebrow justify-center">OUR APPROACH TO CARE</span>
            <h2 className="leading-[1.1] mt-4 font-[Manrope] font-extrabold" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>What our team stands for.</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
            {values.map((item, i) => (
              <div
                key={item.title}
                className="bg-white border border-[#dfe9e6] rounded-[20px] p-6 sm:p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_70px_rgba(22,63,67,.09)] reveal"
                style={{ '--d': `${i * 0.09}s` }}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] bg-[#eaf4f1] grid place-items-center mx-auto mb-4 sm:mb-5" aria-hidden="true">
                  <item.icon size={28} strokeWidth={1.75} className="text-[#236b68]" />
                </div>
                <h3 className="text-[17px] sm:text-[19px] font-bold mb-2.5">{item.title}</h3>
                <p className="text-[13px] text-[#778586] leading-[1.75] m-0">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Book a consultation with our team."
        subtitle="We're here to answer your questions and guide you to the right treatment."
      />
    </>
  )
}
