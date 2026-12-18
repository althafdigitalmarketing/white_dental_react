// Site-wide constants sourced from the clinic's Google Business Profile.
//
// ⚠️ TODO (do not ship without real values):
//   - googleRating:       the clinic's real Google rating, e.g. 4.9
//   - googleReviewCount:  the clinic's real total review count, e.g. 117
//   - googleReviewUrl:    the clinic's real "write a review" URL
//
// These are deliberately `null` (TODO placeholders) — no numbers invented.
// While any value is null the UI hides the rating pill and the
// "leave a review" CTA instead of showing fake figures.
export const googleRating = null // Set real Google rating (e.g. 4.9) when available
export const googleReviewCount = null // Set real Google review count when available
export const googleReviewUrl = null // Set real Google "write a review" URL when available

// Production site origin used for canonical URLs, Open Graph and sitemap.
// Update this if the clinic moves to a custom domain (e.g. whitedentaltvm.in).
export const siteUrl = 'https://white-dental-react.vercel.app'

// Clinic contact details — keep in sync with the Contact page and footer.
// Privacy.jsx reads these; do not hardcode them elsewhere.
export const clinicEmail = 'whitedentalfayaz@gmail.com'
export const clinicPhone = '+91 97474 05236'
export const clinicPhoneHref = 'tel:+919747405236'
