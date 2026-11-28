const DEVICON_CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export default function SkillCard({ name, sub, logo }) {
  return (
    <div className="flex min-h-28 items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-card">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-50 p-2">
        <img src={`${DEVICON_CDN}/${logo}`} alt={`${name} logo`} className="h-full w-full object-contain" loading="lazy" />
      </span>
      <div>
        <p className="text-sm font-bold">{name}</p>
        <p className="text-xs text-slate-500">{sub}</p>
      </div>
    </div>
  )
}
