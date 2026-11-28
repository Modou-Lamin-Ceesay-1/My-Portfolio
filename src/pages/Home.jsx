import Hero from '../components/Hero.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import AboutSection from '../components/AboutSection.jsx'
import ProjectsSection from '../components/ProjectsSection.jsx'
import CTA from '../components/CTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsSection />
      <AboutSection preview />
      <ProjectsSection />
      <CTA />
    </>
  )
}
