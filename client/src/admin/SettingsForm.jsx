import { useEffect, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api, get, errMsg } from '../api/client'
import { Field, toForm, fromForm } from './fields'

export const settingsFields = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'tagline', label: 'Tagline (hero headline)', type: 'text' },
  { name: 'bio', label: 'Bio', type: 'textarea', rows: 7 },
  { name: 'photo', label: 'Photo', type: 'image' },
  { name: 'email', label: 'Public email (optional)', type: 'text' },
  { name: 'whatsapp', label: 'WhatsApp number (with country code)', type: 'text', hint: 'Shown only as a button, not as text.' },
  { name: 'calendlyUrl', label: 'Calendly link', type: 'text' },
  { name: 'cvUrl', label: 'CV (PDF) URL', type: 'image', hint: 'Upload a PDF or paste a link.' },
  { name: 'skills', label: 'Skills (comma separated)', type: 'list' },
  { name: 'social.linkedin', label: 'LinkedIn URL', type: 'text' },
  { name: 'social.github', label: 'GitHub URL', type: 'text' },
  { name: 'social.fiverr', label: 'Fiverr URL', type: 'text' },
  { name: 'social.upwork', label: 'Upwork URL', type: 'text' },
]

export default function SettingsForm() {
  const qc = useQueryClient()
  const q = useQuery({ queryKey: ['admin', 'settings'], queryFn: () => get('/settings') })
  const [form, setForm] = useState(null)
  const [msg, setMsg] = useState('')
  useEffect(() => { if (q.data) setForm(toForm(settingsFields, q.data)) }, [q.data])
  const save = useMutation({
    mutationFn: (body) => api.put('/settings', body),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['settings'] }); qc.invalidateQueries({ queryKey: ['admin', 'settings'] }); setMsg('Settings saved.') },
    onError: (e) => setMsg(errMsg(e)),
  })
  if (!form) return <p className="text-mute">{q.isError ? 'Could not load settings.' : 'Loading…'}</p>
  return (
    <form onSubmit={(e) => { e.preventDefault(); setMsg(''); save.mutate(fromForm(settingsFields, form)) }} className="card space-y-4 p-6">
      {settingsFields.map((f) => <Field key={f.name} f={f} value={form[f.name]} onChange={(k, v) => setForm((s) => ({ ...s, [k]: v }))} />)}
      <div className="flex items-center gap-3">
        <button className="btn" disabled={save.isPending}>{save.isPending ? 'Saving…' : 'Save settings'}</button>
        {msg && <p role="status" className="text-sm text-accent">{msg}</p>}
      </div>
    </form>
  )
}
