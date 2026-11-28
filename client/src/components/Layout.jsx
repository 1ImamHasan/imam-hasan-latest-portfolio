import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useSettings } from '../hooks'

const links = [['/work', 'Work'], ['/services', 'Services'], ['/reviews', 'Reviews'], ['/about', 'About'], ['/contact', 'Contact']]

export default function Layout() {
  const { dark, toggle } = useTheme()
  const { data: s } = useSettings()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0); setOpen(false) }, [pathname])
  const cls = ({ isActive }) => `font-mono text-xs uppercase tracking-widest transition hover:text-accent ${isActive ? 'text-accent' : 'text-ink'}`

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
        <div className="container-x flex h-16 items-center justify-between">
          <Link to="/" className="font-display text-xl font-bold">{s.name}<span className="text-accent">.</span></Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            {links.map(([to, t]) => <NavLink key={to} to={to} className={cls}>{t}</NavLink>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="rounded-lg p-2 hover:bg-line/50" aria-label="Toggle dark mode">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button onClick={() => setOpen((o) => !o)} className="rounded-lg p-2 hover:bg-line/50 md:hidden" aria-label="Menu" aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {open && (
          <nav className="container-x flex flex-col gap-4 pb-5 md:hidden" aria-label="Mobile">
            {links.map(([to, t]) => <NavLink key={to} to={to} className={cls}>{t}</NavLink>)}
          </nav>
        )}
      </header>
      <main className="flex-1"><Outlet /></main>
      <Footer s={s} />
    </div>
  )
}

function Footer({ s }) {
  const soc = Object.entries(s.social || {}).filter(([, v]) => v)
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="label">© {new Date().getFullYear()} {s.name}</p>
        <div className="label flex flex-wrap gap-5">
          {soc.map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-accent">{k}</a>)}
          <Link to="/privacy" className="hover:text-accent">Privacy</Link>
        </div>
      </div>
    </footer>
  )
}
