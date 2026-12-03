interface QA {
  q: string
  a: string
  open?: boolean
}

const QAS: QA[] = [
  {
    q: 'What is the Career Playbook?',
    a: 'A personal guide to your career, built on Alignify’s own alignment model and established personality science, including DISC. It reflects how you naturally behave, what you prefer and what you’re good at, and shows the roles, environments and leadership styles that align with you.',
    open: true,
  },
  {
    q: 'Who is it for?',
    a: 'Anyone who wants to understand where they fit: students, graduates, people changing careers and people growing in their role.',
  },
  {
    q: 'How long does it take?',
    a: 'The questionnaire has 28 questions and you can answer them in your own time. There are no right or wrong answers. Your playbook follows once you’ve finished.',
  },
]

export default function FAQ() {
  return (
    <section className="section section-alt faq-section">
      <div className="frame">
        <div className="faq-wrap">
          <div className="faq-head">
            <span className="label">Common Questions</span>
            <h2 className="section-h" style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>
              Key questions <span className="it">answered.</span>
            </h2>
          </div>
          <div className="faq-list">
            {QAS.map((f, i) => (
              <details key={i} className="qa" open={f.open}>
                <summary>
                  <span className="qt">{f.q}</span>
                  <span className="qx">+</span>
                </summary>
                <div className="ans">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
