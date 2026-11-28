import Seo from '../components/Seo'
import { Section, Async, Stars } from '../components/ui'
import { useReviews } from '../hooks'

export default function Reviews() {
  const q = useReviews()
  return (
    <Section no="03" title="Client reviews">
      <Seo title="Reviews" description="What clients say about working with me." />
      <Async q={q} empty="Reviews will appear here after clients give permission.">
        {(list) => (
          <div className="grid gap-5 md:grid-cols-2">
            {list.map((r) => (
              <figure key={r._id} className="card p-6">
                <Stars n={r.rating} />
                <blockquote className="mt-3">{r.text}</blockquote>
                <figcaption className="mt-3 text-sm text-mute">
                  {r.name}{r.role ? `, ${r.role}` : ''}{r.company ? ` at ${r.company}` : ''}
                  {r.sourceUrl && <> · <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline">{r.source}</a></>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </Async>
    </Section>
  )
}
