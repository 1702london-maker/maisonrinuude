const STEPS = [
  {
    n: '01',
    title: 'Discovery Call',
    body: 'We learn your vision, lifestyle, and budget — no pressure, no obligation.',
  },
  {
    n: '02',
    title: 'Design Proposal',
    body: 'A tailored scope and investment outline delivered within 48 hours.',
  },
  {
    n: '03',
    title: 'Concept & Sourcing',
    body: 'Mood boards, space plans, and curated selections presented in a studio session.',
  },
  {
    n: '04',
    title: 'Procurement',
    body: 'We handle every order, track every shipment, resolve every issue.',
  },
  {
    n: '05',
    title: 'Installation Day',
    body: 'Our team manages the reveal from delivery to final styling.',
  },
]

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="section-label">How We Work</div>
      <h2 className="section-heading">
        A considered process,<br />from first call to final install
      </h2>
      <div className="process-steps">
        {STEPS.map(s => (
          <div className="process-step" key={s.n}>
            <div className="step-num">{s.n}</div>
            <div className="step-title">{s.title}</div>
            <p className="step-body">{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
