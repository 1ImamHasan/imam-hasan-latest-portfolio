import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { api, get, errMsg } from '../api/client'
import { Field, toForm, fromForm } from './fields'

export default function ResourceManager({ path, noun, fields, subtitle }) {
  const qc = useQueryClient()
  const list = useQuery({ queryKey: ['admin', path], queryFn: () => get(`/${path}`, { all: 1 }) })
  const [editing, setEditing] = useState(null) // null | { id?: string, form }
  const [msg, setMsg] = useState('')

  const refresh = () => { qc.invalidateQueries({ queryKey: ['admin', path] }); qc.invalidateQueries({ queryKey: [path] }); qc.invalidateQueries({ queryKey: ['project'] }) }
  const save = useMutation({
    mutationFn: ({ id, body }) => (id ? api.put(`/${path}/${id}`, body) : api.post(`/${path}`, body)),
    onSuccess: () => { refresh(); setEditing(null); setMsg(`${noun} saved.`) },
    onError: (e) => setMsg(errMsg(e)),
  })
  const del = useMutation({
    mutationFn: (id) => api.delete(`/${path}/${id}`),
    onSuccess: () => { refresh(); setMsg(`${noun} deleted.`) },
    onError: (e) => setMsg(errMsg(e)),
  })

  function submit(e) {
    e.preventDefault()
    try { save.mutate({ id: editing.id, body: fromForm(fields, editing.form) }) }
    catch (x) { setMsg(x.message) }
  }
  const title = (d) => d.title || d.name

  if (editing)
    return (
      <form onSubmit={submit} className="card space-y-4 p-6">
        <h2 className="text-xl font-bold">{editing.id ? `Edit ${noun}` : `New ${noun}`}</h2>
        {fields.map((f) => <Field key={f.name} f={f} value={editing.form[f.name]} onChange={(k, v) => setEditing((s) => ({ ...s, form: { ...s.form, [k]: v } }))} />)}
        {msg && <p role="alert" className="text-sm text-red-500">{msg}</p>}
        <div className="flex gap-3">
          <button className="btn" disabled={save.isPending}>{save.isPending ? 'Saving…' : 'Save'}</button>
          <button type="button" className="btn-ghost" onClick={() => { setEditing(null); setMsg('') }}>Cancel</button>
        </div>
      </form>
    )

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-mute">{subtitle}</p>
        <button className="btn shrink-0" onClick={() => { setMsg(''); setEditing({ form: toForm(fields) }) }}><Plus size={16} /> New {noun}</button>
      </div>
      {msg && <p role="status" className="mb-3 text-sm text-accent">{msg}</p>}
      {list.isLoading && <p className="text-mute">Loading…</p>}
      {list.isError && <p className="text-red-500">Could not load. Is the API running?</p>}
      {list.data?.length === 0 && <p className="card p-6 text-mute">Nothing here yet.</p>}
      <ul className="space-y-2">
        {list.data?.map((d) => (
          <li key={d._id} className="card flex items-center justify-between gap-3 p-4">
            <div className="min-w-0">
              <p className="truncate font-bold">{title(d)}</p>
              <p className="text-xs text-mute">{[d.category, d.published === false && 'draft', d.featured && 'featured', d.visible === false && 'hidden', d.source].filter(Boolean).join(' · ')}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button className="rounded-lg p-2 hover:bg-line/50" aria-label={`Edit ${title(d)}`} onClick={() => { setMsg(''); setEditing({ id: d._id, form: toForm(fields, d) }) }}><Pencil size={16} /></button>
              <button className="rounded-lg p-2 text-red-500 hover:bg-line/50" aria-label={`Delete ${title(d)}`} onClick={() => confirm(`Delete "${title(d)}"? This cannot be undone.`) && del.mutate(d._id)}><Trash2 size={16} /></button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
