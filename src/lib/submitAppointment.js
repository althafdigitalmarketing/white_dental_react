// Appointment enquiry delivery — no custom backend.
//
//   1. Email   → Web3Forms, access key in VITE_WEB3FORMS_KEY
//   2. Record  → Google Sheet, Apps Script web-app URL in VITE_SHEETS_URL
//
// Both requests run in parallel; the submission succeeds when at least one
// of them delivers.

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

// Indian mobile number with optional +91 / 91 / 0 prefix.
const INDIAN_MOBILE_RE = /^(?:\+?91|0)?[6-9]\d{9}$/

const normalizePhone = phone => String(phone).replace(/[\s()-]/g, '')

function validate(enquiry) {
  if (!enquiry.name) return 'Please enter your name.'
  if (!INDIAN_MOBILE_RE.test(normalizePhone(enquiry.phone))) {
    return 'Please enter a valid Indian mobile number (10 digits starting with 6–9).'
  }
  return null
}

async function sendEmail(enquiry, accessKey) {
  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: 'New appointment enquiry - White Dental Clinic',
      from_name: 'White Dental Website',
      name: enquiry.name,
      phone: enquiry.phone,
      branch: enquiry.branch,
      treatment: enquiry.treatment,
      date: enquiry.date,
      time: enquiry.time,
      message: enquiry.message,
      botcheck: enquiry.botcheck,
    }),
  })
  const body = await res.json().catch(() => null)
  if (!res.ok || !body || body.success === false) {
    throw new Error((body && body.message) || `Web3Forms responded with status ${res.status}`)
  }
}

// mode: 'no-cors' makes the response opaque — unreadable, which is expected
// here; only a network-level failure rejects this promise.
async function saveToSheet(enquiry, sheetsUrl) {
  await fetch(sheetsUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    mode: 'no-cors',
    body: JSON.stringify({
      name: enquiry.name,
      phone: enquiry.phone,
      branch: enquiry.branch,
      treatment: enquiry.treatment,
      date: enquiry.date,
      time: enquiry.time,
      message: enquiry.message,
      botcheck: enquiry.botcheck,
    }),
  })
}

/**
 * Submit an appointment enquiry { name, phone, branch, treatment, date, time, message, botcheck }.
 * Resolves { ok: true } when at least one destination accepts it,
 * otherwise { ok: false, error }.
 */
export async function submitAppointment(data = {}) {
  const enquiry = {
    name: String(data.name ?? '').trim(),
    phone: String(data.phone ?? '').trim(),
    branch: String(data.branch ?? ''),
    treatment: String(data.treatment ?? ''),
    date: String(data.date ?? ''),
    time: String(data.time ?? ''),
    message: String(data.message ?? '').trim(),
    botcheck: data.botcheck,
  }

  // Honeypot: a field real users never see — anything filling it is a bot.
  if (enquiry.botcheck) return { ok: false, error: 'Submission rejected.' }

  const validationError = validate(enquiry)
  if (validationError) return { ok: false, error: validationError }

  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
  const sheetsUrl = import.meta.env.VITE_SHEETS_URL

  const tasks = []
  if (accessKey) {
    tasks.push({ label: 'Web3Forms email', run: () => sendEmail(enquiry, accessKey) })
  } else {
    console.warn('[submitAppointment] VITE_WEB3FORMS_KEY is not set — skipping email request.')
  }
  if (sheetsUrl) {
    tasks.push({ label: 'Google Sheets save', run: () => saveToSheet(enquiry, sheetsUrl) })
  } else {
    console.warn('[submitAppointment] VITE_SHEETS_URL is not set — skipping sheet request.')
  }

  if (tasks.length === 0) {
    return { ok: false, error: 'The appointment form is not configured yet. Please contact us directly.' }
  }

  const results = await Promise.allSettled(tasks.map(task => task.run()))
  const failures = results
    .map((result, i) => (result.status === 'rejected' ? { label: tasks[i].label, reason: result.reason } : null))
    .filter(Boolean)

  if (failures.length === results.length) {
    return { ok: false, error: 'Sorry, we could not send your enquiry. Please try again in a moment.' }
  }

  for (const failure of failures) {
    console.warn(`[submitAppointment] ${failure.label} failed:`, failure.reason)
  }
  return { ok: true }
}
