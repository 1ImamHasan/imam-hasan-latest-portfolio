import { Download } from 'lucide-react'
import Seo, { personSchema } from '../components/Seo'
import { Section } from '../components/ui'
import { useSettings } from '../hooks'

export default function About() {
  const { data: s } = useSettings()
  return (
    <Section no="04" title={`About ${s.name}`}>
      <Seo title="About" description={s.bio || s.tagline} image={s.photo || '/og-image.png'} type="profile" jsonLd={personSchema(s)} />
      <div className="grid gap-10 md:grid-cols-[1fr_280px]">
        <div>
          <p className="whitespace-pre-line text-lg leading-relaxed">{s.bio || 'Bio coming soon. Add it in the admin panel under Settings.'}</p>
          {s.skills?.length > 0 && <ul className="mt-6 flex flex-wrap gap-2">{s.skills.map((k) => <li key={k} className="rounded-lg border border-line px-3 py-1 text-sm">{k}</li>)}</ul>}
          {s.cvUrl && <a href={s.cvUrl} target="_blank" rel="noopener noreferrer" className="btn mt-8"><Download size={16} /> Download CV</a>}
        </div>
        {s.photo && <img src={s.photo} alt={s.name} className="w-full rounded-xl border border-line object-cover" />}
      </div>
    </Section>
  )
}
