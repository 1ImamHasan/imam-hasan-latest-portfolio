import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Trash2, MailOpen, Mail } from 'lucide-react'
import { api, get } from '../api/client'

export default function MessagesManager() {
  const qc = useQueryClient()
  const q = useQuery({ queryKey: ['admin', 'messages'], queryFn: () => get('/messages') })
  const done = () => qc.invalidateQueries({ queryKey: ['admin', 'messages'] })
  const toggle = useMutation({ mutationFn: ({ id, read }) => api.patch(`/messages/${id}/read`, { read }), onSuccess: done })
  const del = useMutation({ mutationFn: (id) => api.delete(`/messages/${id}`), onSuccess: done })
  if (q.isLoading) return <p className="text-mute">Loading…</p>
  if (q.isError) return <p className="text-red-500">Could not load messages.</p>
  if (!q.data.length) return <p className="card p-6 text-mute">No messages yet.</p>
  return (
    <ul className="space-y-3">
      {q.data.map((m) => (
        <li key={m._id} className={`card p-5 ${m.read ? '' : 'border-accent'}`}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-bold">{m.name} <a href={`mailto:${m.email}`} className="font-normal text-accent">{m.email}</a></p>
              <p className="text-xs text-mute">{new Date(m.createdAt).toLocaleString()}{m.subject && ` · ${m.subject}`}</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button className="rounded-lg p-2 hover:bg-line/50" aria-label={m.read ? 'Mark unread' : 'Mark read'} onClick={() => toggle.mutate({ id: m._id, read: !m.read })}>{m.read ? <Mail size={16} /> : <MailOpen size={16} />}</button>
              <button className="rounded-lg p-2 text-red-500 hover:bg-line/50" aria-label="Delete message" onClick={() => confirm('Delete this message?') && del.mutate(m._id)}><Trash2 size={16} /></button>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line">{m.body}</p>
        </li>
      ))}
    </ul>
  )
}
