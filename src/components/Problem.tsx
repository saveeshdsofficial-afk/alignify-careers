'use client'

import type { CSSProperties, MouseEvent } from 'react'

interface ChallengeItem {
  num: string
  title: string
  body: string
}

const CHALLENGES: ChallengeItem[] = [
  {
    num: '01',
    title: 'Choosing your next step',
    body: 'Whether it’s your first role or your next move, it’s hard to choose well without knowing how you naturally work and where you’d thrive.',
  },
  {
    num: '02',
    title: 'Advice designed for you',
    body: 'One-on-one career guidance is hard to come by. General advice only goes so far when it doesn’t start with who you are.',
  },
  {
    num: '03',
    title: 'Explaining your strengths',
    body: 'Applications, interviews and reviews ask what you’re good at and where you fit. It’s easier to answer when you actually know.',
  },
]

export default function Problem() {
  function handleMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100
    const y = ((e.clientY - r.top) / r.height) * 100
    e.currentTarget.style.setProperty('--mx', `${x}%`)
    e.currentTarget.style.setProperty('--my', `${y}%`)
  }

  return (
    <section className="section problem-section">
      <div className="frame">
        <div className="section-head centered wide">
          <span className="label">The Challenge</span>
          <h2 className="section-h">
            Career decisions, <span className="it">without a map.</span>
          </h2>
          <p className="section-deck">
            Most career advice is general. It tells you about jobs, not about you. Alignify starts with you.
          </p>
        </div>
        <div className="problem-grid">
          {CHALLENGES.map((p) => (
            <article
              key={p.num}
              className="glass prob-card"
              onMouseMove={handleMove}
              style={{ ['--mx' as string]: '50%', ['--my' as string]: '30%' } as CSSProperties}
            >
              <div className="prob-num">{p.num}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
