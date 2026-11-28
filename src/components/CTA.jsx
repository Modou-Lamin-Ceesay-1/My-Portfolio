import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="container-x pb-16 lg:pb-24">
      <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-ink px-7 py-10 text-white sm:px-12 md:flex-row md:items-center">
        <span className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rotate-45 rounded-3xl bg-brand" />
        <span className="pointer-events-none absolute -bottom-12 right-1/4 h-28 w-28 rotate-12 rounded-3xl bg-brand/60" />
        <div className="relative md:pl-24">
          <p className="kicker !mb-2 !text-white/70">Let's talk</p>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Got a project in mind?</h2>
          <p className="mt-2 max-w-md text-sm text-white/70">I'm always open to new opportunities, collaborations and exciting projects. Let's create something amazing together.</p>
        </div>
        <Link to="/contact" className="btn-primary relative">Contact Me <ArrowRight size={16} /></Link>
      </div>
    </section>
  )
}
