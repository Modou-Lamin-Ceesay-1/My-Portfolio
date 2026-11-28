import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Briefcase } from 'lucide-react'
import PhotoFrame from './PhotoFrame.jsx'
import { site } from '../data/site.js'
function CountUp({ value }) {
  const numberRef = useRef(null)
  const [count, setCount] = useState(0)
  const target = Number.parseInt(value, 10)
  const suffix = value.replace(/^\d+/, '')

  useEffect(() => {
    const element = numberRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setCount(target)
        return
      }
      const duration = 1100
      let start
      const animate = (time) => {
        if (start === undefined) start = time
        const progress = Math.min((time - start) / duration, 1)
        setCount(Math.floor(progress * target))
        if (progress < 1) requestAnimationFrame(animate)
      }
      requestAnimationFrame(animate)
    }, { threshold: 0.35 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [target])

  return <span ref={numberRef} aria-label={value}>{count}{suffix}</span>
}

export default function AboutSection({ preview = false }) {
  const [teamIntro, teamRest = ''] = site.aboutTeam.split('TRIFORGE')
  const [teamBeforeLink, teamAfterLink = ''] = teamRest.split('triforge.pro')

  return (
    <section className="section bg-slate-50/60">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <span className="absolute -right-4 top-10 h-3/4 w-2/3 rotate-6 rounded-[2rem] bg-brand" aria-hidden="true" />
          <PhotoFrame src="./images/about.jpeg" className="relative h-80 w-full rounded-[2rem] object-[center_32%] sm:h-96" />
          <span className="absolute -top-4 left-2 -rotate-12 font-script text-2xl">Creative Thinker</span>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-xl bg-white p-3 pr-6 shadow-card">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white"><Briefcase size={18} /></span>
            <div><p className="text-lg font-extrabold leading-none">{site.stats[0].value}</p><p className="text-[11px] text-slate-500">Years of Experience</p></div>
          </div>
        </div>
        <div>
          <p className="kicker">About Me</p>
          <h2 className="h2">I'm {site.name}<span className="block text-2xl font-light sm:text-3xl">{site.role}</span></h2>
          <div className="lead mt-5 space-y-4">
            {(preview ? [site.aboutPreview] : site.about).map((paragraph) => (
              <p key={paragraph}>{paragraph.split('Jasseh Code Camp').map((part, index, parts) => (
                <span key={index}>{part}{index < parts.length - 1 && <span className="font-bold text-red-600">Jasseh Code Camp</span>}</span>
              ))}</p>
            ))}
            {!preview && <p>{teamIntro}<span className="font-bold text-brand">TRIFORGE</span>{teamBeforeLink}<a href="https://triforge.pro/" target="_blank" rel="noreferrer" className="font-semibold text-brand hover:underline">triforge.pro</a>{teamAfterLink}</p>}
          </div>
          {preview && <Link to="/about" className="btn-outline mt-5 !border-brand !text-brand hover:!bg-brand hover:!text-white">Read more <ArrowRight size={16} /></Link>}
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {site.stats.map((s) => (
              <div key={s.label}><dt className="sr-only">{s.label}</dt><dd className="text-2xl font-extrabold sm:text-3xl"><CountUp value={s.value} /></dd><p className="text-xs text-slate-500">{s.label}</p></div>
            ))}
          </dl>
          <Link to="/contact" className="btn-primary mt-8">Let's Work Together <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}

