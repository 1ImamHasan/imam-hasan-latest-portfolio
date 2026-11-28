// Offline smoke test: checks routes that do not need the database. Run: npm run check
process.env.MONGO_URI ||= 'mongodb://127.0.0.1:27017/none'
process.env.JWT_SECRET ||= 'smoke-test-secret-0123456789'
const { default: app } = await import('../app.js')
const server = app.listen(0)
const base = `http://127.0.0.1:${server.address().port}/api`
const j = (p, o) => fetch(base + p, { headers: { 'Content-Type': 'application/json' }, ...o })
const results = []
const t = (name, ok) => results.push([name, ok])

t('GET /health is 200', (await j('/health')).status === 200)
t('GET /auth/me without cookie is 401', (await j('/auth/me')).status === 401)
t('POST /projects without admin is 401', (await j('/projects', { method: 'POST', body: '{}' })).status === 401)
t('POST /upload without admin is 401', (await j('/upload', { method: 'POST' })).status === 401)
t('POST /auth/login bad body is 400', (await j('/auth/login', { method: 'POST', body: '{}' })).status === 400)
t('POST /messages invalid is 400', (await j('/messages', { method: 'POST', body: '{"name":""}' })).status === 400)
t('POST /messages honeypot is 201 (not saved)', (await j('/messages', { method: 'POST', body: JSON.stringify({ name: 'x', email: 'a@b.co', body: 'hello bot', website: 'spam' }) })).status === 201)
t('Unknown route is 404', (await j('/nope')).status === 404)

server.close()
for (const [n, ok] of results) console.log(ok ? 'PASS' : 'FAIL', n)
process.exit(results.every(([, ok]) => ok) ? 0 : 1)
