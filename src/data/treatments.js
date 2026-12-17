// Treatments featured in the Home showcase — single source for the section
// (Home must not keep its own copy). Slugs intentionally match the ids used
// by the /treatments page cards so the future /treatments/:slug route
// shares one namespace.
// Optimised ~24–46 KB WebP images (down from 1.5–2.4 MB originals).
import rootcanal from '@/assets/treatments/root-canal.webp'
import implants  from '@/assets/treatments/implants.webp'
import aligners  from '@/assets/treatments/aligners.webp'
import whitening from '@/assets/treatments/whitening.webp'
import crowns    from '@/assets/treatments/crowns.webp'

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
    image: implants,
  },
  {
    id: 'aligners',
    slug: 'aligners',
    title: 'Clear Aligners',
    shortDesc: 'Discreet, removable trays that gradually straighten your teeth with minimal impact on daily life.',
    image: aligners,
  },
  {
    id: 'bleaching',
    slug: 'bleaching',
    title: 'Teeth Whitening',
    shortDesc: 'Professional whitening to address discolouration and brighten the appearance of your smile.',
    image: whitening,
  },
  {
    id: 'crown-bridge',
    slug: 'crown-bridge',
    title: 'Crowns & Bridges',
    shortDesc: 'Restorative options to protect damaged teeth or fill the gap left by a missing tooth.',
    // Same source photo as Braces & Orthodontics — swap for a dedicated photo
    // when one is available.
    image: crowns,
  },
  {
    id: 'orthodontics',
    slug: 'orthodontics',
    title: 'Braces & Orthodontics',
    shortDesc: 'Correct misaligned teeth and bite issues with braces suited to children, teens and adults.',
    image: crowns,
  },
]
