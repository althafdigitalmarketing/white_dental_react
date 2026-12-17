// Doctor roster — single source of truth shared by the /team page and the /about teaser.
// Field names mirror the planned GET /api/doctors payload for a drop-in backend swap.
// Optimised 800px WebP portraits (~20 KB each, down from 1–1.7 MB originals)
import aneeshMohan     from '@/assets/doctors/aneesh-mohan.webp'
import vinodNair       from '@/assets/doctors/vinod-nair.webp'
import priyadarshini   from '@/assets/doctors/priyadarshini.webp'
import darwinDominic   from '@/assets/doctors/darwin-dominic.webp'
import anjanaRavindran from '@/assets/doctors/anjana-ravindran.webp'
import harshita        from '@/assets/doctors/harshita.webp'

export const doctors = [
  {
    id: 'aneesh-mohan',
    name: 'Dr. Aneesh Mohan',
    qualification: 'MDS (Prosthodontist)',
    specialisation: 'Oral Diagnosis & Comprehensive Dental Care',
    bio: 'Specialising in oral medicine and radiology, providing expert diagnosis and comprehensive dental care at our Manacaud clinic.',
    photo: aneeshMohan,
    sortOrder: 1,
    active: true,
  },
  {
    id: 'vinod-nair-sreekumar',
    name: 'Dr. Vinod Nair Sreekumar',
    qualification: 'BDS, MDS (Oral and maxillofacial surgeon)',
    specialisation: 'Braces & Clear Aligners',
    bio: 'An experienced orthodontist focused on helping patients achieve well-aligned teeth and confident smiles through braces and aligner therapy.',
    photo: vinodNair,
    sortOrder: 2,
    active: true,
  },
  {
    id: 'priyadarshini-g-r',
    name: 'Dr. Priyadarshini G R',
    qualification: 'BDS, MDS (Pedodontist)',
    specialisation: 'Gum Treatment & Preventive Care',
    bio: 'Dedicated to diagnosing and managing gum disease and providing comprehensive preventive dental care for long-term oral health.',
    photo: priyadarshini,
    sortOrder: 3,
    active: true,
  },
  {
    id: 'darwin-dominic',
    name: 'Dr. Darwin Dominic',
    qualification: 'BDS, MDS (Orthodontist)',
    specialisation: 'Root Canal Treatment & Restorations',
    bio: 'Focused on preserving natural teeth through precise root canal treatment, tooth-coloured restorations and minimally invasive techniques.',
    photo: darwinDominic,
    sortOrder: 4,
    active: true,
  },
  {
    id: 'anjana-ravindran',
    name: 'Dr. Anjana Ravindran',
    qualification: 'BDS, MDS (Prosthodontist)',
    specialisation: 'Implants & Surgical Care',
    bio: 'Specialising in dental implants and oral surgery, providing precise, comfortable surgical care for patients requiring advanced procedures.',
    photo: anjanaRavindran,
    sortOrder: 5,
    active: true,
  },
  {
    id: 'harshita',
    name: 'Dr. Harshita',
    qualification: 'BDS',
    specialisation: 'General & Preventive Dentistry',
    bio: 'Committed to delivering thorough and compassionate general dental care, helping patients of all ages maintain a healthy and confident smile.',
    photo: harshita,
    sortOrder: 6,
    active: true,
  },
]
