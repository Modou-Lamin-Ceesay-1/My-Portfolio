import PageHeader from '../components/PageHeader.jsx'
import CTA from '../components/CTA.jsx'
import { ArrowRight } from 'lucide-react'
import { posts } from '../data/site.js'

export default function Blog() {
  return (
    <>
      <PageHeader kicker="Blog" title="Notes From the Build" text="Thoughts on building software for Gambian businesses." />
      <section className="section">
        <div className="container-x grid items-start gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <article key={p.slug} className="flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <p className="text-xs text-slate-500">{p.date} | {p.read} read</p>
              <h3 className="mt-3 text-lg font-bold leading-snug">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">{p.excerpt}</p>
              <details className="group mt-5 border-t border-slate-100 pt-4">
                <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-xs font-bold text-brand marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                  Read article
                  <ArrowRight size={14} className="transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <div className="mt-4 space-y-4 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-600">
                  <p className="font-medium text-ink">{p.intro}</p>
                  {p.sections.map((section) => (
                    <section key={section.heading}>
                      <h4 className="font-bold text-ink">{section.heading}</h4>
                      <p>{section.text}</p>
                    </section>
                  ))}
                  <p className="rounded-xl bg-brand-soft p-4 text-ink">{p.takeaway}</p>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
