import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CTA from '../components/CTA.jsx'
import { projects } from '../data/site.js'

const excludedTags = new Set(['Tailwind', 'AI', 'Vite'])
const tags = ['All', ...new Set(projects.flatMap((p) => p.tags).filter((tag) => !excludedTags.has(tag)))]

export default function Portfolio() {
  const [tag, setTag] = useState('All')
  const list = tag === 'All' ? projects : projects.filter((p) => p.tags.includes(tag))
  return (
    <>
      <PageHeader kicker="My Portfolio" title="Projects I've Built" text="Real software for real businesses. Filter by technology." />
      <section className="section">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap gap-2">
            {tags.map((t) => (
              <button key={t} onClick={() => setTag(t)} aria-pressed={tag === t} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${tag === t ? 'bg-brand text-white' : 'bg-slate-100 text-slate-600 hover:bg-brand-soft hover:text-brand'}`}>{t}</button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProjectCard key={p.title} {...p} detailed />)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
