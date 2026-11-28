import PageHeader from '../components/PageHeader.jsx'
import CTA from '../components/CTA.jsx'
import { Icon } from '../components/Icons.jsx'
import { services } from '../data/site.js'

export default function Services() {
  return (
    <>
      <PageHeader kicker="Services" title="How I Can Help" text="From a first website to a full business system, I build what your business needs." />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={s.icon} size={24} /></span>
              <h3 className="font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
