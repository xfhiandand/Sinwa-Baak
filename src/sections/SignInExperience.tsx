import { useEffect, useRef, useState, type FormEvent } from 'react'

type SignInExperienceProps = {
  onBack: () => void
}

export default function SignInExperience({ onBack }: SignInExperienceProps) {
  const [username, setUsername] = useState('')
  const [accessCode, setAccessCode] = useState('')
  const [showCode, setShowCode] = useState(false)
  const [feedback, setFeedback] = useState('')
  const usernameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const focusTimer = window.setTimeout(() => {
      usernameRef.current?.focus({ preventScroll: true })
    }, 650)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onBack()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onBack])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback('The sign-in experience is in preview. Secure authentication will be connected in a later stage.')
  }

  return (
    <section
      className="sign-in-experience"
      id="sinwa-sign-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sinwa-sign-in-title"
      aria-describedby="sinwa-sign-in-description"
    >
      <div className="sign-in-experience__ambient" aria-hidden="true">
        <span className="sign-in-orb sign-in-orb--one" />
        <span className="sign-in-orb sign-in-orb--two" />
        <span className="sign-in-orb sign-in-orb--three" />
        <span className="sign-in-spark sign-in-spark--one" />
        <span className="sign-in-spark sign-in-spark--two" />
      </div>

      <button className="sign-in-back" type="button" onClick={onBack} aria-label="Back to home" title="Back to home">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      <div className="sign-in-panel">
        <div className="sign-in-eyebrow">
          <span className="sign-in-eyebrow__line" />
          <span>SINWA STUDIO</span>
          <span className="sign-in-eyebrow__dot" />
          <span>ACADEMIC ACCESS</span>
          <span className="sign-in-eyebrow__line" />
        </div>

        <div className="sign-in-heading">
          <h1 id="sinwa-sign-in-title">Sign <span>in.</span></h1>
          <p id="sinwa-sign-in-description">
            Welcome back to your academic world.
            <br />
            Enter your credentials to continue your journey.
          </p>
        </div>

        <form className="sign-in-form" onSubmit={handleSubmit}>
          <div className="sign-in-fields">
            <div className="sign-in-field">
              <label className="sign-in-field__label" htmlFor="sinwa-username">USERNAME</label>
              <span className="sign-in-field__control">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                </svg>
                <input
                  id="sinwa-username"
                  ref={usernameRef}
                  type="text"
                  name="username"
                  autoComplete="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value)
                    setFeedback('')
                  }}
                  required
                />
              </span>
            </div>

            <div className="sign-in-field">
              <label className="sign-in-field__label" htmlFor="sinwa-access-code">ACCESS CODE</label>
              <span className="sign-in-field__control">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                </svg>
                <input
                  id="sinwa-access-code"
                  type={showCode ? 'text' : 'password'}
                  name="accessCode"
                  autoComplete="one-time-code"
                  placeholder="Enter your access code"
                  value={accessCode}
                  onChange={(event) => {
                    setAccessCode(event.target.value)
                    setFeedback('')
                  }}
                  required
                />
                <button
                  className="sign-in-code-toggle"
                  type="button"
                  onClick={() => setShowCode((visible) => !visible)}
                  aria-label={showCode ? 'Hide access code' : 'Show access code'}
                  aria-pressed={showCode}
                >
                  {showCode ? 'HIDE' : 'SHOW'}
                </button>
              </span>
            </div>
          </div>

          <div className="sign-in-actions">
            <button className="sign-in-continue" type="submit">
              <span>Continue</span>
              <span className="sign-in-continue__arrow" aria-hidden="true">↗</span>
            </button>
            <button
              className="sign-in-sign-up"
              type="button"
              onClick={() => setFeedback('Account registration will be available in a later stage.')}
            >
              Sign Up <span aria-hidden="true">＋</span>
            </button>
          </div>

          <p className="sign-in-feedback" role="status" aria-live="polite">
            {feedback || 'Secure campus access · Authentication will be enabled in the next stage.'}
          </p>
        </form>

        <div className="sign-in-panel__footer">
          <span>ONE SPACE. EVERY ACADEMIC MOMENT.</span>
          <span className="sign-in-panel__footer-mark" aria-hidden="true">✳</span>
          <span>© SINWA STUDIO</span>
        </div>
      </div>
    </section>
  )
}
