import { Star } from 'lucide-react'

export const Section = ({ title, intro, children, className = '', no }) => (
  <section className={`py-14 md:py-20 ${className}`}>
    <div className="container-x">
      {no && <p className="label mb-3"><span className="text-accent">{no}</span> / {title}</p>}
      {title && <h2 className="text-3xl md:text-5xl">{title}</h2>}
      {intro && <p className="mt-3 max-w-2xl text-mute">{intro}</p>}
      <div className={title ? 'mt-8' : ''}>{children}</div>
    </div>
  </section>
)

export const Loading = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
    {[0, 1, 2].map((i) => <div key={i} className="card h-56 animate-pulse" />)}
  </div>
)
export const Empty = ({ children }) => <p className="card p-6 text-mute">{children}</p>
export const ErrorBox = () => <p className="card p-6 text-mute">Could not load content. Please try again in a moment.</p>

export const Stars = ({ n = 5 }) => (
  <span className="inline-flex" aria-label={`${n} out of 5`}>
    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} className={i <= n ? 'fill-accent text-accent' : 'text-line'} />)}
  </span>
)

// Handles loading / error / empty for a react-query result
export function Async({ q, empty, children }) {
  if (q.isLoading) return <Loading />
  if (q.isError) return <ErrorBox />
  if (!q.data?.length) return <Empty>{empty}</Empty>
  return children(q.data)
}
