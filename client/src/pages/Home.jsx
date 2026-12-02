import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo, { personSchema, siteOrigin } from '../components/Seo'
import ProjectCard from '../components/ProjectCard'
import { Section, Async, Stars } from '../components/ui'
import { useSettings, useProjects, useServices, useReviews } from '../hooks'

export default function Home() {
  const { data: s } = useSettings()
  const projects = useProjects({ featured: true })
  const services = useServices()
  const reviews = useReviews()
  const profiles = [['Fiverr', s.social?.fiverr], ['Upwork', s.social?.upwork]].filter(([, u]) => u)
  const skills = s.skills?.length ? s.skills : ['React', 'Node.js', 'MongoDB', 'Tailwind CSS']
  const url = siteOrigin()
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: s.name || 'Imam Hasan',
      description: s.tagline,
      ...(url && { url }),
    },
    personSchema(s, skills),
  ]

  return (
    <>
      <Seo description={s.tagline} image={s.photo || '/og-image.png'} jsonLd={jsonLd} />
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative py-20 md:py-32">
          <p className="label">Web developer <span className="text-accent">/</span> design &amp; growth on the side</p>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.05] md:text-7xl">{s.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg text-mute">React and Node.js websites for freelancers, startups and small businesses. Clear packages, fixed delivery time, no surprises.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/work" className="btn">View work <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-ghost">Hire me</Link>
            {profiles.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="btn-ghost">{n} <ArrowUpRight size={14} /></a>)}
          </div>
          <ul className="mt-14 flex flex-wrap gap-x-6 gap-y-2" aria-label="Skills">
            {skills.map((k) => <li key={k} className="label before:mr-2 before:text-accent before:content-['▪']">{k}</li>)}
          </ul>
        </div>
      </section>

      <Section no="01" title="What I do">
        <Async q={services} empty="Services will appear here once added in the admin panel.">
          {(list) => (
            <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
              {list.map((sv, i) => (
                <div key={sv._id} className="bg-surface p-7">
                  <p className="label text-accent">{String(i + 1).padStart(2, '0')}{sv.kind === 'addon' && ' · add-on'}</p>
                  <h3 className="mt-3 text-2xl">{sv.title}</h3>
                  <p className="mt-2 text-sm text-mute">{sv.description}</p>
                </div>
              ))}
            </div>
          )}
        </Async>
        <Link to="/services" className="mt-6 inline-flex items-center gap-1 font-bold text-accent">Packages and pricing <ArrowRight size={16} /></Link>
      </Section>

      <Section no="02" title="Featured work" className="border-t border-line">
        <Async q={projects} empty="Featured projects will appear here once you publish and mark them as featured.">
          {(list) => <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.slice(0, 3).map((p) => <ProjectCard key={p._id} p={p} />)}</div>}
        </Async>
      </Section>

      {reviews.data?.length > 0 && (
        <Section no="03" title="Kind words" className="border-t border-line">
          <div className="grid gap-5 md:grid-cols-2">
            {reviews.data.slice(0, 2).map((r) => (
              <figure key={r._id} className="card p-7">
                <Stars n={r.rating} />
                <blockquote className="mt-4 font-display text-xl leading-snug">“{r.text}”</blockquote>
                <figcaption className="label mt-4">{r.name}{r.company ? `, ${r.company}` : ''}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <section className="border-t border-line bg-ink text-bg">
        <div className="container-x flex flex-col items-start gap-6 py-16 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl text-4xl md:text-5xl">Have a project in mind?</h2>
          <Link to="/contact" className="btn !bg-accent">Start a conversation <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
