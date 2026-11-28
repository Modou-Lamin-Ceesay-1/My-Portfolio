import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { nav, site } from '../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const link = ({ isActive }) =>
    `relative py-2 text-[13px] font-medium transition hover:text-brand ${isActive ? 'text-brand after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded after:bg-brand' : 'text-ink'}`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className={link}>{n.label}</NavLink>
          ))}
        </nav>
        <a href={site.cvUrl} download className="btn-primary hidden !px-5 !py-2.5 !text-xs lg:inline-flex">
          Download CV <Download size={14} />
        </a>
        <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container-x flex flex-col gap-1 border-t border-slate-100 pb-5 pt-3 lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end onClick={() => setOpen(false)} className={({ isActive }) => `rounded-lg px-3 py-3 text-sm font-semibold ${isActive ? 'bg-brand-soft text-brand' : 'text-ink'}`}>{n.label}</NavLink>
          ))}
          <a href={site.cvUrl} download className="btn-primary mt-3">Download CV <Download size={14} /></a>
        </nav>
      )}
    </header>
  )
}
