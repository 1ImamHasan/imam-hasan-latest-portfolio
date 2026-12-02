import { Link, useParams } from 'react-router-dom'
import { ExternalLink, Code, ArrowLeft } from 'lucide-react'
import Seo from '../components/Seo'
import { Section, Loading } from '../components/ui'
import NotFound from './NotFound'
import { useProject } from '../hooks'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: p, isLoading, isError } = useProject(slug)
  if (isLoading) return <Section><Loading /></Section>
  if (isError || !p) return <NotFound />
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    ...(p.summary && { description: p.summary }),
    ...(p.coverImage && { image: p.coverImage }),
    ...(p.tags?.length > 0 && { keywords: p.tags.join(', ') }),
    author: { '@type': 'Person', name: 'Imam Hasan' },
  }
  return (
    <Section>
      <Seo title={p.title} description={p.summary} image={p.coverImage || '/og-image.png'} type="article" jsonLd={jsonLd} />
      <Link to="/work" className="mb-6 inline-flex items-center gap-1 text-sm font-bold text-accent"><ArrowLeft size={16} /> All work</Link>
      <h1 className="text-4xl font-bold md:text-5xl">{p.title}</h1>
      {p.summary && <p className="mt-3 max-w-2xl text-lg text-mute">{p.summary}</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn"><ExternalLink size={16} /> Live site</a>}
        {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Code size={16} /> Source</a>}
      </div>
      {p.coverImage && <img src={p.coverImage} alt={p.title} className="mt-8 w-full rounded-xl border border-line" />}
      {p.description && <div className="mt-8 max-w-3xl whitespace-pre-line leading-relaxed">{p.description}</div>}
      {p.tags?.length > 0 && <ul className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t} className="rounded-lg border border-line px-3 py-1 text-sm">{t}</li>)}</ul>}
      {p.images?.length > 0 && <div className="mt-8 grid gap-4 sm:grid-cols-2">{p.images.map((src) => <img key={src} src={src} alt="" loading="lazy" className="rounded-xl border border-line" />)}</div>}
    </Section>
  )
}
