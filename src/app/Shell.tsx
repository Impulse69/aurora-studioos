import { useState } from 'react'
import { Aperture, Archive, Beaker, BookOpen, Bot, Command, Dna, FolderKanban, Home, Menu, MessageSquareText, Plus, Search, Sparkles, X } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const nav = [
  ['/', 'Creative HQ', Home], ['/launchpad', 'Launchpad', Sparkles], ['/projects', 'Projects', FolderKanban],
  ['/crew', 'AI Crew', Bot], ['/prompts', 'Prompt Lab', MessageSquareText], ['/assets', 'Assets', Archive],
  ['/experiments', 'Experiments', Beaker], ['/memory', 'Studio Memory', BookOpen], ['/dna', 'Studio DNA', Dna],
] as const

export function Shell() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const current = nav.find(([path]) => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path))?.[1] ?? 'Aurora'
  return <div className="app-shell">
    <aside className={open ? 'sidebar is-open' : 'sidebar'}>
      <div className="brand"><span className="brand__mark"><Aperture /></span><div><strong>Aurora</strong><small>StudioOS</small></div><button className="icon-button sidebar__close" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
      <nav className="main-nav">{nav.map(([path, label, Icon]) => <NavLink end={path === '/'} to={path} key={path} onClick={() => setOpen(false)}><Icon size={18} /><span>{label}</span>{label === 'Launchpad' && <Plus size={13} className="nav-plus" />}</NavLink>)}</nav>
      <div className="sidebar__footer"><div className="studio-avatar">AS</div><div><strong>Aurora Studio</strong><small>Local workspace</small></div></div>
    </aside>
    {open && <button className="nav-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}
    <div className="workspace">
      <header className="topbar"><button className="icon-button menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button><div className="topbar__context"><span>Studio /</span><strong>{current}</strong></div><button className="command-search"><Search size={16} /><span>Find anything…</span><kbd><Command size={11} /> K</kbd></button><div className="presence"><span></span> All systems calm</div></header>
      <Outlet />
    </div>
  </div>
}
