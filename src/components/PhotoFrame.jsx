import { useState } from 'react'
import { site } from '../data/site.js'

// Drop your photo in /public/images and pass its name via `src`. Falls back to initials.
export default function PhotoFrame({ src, alt = site.name, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src)
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-slate-800 to-slate-950 text-6xl font-extrabold text-white/90 ${className}`} role="img" aria-label={alt}>
        {site.initials}
      </div>
    )
  return <img src={src} alt={alt} onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
