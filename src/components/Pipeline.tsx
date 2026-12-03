import type { CSSProperties } from 'react'

// "How it works" — where the insight in the Career Playbook comes from.
export default function Pipeline() {
  return (
    <section className="section section-alt">
      <div className="frame">
        <div className="section-head centered">
          <span className="label">How It Works</span>
          <h2 className="section-h">
            From your answers <span className="it">to your playbook.</span>
          </h2>
          <p className="section-deck">
            No black box. Your playbook comes from the overall pattern of your answers, matched to guidance grounded in communication psychology.
          </p>
        </div>

        <div className="pipeline-grid">
          <AnswersCell />
          <DiscCell />
          <AiCell />
        </div>
      </div>
    </section>
  )
}

function AnswersCell() {
  const rows = [
    { k: 'Pace', v: 'fast-paced or deliberate' },
    { k: 'People', v: 'autonomous or collaborative' },
    { k: 'Trust', v: 'trusting or sceptical' },
    { k: 'Risk', v: 'risk tolerant or risk averse' },
  ]
  return (
    <div className="pipeline-cell">
      <div className="pipeline-step">
        <span className="label num">01</span>
        <span className="label" style={{ color: 'var(--slate-soft)' }}>Answers to scores</span>
      </div>
      <h4>
        Every answer <span className="it">moves a score.</span>
      </h4>
      <p className="desc">
        Each answer feeds Alignify’s own alignment model, which scores how you think, decide, communicate and work.
      </p>
      <div className="cell-mini">
        {rows.map((r) => (
          <div key={r.k} className="mini-row">
            <span className="hi">{r.k}</span>
            <span>{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DiscCell() {
  const bars = [
    { label: 'Dominance', value: 72 },
    { label: 'Influence', value: 18 },
    { label: 'Steadiness', value: 24 },
    { label: 'Conscientiousness', value: 61 },
  ]
  return (
    <div className="pipeline-cell">
      <div className="pipeline-step">
        <span className="label num">02</span>
        <span className="label" style={{ color: 'var(--slate-soft)' }}>Scores to a profile</span>
      </div>
      <h4>
        Your blend, <span className="it">not one answer.</span>
      </h4>
      <p className="desc">
        Across all 28 questions, those scores combine into your overall profile and archetype.
      </p>
      <div className="cell-mini">
        <div className="mini-bar-wrap disc-bars">
          {bars.map((b) => (
            <div key={b.label} className="mini-bar-row">
              <span>{b.label}</span>
              <span className="mini-bar" style={{ ['--w' as string]: `${b.value}%` } as CSSProperties} />
              <span>{b.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AiCell() {
  const app = [
    { letter: 'A', name: 'Alignment' },
    { letter: 'P', name: 'Personality' },
    { letter: 'P', name: 'Playbook' },
  ]
  return (
    <div className="pipeline-cell">
      <div className="pipeline-step">
        <span className="label num">03</span>
        <span className="label" style={{ color: 'var(--slate-soft)' }}>Profile to guidance</span>
      </div>
      <h4>
        Matched to <span className="it">proven guidance.</span>
      </h4>
      <p className="desc">
        Alignify matches your profile to a library of human-written guidance grounded in communication psychology, and builds your playbook from it.
      </p>
      <div className="cell-mini">
        <div className="do-dont">
          {app.map((a) => (
            <div key={a.name} className="dd-row do">
              <span className="marker app-marker">{a.letter}</span>
              <span>{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
