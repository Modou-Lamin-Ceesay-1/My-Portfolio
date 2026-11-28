import { Link } from 'react-router-dom'
import { ArrowRight, Mail, ChevronDown } from 'lucide-react'
import PhotoFrame from './PhotoFrame.jsx'
import { Social } from './Icons.jsx'
import { site } from '../data/site.js'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-t from-slate-50 to-grey">
      <div className="container-x grid items-center gap-10 pt-12 lg:grid-cols-2 lg:pt-0">
        <div className="order-2 pb-14 lg:order-1 lg:py-24">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest">Hello, I'm</p>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            {site.first} <span className="text-brand">{site.last}</span>
          </h1>
          <p className="mt-1 text-2xl font-light sm:text-3xl">{site.role}</p>
          <p className="lead mt-6 max-w-md">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/portfolio" className="btn-primary">View My Work <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn-outline">Hire Me <Mail size={16} /></Link>
          </div>
          <div className="mt-8 flex gap-5 text-slate-700">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="hover:text-brand"><Social name={s.icon} className="h-6 w-6 sm:h-5 sm:w-5" /></a>
            ))}
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-md self-end lg:order-2 lg:max-w-none">
          <div className="absolute left-1/2 top-6 h-[85%] w-[70%] -translate-x-1/2 rounded-[2rem] bg-brand lg:-right-8 lg:left-auto lg:top-[10%] lg:h-[82%] lg:w-[38%] lg:translate-x-0 lg:rotate-0 lg:rounded-[1.5rem]" aria-hidden="true" />
          <PhotoFrame src="/images/about.jpeg" className="relative mx-auto h-[22rem] w-full max-w-[20rem] rounded-t-[2rem] rounded-b-[2rem] sm:h-[26rem] sm:w-80 lg:h-[34rem] lg:w-[36rem]" />
          <p className="absolute right-0 top-4 hidden -rotate-6 font-script text-3xl leading-8 text-ink sm:block lg:right-4 lg:text-4xl">Designing<br />Better<br />Experiences</p>
        </div>
      </div>
      <a href="#skills" className="absolute bottom-6 right-6 hidden flex-col items-center gap-1 text-[11px] text-slate-500 xl:flex" aria-label="Scroll down">
        Scroll<br />Down <ChevronDown size={16} />
      </a>
    </section>
  )
}
