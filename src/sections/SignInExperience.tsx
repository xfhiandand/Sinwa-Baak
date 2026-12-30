import { useEffect, useRef, useState, type FormEvent } from 'react'
import './SignInAuth.css'
import { registerUser, signInWithProfile, type RequestedRole, type UserProfile } from '../lib/authService'

type SignInExperienceProps = {
  onBack: () => void
  onAuthenticated: (profile: UserProfile) => void
}

type AuthMode = 'sign-in' | 'sign-up'
type FeedbackTone = 'default' | 'success' | 'error' | 'pending'

const roleOptions: { value: RequestedRole; label: string }[] = [
  { value: 'mahasiswa', label: 'Mahasiswa' },
  { value: 'dosen', label: 'Dosen' },
  { value: 'akademik', label: 'Akademik' },
]

export default function SignInExperience({ onBack, onAuthenticated }: SignInExperienceProps) {
  const [mode, setMode] = useState<AuthMode>('sign-in')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [requestedRole, setRequestedRole] = useState<RequestedRole>('mahasiswa')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [feedbackTone, setFeedbackTone] = useState<FeedbackTone>('default')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successProfile, setSuccessProfile] = useState<UserProfile | null>(null)
  const [isSuccessExiting, setIsSuccessExiting] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const focusTimer = window.setTimeout(() => {
      emailRef.current?.focus({ preventScroll: true })
    }, 420)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting && !isSuccessExiting) onBack()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onBack, isSubmitting, isSuccessExiting, mode])

  useEffect(() => {
    if (!successProfile || !isSuccessExiting) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(
      () => onAuthenticated(successProfile),
      prefersReducedMotion ? 80 : 820,
    )

    return () => window.clearTimeout(timer)
  }, [successProfile, isSuccessExiting, onAuthenticated])

  const clearFeedback = () => {
    setFeedback('')
    setFeedbackTone('default')
  }

  const switchMode = (nextMode: AuthMode) => {
    if (isSubmitting) return
    setMode(nextMode)
    clearFeedback()
    setPassword('')
    setConfirmPassword('')
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    setIsSubmitting(true)
    clearFeedback()

    try {
      if (mode === 'sign-in') {
        const result = await signInWithProfile(email, password)

        if (result.kind === 'pending') {
          setFeedbackTone('pending')
          setFeedback('Your account is waiting for administrator approval. You can sign in after your access has been activated.')
          return
        }

        const displayName = result.profile.fullName?.trim() || result.profile.email
        setFeedbackTone('success')
        setFeedback(`Identity verified. Preparing your academic space, ${displayName}.` )
        setSuccessProfile(result.profile)
        setIsSuccessExiting(true)
      } else {
        if (password.length < 8) {
          setFeedbackTone('error')
          setFeedback('Please choose a password with at least 8 characters.')
          return
        }
        if (password !== confirmPassword) {
          setFeedbackTone('error')
          setFeedback('Your password confirmation does not match.')
          return
        }

        await registerUser({ fullName, email, password, requestedRole })
        setPassword('')
        setConfirmPassword('')
        setFeedbackTone('pending')
        setFeedback('Your account has been created. It is now waiting for administrator approval before access is activated.')
      }
    } catch (error) {
      setFeedbackTone('error')
      setFeedback(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const isSignUp = mode === 'sign-up'

  return (
    <section
      className={`sign-in-experience${isSignUp ? ' sign-in-experience--signup' : ''}${isSuccessExiting ? ' sign-in-experience--success-exit' : ''}`}
      id="sinwa-sign-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sinwa-sign-in-title"
      aria-describedby="sinwa-sign-in-description"
      aria-hidden={isSuccessExiting}
    >
      <div className="sign-in-experience__ambient" aria-hidden="true">
        <span className="sign-in-orb sign-in-orb--one" />
        <span className="sign-in-orb sign-in-orb--two" />
        <span className="sign-in-orb sign-in-orb--three" />
        <span className="sign-in-spark sign-in-spark--one" />
        <span className="sign-in-spark sign-in-spark--two" />
      </div>

      <button className="sign-in-back" type="button" onClick={onBack} aria-label="Back to home" title="Back to home" disabled={isSubmitting || isSuccessExiting}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      <div className="sign-in-panel">
        <div className="sign-in-eyebrow">
          <span className="sign-in-eyebrow__line" />
          <span>SINWA STUDIO</span>
          <span className="sign-in-eyebrow__dot" />
          <span>{isSignUp ? 'CREATE YOUR ACCOUNT' : 'ACADEMIC ACCESS'}</span>
          <span className="sign-in-eyebrow__line" />
        </div>

        <div className="sign-in-heading">
          <h1 id="sinwa-sign-in-title">{isSignUp ? <>Join <span>us.</span></> : <>Sign <span>in.</span></>}</h1>
          <p id="sinwa-sign-in-description">
            {isSignUp
              ? <>Create your SINWA STUDIO account.<br />Your academic journey starts here.</>
              : <>Welcome back to your academic world.<br />Enter your email and password to continue.</>}
          </p>
        </div>

        <form className={`sign-in-form${isSignUp ? ' sign-in-form--signup' : ''}`} onSubmit={handleSubmit} noValidate={false}>
          <div className={`sign-in-fields${isSignUp ? ' sign-in-fields--signup' : ''}`}>
            {isSignUp && (
              <div className="sign-in-field">
                <label className="sign-in-field__label" htmlFor="sinwa-full-name">FULL NAME</label>
                <span className="sign-in-field__control">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 21a8 8 0 0 0-16 0" />
                    <circle cx="12" cy="8" r="4" />
                  </svg>
                  <input
                    id="sinwa-full-name"
                    type="text"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(event) => { setFullName(event.target.value); clearFeedback() }}
                    minLength={2}
                    maxLength={100}
                    required
                  />
                </span>
              </div>
            )}

            <div className="sign-in-field">
              <label className="sign-in-field__label" htmlFor="sinwa-email">EMAIL ADDRESS</label>
              <span className="sign-in-field__control">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <input
                  id="sinwa-email"
                  ref={emailRef}
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(event) => { setEmail(event.target.value); clearFeedback() }}
                  required
                  disabled={isSuccessExiting}
                />
              </span>
            </div>

            {isSignUp && (
              <div className="sign-in-field">
                <label className="sign-in-field__label" htmlFor="sinwa-requested-role">ACCOUNT TYPE</label>
                <span className="sign-in-field__control sign-in-field__control--select">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="10" cy="7" r="4" />
                    <path d="M20 8v6m-3-3h6" />
                  </svg>
                  <select
                    id="sinwa-requested-role"
                    name="requestedRole"
                    className="sign-in-role-select"
                    value={requestedRole}
                    onChange={(event) => { setRequestedRole(event.target.value as RequestedRole); clearFeedback() }}
                    required
                    disabled={isSuccessExiting}
                  >
                    {roleOptions.map((role) => <option key={role.value} value={role.value}>{role.label}</option>)}
                  </select>
                </span>
              </div>
            )}

            <div className="sign-in-field">
              <label className="sign-in-field__label" htmlFor="sinwa-password">PASSWORD</label>
              <span className="sign-in-field__control">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                </svg>
                <input
                  id="sinwa-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => { setPassword(event.target.value); clearFeedback() }}
                  minLength={8}
                  required
                  disabled={isSuccessExiting}
                />
                <button
                  className="sign-in-code-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? 'HIDE' : 'SHOW'}
                </button>
              </span>
            </div>

            {isSignUp && (
              <div className="sign-in-field sign-in-field--wide">
                <label className="sign-in-field__label" htmlFor="sinwa-confirm-password">CONFIRM PASSWORD</label>
                <span className="sign-in-field__control">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                  </svg>
                  <input
                    id="sinwa-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    autoComplete="new-password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(event) => { setConfirmPassword(event.target.value); clearFeedback() }}
                    minLength={8}
                    required
                  />
                  <button
                    className="sign-in-code-toggle"
                    type="button"
                    onClick={() => setShowConfirmPassword((visible) => !visible)}
                    aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                    aria-pressed={showConfirmPassword}
                  >
                    {showConfirmPassword ? 'HIDE' : 'SHOW'}
                  </button>
                </span>
              </div>
            )}
          </div>

          <div className={`sign-in-actions${isSignUp ? ' sign-in-actions--signup' : ''}`}>
            <button className="sign-in-continue" type="submit" disabled={isSubmitting || isSuccessExiting}>
              <span>{isSubmitting ? (isSignUp ? 'Creating account…' : 'Signing in…') : (isSignUp ? 'Create Account' : 'Continue')}</span>
              <span className="sign-in-continue__arrow" aria-hidden="true">{isSubmitting ? '•••' : '↗'}</span>
            </button>
            {!isSignUp && (
              <button
                className="sign-in-sign-up"
                type="button"
                onClick={() => switchMode('sign-up')}
                disabled={isSubmitting || isSuccessExiting}
              >
                Sign Up <span aria-hidden="true">＋</span>
              </button>
            )}
          </div>

          {isSignUp && (
            <p className="sign-in-registration-note">New accounts are reviewed by the SINWA STUDIO administrator before access is activated.</p>
          )}

          <p className={`sign-in-feedback sign-in-feedback--${feedbackTone}`} role="status" aria-live="polite">
            {feedback || (isSignUp
              ? 'Choose your account type. Administrator access is assigned separately.'
              : 'Secure campus access · Sign in with your registered email.')}
          </p>

          {isSignUp && (
            <div className="sign-in-mode-switch">
              <span>Already have an account?</span>
              <button type="button" onClick={() => switchMode('sign-in')} disabled={isSubmitting || isSuccessExiting}>Sign In</button>
            </div>
          )}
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
