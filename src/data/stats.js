// Headline statistics for the Home stats band — single source of truth.
// `value` drives the count-up animation; `display` is the exact final copy for
// lakh-range figures, `suffix` is appended to plain numbers.
export const stats = [
  { value: 124000, label: 'Happy Patients', display: '1.24 Lakh+' },
  // TODO: confirm 18 vs 22 (clinic established 2004)
  { value: 18, label: 'Years of Care', suffix: '+' },
  { value: 280000, label: 'Treatments Completed', display: '2.8 Lakh+' },
  { value: 98, label: 'Satisfaction Rate', suffix: '%' },
]
