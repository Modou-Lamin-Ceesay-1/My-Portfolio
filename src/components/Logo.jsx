import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <img src="/images/ml-emblem.png" alt="" className="h-10 w-16 object-contain" />
      <span className="leading-tight">
        <span className="block text-sm font-bold">{site.name}</span>
        <span className="block text-[11px] text-slate-500">{site.role}</span>
      </span>
    </Link>
  )
}

