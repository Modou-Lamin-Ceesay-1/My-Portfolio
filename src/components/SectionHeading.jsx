export default function SectionHeading({ kicker, title, text, center }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 className="h2">{title}</h2>
      {text && <p className="lead mt-4">{text}</p>}
    </div>
  )
}
