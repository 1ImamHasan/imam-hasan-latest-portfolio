// React 19 hoists <title> and <meta> into <head> automatically, so no helmet library is needed.
export default function Seo({ title, description }) {
  const full = title ? `${title} | Imam Hasan` : 'Imam Hasan | Web Developer'
  return (
    <>
      <title>{full}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={full} />
      {description && <meta property="og:description" content={description} />}
    </>
  )
}
