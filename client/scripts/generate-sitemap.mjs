// Generates public/sitemap.xml and public/robots.txt.
// Runs automatically before `npm run build` (prebuild), or manually: npm run sitemap
// Needs VITE_SITE_URL (your real domain). Published projects are fetched from VITE_API_URL.
// If the API cannot be reached, the sitemap still includes all fixed pages (the build never fails).
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

function loadDotEnv() {
  const file = join(root, '.env')
  const out = {}
  if (!existsSync(file)) return out
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
  return out
}

const env = { ...loadDotEnv(), ...process.env } // real environment variables win over .env
const site = (env.VITE_SITE_URL || env.URL || 'http://localhost:5173').replace(/\/+$/, '')
const api = (env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

if (/localhost|127\.0\.0\.1/.test(site)) {
  console.warn('[sitemap] WARNING: VITE_SITE_URL is "' + site + '". Set it to your real domain before deploying.')
}

const pages = ['/', '/work', '/services', '/reviews', '/about', '/contact', '/privacy']
const urls = pages.map((p) => ({ loc: site + p }))

try {
  const res = await fetch(`${api}/projects`, { signal: AbortSignal.timeout(30000) })
  if (!res.ok) throw new Error(`API answered ${res.status}`)
  const projects = await res.json()
  for (const p of projects) {
    if (p.slug) urls.push({ loc: `${site}/work/${encodeURIComponent(p.slug)}`, lastmod: p.updatedAt ? new Date(p.updatedAt).toISOString().slice(0, 10) : undefined })
  }
  console.log(`[sitemap] ${projects.length} published project(s) added`)
} catch (e) {
  console.warn(`[sitemap] Could not load projects (${e.message}). Using fixed pages only. Re-run when the API is reachable.`)
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
const robots = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${site}/sitemap.xml
`
writeFileSync(join(root, 'public', 'sitemap.xml'), xml)
writeFileSync(join(root, 'public', 'robots.txt'), robots)
console.log(`[sitemap] wrote public/sitemap.xml (${urls.length} URLs) and public/robots.txt for ${site}`)
