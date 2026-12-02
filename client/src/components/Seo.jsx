import { useLocation } from 'react-router-dom'

const SITE_NAME = 'Imam Hasan'
const DEFAULT_TITLE = 'Imam Hasan | Web Developer'
const DEFAULT_DESC = 'React and Node.js websites for freelancers, startups and small businesses. Clear packages, fixed delivery time.'

export function siteOrigin() {
  const configured = (import.meta.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
  if (configured) return configured
  return typeof window !== 'undefined' ? window.location.origin : ''
}

export function personSchema(s, fallbackSkills = []) {
  const url = siteOrigin()
  const sameAs = Object.values(s?.social || {}).filter(Boolean)
  const knowsAbout = s?.skills?.length ? s.skills : fallbackSkills
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: s?.name || SITE_NAME,
    jobTitle: 'Web Developer',
    description: s?.bio || s?.tagline || DEFAULT_DESC,
    ...(url && { url }),
    ...(s?.photo && { image: s.photo }),
    ...(sameAs.length > 0 && { sameAs }),
    ...(knowsAbout.length > 0 && { knowsAbout }),
  }
}

function toAbsolute(url, origin) {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  return origin ? `${origin}${url.startsWith('/') ? '' : '/'}${url}` : url
}

// React 19 hoists <title>, <meta>, and <link> into <head> automatically, so no helmet library is needed.
export default function Seo({
  title,
  description = DEFAULT_DESC,
  image = '/og-image.png',
  type = 'website',
  path,
  noindex = false,
  jsonLd,
}) {
  const { pathname } = useLocation()
  const origin = siteOrigin()
  const full = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
  const canonicalPath = path ?? pathname
  const canonicalUrl = origin ? `${origin}${canonicalPath === '/' ? '/' : canonicalPath}` : ''
  const imageUrl = toAbsolute(image || '/og-image.png', origin)

  const schemas = Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd ? [jsonLd] : []

  return (
    <>
      <title>{full}</title>
      {description && <meta name="description" content={description} />}
      {noindex && <meta name="robots" content="noindex" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={full} />
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {imageUrl && <meta property="og:image" content={imageUrl} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      {description && <meta name="twitter:description" content={description} />}
      {imageUrl && <meta name="twitter:image" content={imageUrl} />}

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </>
  )
}
