import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import Seo from '../components/Seo'
import { Section, Async } from '../components/ui'
import { useServices } from '../hooks'

export default function Services() {
  const q = useServices()
  return (
    <Section no="02" title="Services and pricing" intro="Clear packages with fixed delivery time. Need something custom? Just ask.">
      <Seo title="Services" description="Web development packages, plus design and marketing add-ons." />
      <Async q={q} empty="Services will appear here once added in the admin panel.">
        {(list) => (
          <div className="space-y-12">
            {list.map((s) => (
              <div key={s._id}>
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-1 text-mute">{s.description}</p>
                {s.plans?.length > 0 && (
                  <div className="mt-5 grid gap-4 md:grid-cols-3">
                    {s.plans.map((pl, i) => (
                      <div key={pl.name} className={`card flex flex-col p-6 ${s.plans.length === 3 && i === 1 ? 'border-accent ring-1 ring-accent' : ''}`}>
                        <h3 className="label text-ink">{pl.name}</h3>
                        <p className="mt-2 text-3xl font-bold">{pl.price > 0 ? `$${pl.price}` : 'Custom quote'}</p>
                        <p className="mt-1 text-sm text-mute">{pl.deliveryDays} days · {pl.revisions} revision{pl.revisions === 1 ? '' : 's'}</p>
                        <ul className="mt-4 flex-1 space-y-2 text-sm">
                          {pl.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent" />{f}</li>)}
                        </ul>
                        <Link to="/contact" className="btn mt-6">Get started</Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Async>
    </Section>
  )
}
