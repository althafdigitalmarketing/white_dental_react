// Treatments featured in the Home showcase — single source for the section
// (Home must not keep its own copy). Slugs intentionally match the ids used
// by the /treatments page cards so the future /treatments/:slug route
// shares one namespace.
import rootcanal      from '@/assets/treatments/rootcanal.jpg'
import clinicInterior from '@/assets/Bright Modern Dental Clinic Interior.png'
import smilingPatient from '@/assets/smiling patient.png'
import whiteSmile     from '@/assets/Bright, Healthy White Smile.png'
import pediatricImg   from '@/assets/Gentle Pediatric Dental Examination.png'

export const treatments = [
  {
    id: 'root-canal',
    slug: 'root-canal',
    title: 'Root Canal Treatment',
    shortDesc: 'Preserve your natural tooth by treating deep decay or infection with modern endodontic care.',
    image: rootcanal,
  },
  {
    id: 'implants',
    slug: 'implants',
    title: 'Dental Implants',
    shortDesc: 'A long-term solution for replacing missing teeth that restores natural function and appearance.',
    image: clinicInterior,
  },
  {
    id: 'aligners',
    slug: 'aligners',
    title: 'Clear Aligners',
    shortDesc: 'Discreet, removable trays that gradually straighten your teeth with minimal impact on daily life.',
    image: smilingPatient,
  },
  {
    id: 'bleaching',
    slug: 'bleaching',
    title: 'Teeth Whitening',
    shortDesc: 'Professional whitening to address discolouration and brighten the appearance of your smile.',
    image: whiteSmile,
  },
  {
    id: 'crown-bridge',
    slug: 'crown-bridge',
    title: 'Crowns & Bridges',
    shortDesc: 'Restorative options to protect damaged teeth or fill the gap left by a missing tooth.',
    // Same source photo as Braces & Orthodontics — matches the imagery the
    // section has used since launch. Swap for a dedicated photo when one is
    // available.
    image: pediatricImg,
  },
  {
    id: 'orthodontics',
    slug: 'orthodontics',
    title: 'Braces & Orthodontics',
    shortDesc: 'Correct misaligned teeth and bite issues with braces suited to children, teens and adults.',
    image: pediatricImg,
  },
]
