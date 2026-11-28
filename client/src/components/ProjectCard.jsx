import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const label = { web: 'Web', design: 'Design', marketing: 'Marketing' }

export default function ProjectCard({ p }) {
  return (
    <Link to={`/work/${p.slug}`} className="card group block overflow-hidden transition hover:-translate-y-1 hover:border-accent">
      <div className="aspect-[16/10] overflow-hidden border-b border-line bg-line/40">
        {p.coverImage && <img src={p.coverImage} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />}
      </div>
      <div className="p-5">
        <p className="label text-accent">{label[p.category] || p.category}</p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="text-2xl leading-tight">{p.title}</h3>
          <ArrowUpRight size={20} className="mt-1 shrink-0 text-mute transition group-hover:text-accent" />
        </div>
        {p.summary && <p className="mt-2 line-clamp-2 text-sm text-mute">{p.summary}</p>}
      </div>
    </Link>
  )
}
