import { env } from '../config/env.js'

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const oneLine = (s = '') => String(s).replace(/[\r\n]+/g, ' ').trim()

// Emails YOU when someone uses the contact form (via Resend: https://resend.com).
// Does nothing (returns { skipped: true }) until RESEND_API_KEY and NOTIFY_TO are set.
// `cfg` is injectable only so the offline test can check this without real keys.
export async function notifyNewMessage({ name, email, subject, body }, cfg = env) {
  if (!cfg.RESEND_API_KEY || !cfg.NOTIFY_TO) return { skipped: true }

  const title = oneLine(subject) || `from ${oneLine(name)}`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${cfg.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: cfg.NOTIFY_FROM || 'Portfolio <onboarding@resend.dev>',
      to: [cfg.NOTIFY_TO],
      reply_to: email, // hit "Reply" in your inbox to answer the visitor directly
      subject: `New portfolio message: ${title}`.slice(0, 200),
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || '-'}\n\n${body}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Subject:</b> ${esc(subject) || '-'}</p><p style="white-space:pre-wrap">${esc(body)}</p>`,
    }),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
  return { sent: true }
}
