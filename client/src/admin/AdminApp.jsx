import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { LogOut, ExternalLink } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../context/AuthContext'
import { get } from '../api/client'
import ResourceManager from './ResourceManager'
import SettingsForm from './SettingsForm'
import MessagesManager from './MessagesManager'

const projectFields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'select', options: ['web', 'design', 'marketing'], default: 'web' },
  { name: 'summary', label: 'Short summary (max 300 chars)', type: 'text' },
  { name: 'description', label: 'Case study (problem, solution, result)', type: 'textarea', rows: 10 },
  { name: 'coverImage', label: 'Cover image', type: 'image' },
  { name: 'images', label: 'More images', type: 'images' },
  { name: 'tags', label: 'Tags (comma separated)', type: 'list' },
  { name: 'liveUrl', label: 'Live URL', type: 'text' },
  { name: 'githubUrl', label: 'GitHub URL', type: 'text' },
  { name: 'order', label: 'Order (smaller shows first)', type: 'number' },
  { name: 'featured', label: 'Featured on home page', type: 'checkbox' },
  { name: 'published', label: 'Published (visible to visitors)', type: 'checkbox' },
]
const reviewFields = [
  { name: 'name', label: 'Client name', type: 'text', required: true },
  { name: 'role', label: 'Role', type: 'text' },
  { name: 'company', label: 'Company', type: 'text' },
  { name: 'text', label: 'Review text', type: 'textarea', required: true },
  { name: 'rating', label: 'Rating (1-5)', type: 'number', default: 5 },
  { name: 'source', label: 'Source', type: 'select', options: ['direct', 'fiverr', 'upwork', 'linkedin'], default: 'direct' },
  { name: 'sourceUrl', label: 'Link to original review', type: 'text' },
  { name: 'avatar', label: 'Avatar', type: 'image' },
  { name: 'order', label: 'Order', type: 'number' },
  { name: 'visible', label: 'Visible on site (only after the client agreed)', type: 'checkbox', default: true },
]
const serviceFields = [
  { name: 'title', label: 'Service title', type: 'text', required: true },
  { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
  { name: 'kind', label: 'Kind', type: 'select', options: ['main', 'addon'], default: 'main' },
  { name: 'plans', label: 'Plans (JSON)', type: 'json', rows: 14, hint: 'Each plan: {"name","price","deliveryDays","revisions","features":[...]}. Price 0 shows "Custom quote".' },
  { name: 'order', label: 'Order', type: 'number' },
]

const tabs = [['projects', 'Projects'], ['reviews', 'Reviews'], ['services', 'Services'], ['messages', 'Messages'], ['settings', 'Settings']]

export default function AdminApp() {
  const { admin, loading, logout } = useAuth()
  const [tab, setTab] = useState('projects')
  const unread = useQuery({ queryKey: ['admin', 'messages'], queryFn: () => get('/messages'), enabled: !!admin })
  if (loading) return <p className="p-10 text-mute">Loading…</p>
  if (!admin) return <Navigate to="/admin/login" replace />
  const n = unread.data?.filter((m) => !m.read).length || 0

  return (
    <div className="min-h-screen">
      <meta name="robots" content="noindex" />
      <header className="border-b border-line">
        <div className="container-x flex h-16 items-center justify-between">
          <h1 className="text-lg font-bold">Admin</h1>
          <div className="flex items-center gap-2">
            <Link to="/" target="_blank" className="btn-ghost !py-1.5"><ExternalLink size={14} /> View site</Link>
            <button onClick={logout} className="btn-ghost !py-1.5"><LogOut size={14} /> Log out</button>
          </div>
        </div>
      </header>
      <div className="container-x py-8">
        <div className="mb-6 flex flex-wrap gap-2" role="tablist">
          {tabs.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={`rounded-lg border px-4 py-2 text-sm font-bold ${tab === k ? 'border-accent bg-accent text-accent-ink' : 'border-line hover:border-accent'}`}>
              {l}{k === 'messages' && n > 0 && ` (${n})`}
            </button>
          ))}
        </div>
        {tab === 'projects' && <ResourceManager key="p" path="projects" noun="project" fields={projectFields} subtitle="Only published projects are visible to visitors." />}
        {tab === 'reviews' && <ResourceManager key="r" path="reviews" noun="review" fields={reviewFields} subtitle="Show a review only after the client gave permission." />}
        {tab === 'services' && <ResourceManager key="s" path="services" noun="service" fields={serviceFields} subtitle="Services and price packages shown on /services." />}
        {tab === 'messages' && <MessagesManager />}
        {tab === 'settings' && <SettingsForm />}
      </div>
    </div>
  )
}
