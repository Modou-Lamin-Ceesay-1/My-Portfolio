import { ArrowRight, ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ title, type, desc, tags = [], tone, image, imageFit = 'cover', url, detailed }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card">
      {image ? (
        <img src={image} alt={`${title} project preview`} className={`h-40 w-full sm:h-44 ${imageFit === 'contain' ? 'bg-[#f1e9e9] object-contain p-2' : 'object-cover object-top'}`} />
      ) : (
        <div className={`relative grid h-40 place-items-center bg-gradient-to-br ${tone} sm:h-44`}>
          <span className="text-2xl font-extrabold tracking-tight text-white/90">{title}</span>
          <span className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-white/10" />
        </div>
      )}
      <div className="flex items-start justify-between gap-3 p-4">
        <div>
          <h3 className="text-sm font-bold">{title}</h3>
          <p className="text-xs text-slate-500">{type}</p>
          {detailed && (
            <>
              <p className="mt-3 text-sm leading-6 text-slate-500">{desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((t) => <span key={t} className="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand">{t}</span>)}
              </div>
            </>
          )}
          {url && (
            <a href={url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline">
              Visit website <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand transition group-hover:bg-brand group-hover:text-white"><ArrowRight size={14} /></span>
      </div>
    </article>
  )
}
