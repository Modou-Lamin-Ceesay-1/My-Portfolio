import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/site.js'

export default function ProjectsSection() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading kicker="My Portfolio" title="Featured Projects" text="A collection of recent work showcasing my skills in development, design and problem solving." />
          <Link to="/portfolio" className="inline-flex items-center gap-2 text-xs font-bold text-brand">View All Projects <ArrowRight size={14} /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.slice(0, 4).map((p) => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  )
}
