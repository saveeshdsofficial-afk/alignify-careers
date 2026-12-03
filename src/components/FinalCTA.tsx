'use client'

import { useId, useState, type FormEvent } from 'react'

// TODO: create a Brevo form and paste its "action" URL here.
// Until then the form shows the success message but sends nothing anywhere.
// (Do NOT reuse the alignify.com sales form URL — its fields are different.)
const QUESTIONNAIRE_FORM_ACTION = ''

interface Field {
  name: string
  label: string
  type: 'email' | 'text'
  placeholder: string
}

const FIELDS: Field[] = [
  { name: 'NAME', label: 'Your name', type: 'text', placeholder: 'First and last name' },
  { name: 'EMAIL', label: 'Email', type: 'email', placeholder: 'you@email.com' },
  { name: 'STAGE', label: 'Where you are now', type: 'text', placeholder: 'Studying, starting out or changing careers' },
]

function PlaybookForm() {
  const [done, setDone] = useState(false)
  const [values, setValues] = useState<Record<string, string>>({})
  const uid = useId()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (QUESTIONNAIRE_FORM_ACTION) {
      void fetch(QUESTIONNAIRE_FORM_ACTION, { method: 'POST', mode: 'no-cors', body: new FormData(e.currentTarget) }).catch(() => {})
    }
    setDone(true)
    setTimeout(() => {
      setDone(false)
      setValues({})
    }, 5000)
  }

  return (
    <form className="cta-form" onSubmit={handleSubmit}>
      <span className="corner tl" />
      <span className="corner tr" />
      <span className="corner bl" />
      <span className="corner br" />
      <h3 className="form-h">
        Start your <span className="it">playbook</span>
      </h3>
      <p className="form-sub">Your own Career Playbook, built from your answers.</p>

      {FIELDS.map((f) => (
        <div key={f.name} className="form-field">
          <label htmlFor={`${uid}-${f.name}`}>{f.label}</label>
          <input
            type={f.type}
            id={`${uid}-${f.name}`}
            name={f.name}
            placeholder={f.placeholder}
            required
            value={values[f.name] ?? ''}
            onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
          />
        </div>
      ))}

      {/* Brevo anti-bot honeypot — must be present and empty */}
      <input
        type="text"
        name="email_address_check"
        defaultValue=""
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
      />
      <input type="hidden" name="locale" value="en" />

      <button type="submit" className="form-btn" disabled={done}>
        {done ? '✓ Thanks – check your inbox' : 'Start your playbook · $19.99'}
      </button>
      <div className="form-foot">One-off payment. Your playbook follows once you’ve answered.</div>
    </form>
  )
}

export default function FinalCTA() {
  return (
    <section className="section" id="get-started">
      <div className="frame">
        <div className="cta-card">
          <div className="get-started-top">
            <div className="cta-eyebrow centered-eyebrow">
              <span className="label">Get Started</span>
            </div>
          </div>

          <div className="cta-inner">
            <div>
              <h2 className="cta-h">
                Start <span className="it">your playbook.</span>
              </h2>
              <p className="cta-deck">Answer 28 questions and get your own Career Playbook. $19.99, one-off.</p>
            </div>

            <PlaybookForm />
          </div>
        </div>
      </div>
    </section>
  )
}
