import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import SkillCard from './SkillCard.jsx'
import { skills } from '../data/site.js'

export default function SkillsSection() {
  return (
    <section id="skills" className="section scroll-mt-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <SectionHeading kicker="My Skills" title="Tech Skills That Bring Ideas to Life" text="I use modern tools and practical thinking to build user-friendly, reliable software for real businesses." />
          <Link to="/services" className="btn-outline mt-6 !border-brand !text-brand hover:!bg-brand hover:!text-white">Explore Services <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((s) => <SkillCard key={s.name} {...s} />)}
        </div>
      </div>
    </section>
  )
}
