'use client'

import { useState } from 'react'

interface Highlight {
  sections: string
  title: string
  body: string
}

const HIGHLIGHTS: Highlight[] = [
  {
    sections: 'Sections 01–02',
    title: 'Your archetype, in detail',
    body: 'Your personality profile and archetype, the traits behind them, and how they show up at work.',
  },
  {
    sections: 'Sections 04–05',
    title: 'What energises and drains you',
    body: 'The work that gives you momentum, and the conditions that quietly wear you down.',
  },
  {
    sections: 'Sections 07 and 11',
    title: 'An honest outside view',
    body: 'Your blind spots, and how others actually experience you, including where you might be misread.',
  },
  {
    sections: 'Sections 13–15',
    title: 'Where you’ll thrive',
    body: 'The environments that bring out your best, the ones that drain you, and the types of roles that align with you.',
  },
  {
    sections: 'Sections 19–20',
    title: 'Your career, on a page',
    body: 'The patterns to watch in your career journey, brought together into one clear synthesis.',
  },
  {
    sections: 'Section 21',
    title: 'Roles matched to your profile',
    body: 'Specific roles that fit you, with why each one suits you and where that work is in demand in your area.',
  },
]

export function CareerPlaybook() {
  return (
    <section className="section solutions-section">
      <div className="frame">
        <div className="section-head centered">
          <span className="label">The Career Playbook</span>
          <h2 className="section-h">
            21 sections, <span className="it">written about you.</span>
          </h2>
          <p className="section-deck">
            Not a personality label. A personal guide to your career, built from your own answers.
          </p>
        </div>

        <div className="glass guide-card">
          <div className="guide-grid">
            {HIGHLIGHTS.map((h) => (
              <div key={h.title} className="guide-item">
                <span className="guide-sections">{h.sections}</span>
                <h4>{h.title}</h4>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
          <p className="guide-foot">
            Plus your working behaviours, strengths, motivations, communication and leadership style, how you handle pressure and what fulfilment looks like for you.
          </p>
        </div>
      </div>
    </section>
  )
}

type Plan = 'individual' | 'organisation'

export default function Pricing() {
  const [plan, setPlan] = useState<Plan>('individual')
  const individual = plan === 'individual'

  return (
    <section className="section solutions-section" id="pricing">
      <div className="frame">
        <div className="section-head centered">
          <span className="label">The Pricing</span>
          <h2 className="section-h">
            One alignment engine – <br />
            <span className="it">a unique playbook for everyone.</span>
          </h2>
          <p className="section-deck">One questionnaire, one personal playbook. Yours to keep.</p>
        </div>

        <div className="pricing-toggle-wrap">
          <div className="audience-toggle" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={individual}
              className={individual ? 'active' : ''}
              onClick={() => setPlan('individual')}
            >
              Individual
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!individual}
              className={!individual ? 'active' : ''}
              onClick={() => setPlan('organisation')}
            >
              Organisation
            </button>
          </div>
        </div>

        <div className="pricing-grid single">
          {individual ? (
            <article className="price-card dark audience-card individual">
              <span className="audience-pill">One-off</span>
              <span className="price-eyebrow">Your own Career Playbook</span>
              <div className="audience-price">$19.99</div>
              <span className="price-rider">
                Answer 28 questions in your own time and your playbook follows. Yours to keep and come back to.
              </span>
              <a href="#get-started" className="form-btn audience-btn">Start your playbook</a>
            </article>
          ) : (
            <article className="price-card dark audience-card">
              <span className="audience-pill">For organisations</span>
              <span className="price-eyebrow">Group access</span>
              <div className="audience-price">Get a quote</div>
              <span className="price-rider">
                Give your students, graduates or team their own Career Playbook, run from one portal.
              </span>
              <a href="mailto:careers@alignify.com" className="form-btn audience-btn">Get in touch</a>
            </article>
          )}
        </div>
      </div>
    </section>
  )
}
