import { useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import ProjectCard from '../components/ProjectCard'
import { Section, Async } from '../components/ui'
import { useProjects } from '../hooks'

const tabs = [['', 'All'], ['web', 'Web'], ['design', 'Design'], ['marketing', 'Marketing']]

export default function Work() {
  const [sp, setSp] = useSearchParams()
  const category = sp.get('category') || ''
  const q = useProjects(category ? { category } : {})
  return (
    <Section no="01" title="Work" intro="Selected projects. Each one has a short case study.">
      <Seo title="Work" description="Web development, design and marketing projects." />
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {tabs.map(([v, l]) => (
          <button key={l} role="tab" aria-selected={category === v} onClick={() => setSp(v ? { category: v } : {})}
            className={`rounded-lg border px-4 py-2 text-sm font-bold ${category === v ? 'border-accent bg-accent text-accent-ink' : 'border-line hover:border-accent'}`}>{l}</button>
        ))}
      </div>
      <Async q={q} empty="No projects here yet.">
        {(list) => <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProjectCard key={p._id} p={p} />)}</div>}
      </Async>
    </Section>
  )
}
