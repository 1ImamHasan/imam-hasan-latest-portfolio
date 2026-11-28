import { useState } from 'react'
import { api, errMsg } from '../api/client'

// Field types: text, textarea, number, select, checkbox, image, images, list (comma separated), json
export const toForm = (fields, doc = {}) => {
  const o = {}
  for (const f of fields) {
    const v = f.name.split('.').reduce((a, k) => a?.[k], doc)
    if (f.type === 'list') o[f.name] = (v || []).join(', ')
    else if (f.type === 'images') o[f.name] = (v || []).join('\n')
    else if (f.type === 'json') o[f.name] = JSON.stringify(v ?? [], null, 2)
    else if (f.type === 'checkbox') o[f.name] = v ?? f.default ?? false
    else o[f.name] = v ?? f.default ?? ''
  }
  return o
}

export const fromForm = (fields, form) => {
  const out = {}
  for (const f of fields) {
    let v = form[f.name]
    if (f.type === 'list') v = v.split(',').map((s) => s.trim()).filter(Boolean)
    else if (f.type === 'images') v = v.split('\n').map((s) => s.trim()).filter(Boolean)
    else if (f.type === 'json') { try { v = JSON.parse(v || '[]') } catch { throw new Error(`${f.label}: invalid JSON`) } }
    else if (f.type === 'number') v = Number(v) || 0
    // dotted names (social.github) become nested objects
    const parts = f.name.split('.')
    let t = out
    parts.slice(0, -1).forEach((k) => (t = t[k] ||= {}))
    t[parts.at(-1)] = v
  }
  return out
}

function Upload({ onDone }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function pick(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const fd = new FormData(); fd.append('file', file)
    setBusy(true); setErr('')
    try { const { data } = await api.post('/upload', fd); onDone(data.url) }
    catch (x) { setErr(errMsg(x, 'Upload failed')) }
    finally { setBusy(false); e.target.value = '' }
  }
  return (
    <span className="text-sm">
      <label className="btn-ghost cursor-pointer !px-3 !py-1.5">{busy ? 'Uploading…' : 'Upload file'}<input type="file" hidden accept="image/*,application/pdf" onChange={pick} disabled={busy} /></label>
      {err && <span className="ml-2 text-red-500">{err}</span>}
    </span>
  )
}

export function Field({ f, value, onChange }) {
  const set = (v) => onChange(f.name, v)
  const label = <span className="mb-1 block text-sm font-bold">{f.label}{f.required && ' *'}</span>
  if (f.type === 'checkbox')
    return <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} className="h-4 w-4 accent-[rgb(var(--accent))]" />{f.label}</label>
  if (f.type === 'select')
    return <label className="block">{label}<select className="input" value={value} onChange={(e) => set(e.target.value)}>{f.options.map((o) => <option key={o}>{o}</option>)}</select></label>
  if (f.type === 'textarea' || f.type === 'json' || f.type === 'images')
    return (
      <div>
        <label className="block">{label}<textarea className={`input ${f.type === 'json' ? 'font-mono' : ''}`} rows={f.rows || (f.type === 'textarea' ? 5 : 4)} value={value} onChange={(e) => set(e.target.value)} required={f.required} /></label>
        {f.type === 'images' && <div className="mt-2"><Upload onDone={(u) => set(value ? `${value}\n${u}` : u)} /> <span className="text-xs text-mute">one URL per line</span></div>}
        {f.hint && <p className="mt-1 text-xs text-mute">{f.hint}</p>}
      </div>
    )
  if (f.type === 'image')
    return (
      <div>
        <label className="block">{label}<input className="input" value={value} onChange={(e) => set(e.target.value)} placeholder="Paste a URL or upload" /></label>
        <div className="mt-2 flex items-center gap-3"><Upload onDone={set} />{value && /\.(jpe?g|png|webp)/i.test(value) && <img src={value} alt="" className="h-10 rounded border border-line" />}</div>
      </div>
    )
  return (
    <label className="block">{label}
      <input className="input" type={f.type === 'number' ? 'number' : 'text'} value={value} onChange={(e) => set(e.target.value)} required={f.required} />
      {f.hint && <span className="mt-1 block text-xs text-mute">{f.hint}</span>}
    </label>
  )
}
