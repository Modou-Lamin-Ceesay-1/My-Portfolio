import { useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { site } from '../data/site.js'

const field = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-sm'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Project enquiry from ' + f.name)}&body=${body}`
  }
  return (
    <>
      <PageHeader kicker="Contact" title="Let's Build Something" text="Tell me about your project and I'll get back to you." />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5">
            <div className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><Mail size={20} /></span><a href={`mailto:${site.email}`} className="text-sm font-semibold hover:text-brand">{site.email}</a></div>
            <div className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><MapPin size={20} /></span><span className="text-sm font-semibold">Kotu, The Gambia</span></div>
          </div>
          <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-semibold">Name<input required className={`${field} mt-1.5`} value={f.name} onChange={set('name')} /></label>
              <label className="text-xs font-semibold">Email<input required type="email" className={`${field} mt-1.5`} value={f.email} onChange={set('email')} /></label>
            </div>
            <label className="block text-xs font-semibold">Message<textarea required rows={6} className={`${field} mt-1.5 resize-none`} value={f.message} onChange={set('message')} /></label>
            <button className="btn-primary">Send Message <Send size={16} /></button>
            <p className="text-xs text-slate-500">Your email app will open with the message addressed to {site.email}.</p>
          </form>
        </div>
      </section>
    </>
  )
}
