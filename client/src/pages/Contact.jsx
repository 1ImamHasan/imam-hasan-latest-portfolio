import { useState } from 'react'
import { MessageCircle, Calendar } from 'lucide-react'
import Seo from '../components/Seo'
import { Section } from '../components/ui'
import { api, errMsg } from '../api/client'
import { useSettings } from '../hooks'

export default function Contact() {
  const { data: s } = useSettings()
  const [status, setStatus] = useState({ state: 'idle', msg: '' })

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus({ state: 'loading', msg: '' })
    try {
      await api.post('/messages', data)
      form.reset()
      setStatus({ state: 'ok', msg: 'Message sent. I will reply as soon as I can.' })
    } catch (err) {
      setStatus({ state: 'error', msg: errMsg(err, 'Could not send your message. Please try again.') })
    }
  }
  const wa = s.whatsapp ? `https://wa.me/${s.whatsapp.replace(/\D/g, '')}` : ''

  return (
    <Section no="05" title="Contact" intro="Tell me about your project: what you need, your timeline and budget.">
      <Seo title="Contact" description="Send a message to start a project." />
      <div className="grid gap-10 md:grid-cols-[1fr_300px]">
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold">Name<input name="name" required maxLength={100} className="input mt-1 font-normal" /></label>
            <label className="block text-sm font-bold">Email<input name="email" type="email" required className="input mt-1 font-normal" /></label>
          </div>
          <label className="block text-sm font-bold">Subject<input name="subject" maxLength={150} className="input mt-1 font-normal" /></label>
          <label className="block text-sm font-bold">Message<textarea name="body" required minLength={5} maxLength={3000} rows={6} className="input mt-1 font-normal" /></label>
          {/* honeypot: hidden from people, bots fill it */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <button className="btn" disabled={status.state === 'loading'}>{status.state === 'loading' ? 'Sending…' : 'Send message'}</button>
          {status.msg && <p role="status" className={status.state === 'ok' ? 'text-accent' : 'text-red-500'}>{status.msg}</p>}
        </form>
        <aside className="space-y-3">
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full"><MessageCircle size={16} /> Chat on WhatsApp</a>}
          {s.calendlyUrl && <a href={s.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full"><Calendar size={16} /> Book a call</a>}
          {[['Fiverr', s.social?.fiverr], ['Upwork', s.social?.upwork]].filter(([, u]) => u).map(([n, u]) => (
            <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">Hire me on {n}</a>
          ))}
        </aside>
      </div>
    </Section>
  )
}
