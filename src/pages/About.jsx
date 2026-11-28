import PageHeader from '../components/PageHeader.jsx'
import AboutSection from '../components/AboutSection.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import CTA from '../components/CTA.jsx'
import { site } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageHeader kicker="About" title={`Meet ${site.first}`} text={`${site.role} at ${site.company}, based in ${site.location}.`} />
      <AboutSection />
      <SkillsSection />
      <CTA />
    </>
  )
}
