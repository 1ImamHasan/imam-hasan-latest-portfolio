// Offline test for the email notification (no network, fetch is mocked). Run: npm run check
process.env.MONGO_URI ||= 'mongodb://127.0.0.1:27017/none'
process.env.JWT_SECRET ||= 'smoke-test-secret-0123456789'
const { notifyNewMessage } = await import('../utils/sendMail.js')
const results = []
const t = (n, ok) => results.push([n, ok])
const msg = { name: 'Ann <b>', email: 'ann@example.com', subject: 'Hi\nBcc: evil@x.com', body: '<script>alert(1)</script>' }

t('skips when not configured', (await notifyNewMessage(msg, {})).skipped === true)
t('skips when only key is set', (await notifyNewMessage(msg, { RESEND_API_KEY: 'k' })).skipped === true)

let call
globalThis.fetch = async (url, opts) => { call = { url, opts, body: JSON.parse(opts.body) }; return { ok: true, text: async () => '' } }
const r = await notifyNewMessage(msg, { RESEND_API_KEY: 'key123', NOTIFY_TO: 'me@example.com' })
t('sends when configured', r.sent === true)
t('uses Resend endpoint + bearer key', call.url === 'https://api.resend.com/emails' && call.opts.headers.Authorization === 'Bearer key123')
t('sends to owner, reply_to is visitor', call.body.to[0] === 'me@example.com' && call.body.reply_to === 'ann@example.com')
t('default sender is Resend test sender', call.body.from.includes('onboarding@resend.dev'))
t('html escapes visitor input', !call.body.html.includes('<script>') && call.body.html.includes('&lt;script&gt;'))
t('subject has no line breaks', !/[\r\n]/.test(call.body.subject))

globalThis.fetch = async () => ({ ok: false, status: 403, text: async () => 'forbidden' })
let threw = false
try { await notifyNewMessage(msg, { RESEND_API_KEY: 'k', NOTIFY_TO: 'me@example.com' }) } catch { threw = true }
t('throws on provider error (route catches it)', threw)

for (const [n, ok] of results) console.log(ok ? 'PASS' : 'FAIL', n)
process.exit(results.every(([, ok]) => ok) ? 0 : 1)
