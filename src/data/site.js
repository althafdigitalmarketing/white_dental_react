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
export const googleRating = null // TODO: set real Google rating (e.g. 4.9)
export const googleReviewCount = null // TODO: set real Google review count (e.g. 117)
export const googleReviewUrl = null // TODO: set real Google "write a review" URL

// Clinic contact details — keep in sync with the Contact page and footer.
// Privacy.jsx reads these; do not hardcode them elsewhere.
export const clinicEmail = 'whitedentalfayaz@gmail.com'
export const clinicPhone = '+91 97474 05236'
export const clinicPhoneHref = 'tel:+919747405236'
