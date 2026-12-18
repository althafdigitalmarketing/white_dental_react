import Seo from '@/components/shared/Seo'
import PageHero from '@/components/shared/PageHero'
import CtaBanner from '@/components/shared/CtaBanner'

// Real clinic photos from public/Gallery — optimised WebP copies (~29–50 KB each)
const galleryPhotos = [
  {
    src: '/Gallery/gallery-1.webp',
    alt: 'Dentist preparing sterilised instruments in the treatment room',
  },
  {
    src: '/Gallery/gallery-2.webp',
    alt: 'Sterilised dental instruments prepared for a procedure',
  },
  {
    src: '/Gallery/gallery-3.webp',
    alt: 'Digital dental X-ray displayed on a monitor at White Dental Clinic',
  },
  {
    src: '/Gallery/gallery-4.webp',
    alt: 'Dentist treating a patient in the dental chair',
  },
  {
    src: '/Gallery/gallery-5.webp',
    alt: 'Dental instruments being sterilised before a procedure',
  },
  {
    src: '/Gallery/gallery-6.webp',
    alt: 'Child having teeth cleaned with a toothbrush at White Dental Clinic',
  },
]

export default function Gallery() {
  return (
    <>
      <Seo
        title="Clinic Gallery | White Dental Clinic, Thiruvananthapuram"
        description="Take a look inside White Dental Clinic — our team, equipment, sterilisation standards and treatment spaces in Manacaud and Kamaleshwaram, Thiruvananthapuram."
        path="/gallery"
      />
      <PageHero
        title="Our Gallery"
        subtitle="A glimpse into our clinic and the smiles we help create."
        breadcrumb="Gallery"
      />

      {/* Clinic Photos */}
      <section className="pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 bg-white">
        <div className="container-x">
          <div className="reveal max-w-[640px]">
            <h2 className="type-h2">
              A Space Designed for <span className="font-serif italic font-normal text-[#037463]">Comfort.</span>
            </h2>
            <p className="text-[#4F665F] max-w-[570px] leading-[1.8] mt-4 type-body">
              Take a closer look at our clinic, treatment spaces, equipment and the facilities designed to support your dental care.
            </p>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-9 md:[grid-auto-rows:220px]"
            role="group"
            aria-label="Clinic photo gallery"
          >
            {galleryPhotos.map((photo, i) => (
              <figure
                key={photo.src}
                className={`m-0 rounded-[20px] overflow-hidden bg-[#E3F2ED] aspect-[4/3] md:aspect-auto reveal ${
                  i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                style={{ '--d': `${i * 0.07}s` }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-[900ms] ease-out hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Your best smile is waiting."
        subtitle="Let our team create a treatment plan designed just for you."
        btnLabel="Book an Appointment"
      />
    </>
  )
}
