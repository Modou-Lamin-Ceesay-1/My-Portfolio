import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { Social } from './Icons.jsx'
import { nav, site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="container-x flex flex-col items-center gap-6 py-10 lg:flex-row lg:justify-between">
        <Logo />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-xs text-slate-600 hover:text-brand">{n.label}</Link>
          ))}
        </nav>
        <div className="flex gap-4 text-slate-700">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="hover:text-brand"><Social name={s.icon} className="h-5 w-5 sm:h-4 sm:w-4" /></a>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-2 border-t border-slate-100 py-6 text-xs text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
