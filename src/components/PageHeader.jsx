import SectionHeading from './SectionHeading.jsx'

export default function PageHeader({ kicker, title, text }) {
  return (
    <div className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white">
      <div className="container-x py-14 lg:py-20"><SectionHeading kicker={kicker} title={title} text={text} /></div>
    </div>
  )
}
