interface MatrixRow {
  letter: string
  name: string
  heading: string
  body: string
}

const MATRIX: MatrixRow[] = [
  {
    letter: 'A',
    name: 'Alignment',
    heading: 'Fit, not guesswork',
    body: 'Alignify looks at how well you fit people, places and roles, instead of leaving it to instinct or a job title.',
  },
  {
    letter: 'P',
    name: 'Personality',
    heading: 'A proven foundation',
    body: 'Built on Alignify’s own alignment model, drawing on established personality science, including DISC.',
  },
  {
    letter: 'P',
    name: 'Playbook',
    heading: 'Insight you can act on',
    body: 'It all becomes practical guidance you can use, not just a personality label.',
  },
]

export default function PCCA() {
  return (
    <section className="section section-alt pcca-section">
      <div className="frame">
        <div className="section-head centered">
          <span className="label">The Solution</span>
          <h2 className="section-h">
            The Alignify <span className="it">model.</span>
          </h2>
          <p className="section-deck">
            Three layers behind every playbook.
          </p>
        </div>

        <div className="pcca-matrix">
          {MATRIX.map((m, i) => (
            <article key={i} className="pcca-row">
              <div className="pcca-letter">
                <span className="pcca-letter-big">{m.letter}</span>
                <span className="pcca-letter-name">{m.name}</span>
              </div>
              <div className="pcca-row-body">
                <h3>{m.heading}</h3>
                <p>{m.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
