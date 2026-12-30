import { useEffect, useRef, useState } from 'react'
import type { UserProfile } from '../lib/authService'
import './DashboardExperience.css'

type DashboardExperienceProps = {
  profile: UserProfile
  initialPhase?: 'welcome' | 'dashboard'
  onSignOut: () => Promise<void>
}

type IconName = 'krs' | 'students' | 'classes' | 'exams' | 'kpat' | 'news' | 'calendar' | 'archive' | 'grades' | 'reports'

type DashboardModule = {
  number: string
  key: string
  title: string
  subtitle: string
  description: string
  icon: IconName
}

const modules: DashboardModule[] = [
  {
    number: '01', key: 'krs', title: 'KRS', subtitle: 'Kartu Rencana Studi',
    description: 'Plan your semester, shape your study path, and keep every academic choice in one place.', icon: 'krs',
  },
  {
    number: '02', key: 'students', title: 'Mahasiswa Aktif', subtitle: 'Student Directory',
    description: 'A clear overview of active student records and academic profiles.', icon: 'students',
  },
  {
    number: '03', key: 'classes', title: 'Jadwal Perkuliahan', subtitle: 'Class Schedules',
    description: 'Stay in sync with weekly classes, rooms, and teaching sessions.', icon: 'classes',
  },
  {
    number: '04', key: 'exams', title: 'Jadwal Ujian', subtitle: 'Exam Schedules',
    description: 'Everything about exam dates, sessions, and room assignments.', icon: 'exams',
  },
  {
    number: '05', key: 'kpat', title: 'KPAT', subtitle: 'Kuliah Pendek Alih Tahun',
    description: 'A dedicated space for short academic programs and inter-year courses.', icon: 'kpat',
  },
  {
    number: '06', key: 'news', title: 'Pengumuman', subtitle: 'Campus Announcements',
    description: 'Important updates and official information from your campus.', icon: 'news',
  },
  {
    number: '07', key: 'calendar', title: 'Kalender Akademik', subtitle: 'Academic Calendar',
    description: 'Keep track of semesters, important dates, and academic milestones.', icon: 'calendar',
  },
  {
    number: '08', key: 'archive', title: 'Arsip', subtitle: 'Academic Archive',
    description: 'A more organized home for academic documents and records.', icon: 'archive',
  },
  {
    number: '09', key: 'grades', title: 'Nilai', subtitle: 'Academic Results',
    description: 'Follow academic results and learning progress throughout the journey.', icon: 'grades',
  },
  {
    number: '10', key: 'reports', title: 'Perekapan', subtitle: 'Academic Reports',
    description: 'Bring academic information together in clear, useful summaries.', icon: 'reports',
  },
]

function DashboardIcon({ name }: { name: IconName }) {
  let artwork

  switch (name) {
    case 'krs':
      artwork = <><path d="M5 3.8h9l5 5V20a1.8 1.8 0 0 1-1.8 1.8H5A1.8 1.8 0 0 1 3.2 20V5.6A1.8 1.8 0 0 1 5 3.8Z" /><path d="M14 3.8v5h5M7.5 13h9M7.5 16.5h6" /><path d="m7.5 9.3 1.1 1.1 2.2-2.2" /></>
      break
    case 'students':
      artwork = <><circle cx="9" cy="8" r="3.2" /><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3.1 3.1 0 0 1 0 6M17 15a5 5 0 0 1 4 4.8" /></>
      break
    case 'classes':
      artwork = <><rect x="3" y="4.5" width="18" height="16" rx="2.2" /><path d="M8 2.5v4M16 2.5v4M3 9.5h18M7 13h4M7 16.5h7" /></>
      break
    case 'exams':
      artwork = <><rect x="4" y="3.5" width="16" height="18" rx="2" /><path d="M8 3.5v-1M16 3.5v-1M8 9h8M8 13h5M8 17h3" /><path d="m15.5 15.5 1.3 1.3 2.8-3" /></>
      break
    case 'kpat':
      artwork = <><path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z" /><path d="M6.5 9.3v5.2c3.4 2.5 7.6 2.5 11 0V9.3M21 7.5v6" /><path d="M8 18.5h8" /></>
      break
    case 'news':
      artwork = <><path d="M5 3.5h12a2 2 0 0 1 2 2v15H6a3 3 0 0 1-3-3V5.5a2 2 0 0 1 2-2Z" /><path d="M7 8h8M7 11.5h10M7 15h6M7 18h5" /></>
      break
    case 'calendar':
      artwork = <><rect x="3" y="4.5" width="18" height="17" rx="2" /><path d="M8 2.5v4M16 2.5v4M3 9.5h18M7.5 13h2M12 13h2M16.5 13h.1M7.5 17h2M12 17h2" /></>
      break
    case 'archive':
      artwork = <><path d="M3 5h18v4H3zM5 9v11h14V9M9 13h6" /><path d="M7 5V3h10v2" /></>
      break
    case 'grades':
      artwork = <><path d="m12 3 2.6 5.3 5.9.9-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3Z" /><path d="m9.2 12.2 1.8 1.8 3.8-4" /></>
      break
    case 'reports':
      artwork = <><path d="M4 20.5V11M10 20.5V4M16 20.5v-7M22 20.5H2" /><path d="m3.5 8 6-4 6 6 5-5" /></>
      break
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {artwork}
    </svg>
  )
}

function getRoleLabel(role: UserProfile['role']) {
  const labels: Record<UserProfile['role'], string> = {
    mahasiswa: 'Mahasiswa',
    dosen: 'Dosen',
    akademik: 'Akademik',
    admin: 'Administrator',
    pending: 'Pending',
  }
  return labels[role]
}

export default function DashboardExperience({ profile, initialPhase = 'welcome', onSignOut }: DashboardExperienceProps) {
  const [phase, setPhase] = useState<'welcome' | 'welcome-exit' | 'dashboard' | 'signing-out'>(initialPhase)
  const [notice, setNotice] = useState('')
  const [confirmSignOut, setConfirmSignOut] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeModuleIndex, setActiveModuleIndex] = useState(0)
  const noticeTimer = useRef<number | null>(null)
  const displayName = profile.fullName?.trim() || profile.email
  const firstName = displayName.split(/\s+/)[0]
  const identityLabel = `${displayName} · ${getRoleLabel(profile.role)} · ACTIVE`

  useEffect(() => {
    if (initialPhase === 'dashboard') {
      setPhase('dashboard')
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveWelcome = window.setTimeout(() => setPhase('welcome-exit'), reducedMotion ? 1700 : 3900)
    const showDashboard = window.setTimeout(() => setPhase('dashboard'), reducedMotion ? 1800 : 4750)

    return () => {
      window.clearTimeout(leaveWelcome)
      window.clearTimeout(showDashboard)
      if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
    }
  }, [initialPhase])

  useEffect(() => () => {
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
  }, [])

  const scrollCarousel = (direction: -1 | 1) => {
    const viewport = carouselRef.current
    const firstCard = viewport?.querySelector<HTMLElement>('.dashboard-card')
    if (!viewport || !firstCard) return
    const track = viewport.querySelector<HTMLElement>('.dashboard-carousel__track')
    const gap = track ? Number.parseFloat(window.getComputedStyle(track).columnGap || '14') || 14 : 14
    viewport.scrollBy({ left: direction * (firstCard.getBoundingClientRect().width + gap), behavior: 'smooth' })
  }

  const handleCarouselScroll = () => {
    const viewport = carouselRef.current
    if (!viewport) return
    const cards = Array.from(viewport.querySelectorAll<HTMLElement>('.dashboard-card'))
    if (!cards.length) return
    const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect()
      const center = rect.left + rect.width / 2
      const distance = Math.abs(center - viewportCenter)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = index
      }
    })
    setActiveModuleIndex(nearestIndex)
  }

  const scrollToModule = (index: number) => {
    const viewport = carouselRef.current
    const card = viewport?.querySelectorAll<HTMLElement>('.dashboard-card')[index]
    if (!viewport || !card) return
    const viewportLeft = viewport.getBoundingClientRect().left
    const cardLeft = card.getBoundingClientRect().left
    viewport.scrollTo({ left: viewport.scrollLeft + cardLeft - viewportLeft, behavior: 'smooth' })
  }

  const handleModuleClick = (title: string) => {
    setNotice(`${title} will be available in the next development stage.`)
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(''), 3000)
  }

  const handleConfirmSignOut = async () => {
    if (isSigningOut) return
    setIsSigningOut(true)
    setConfirmSignOut(false)
    setPhase('signing-out')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    await new Promise((resolve) => window.setTimeout(resolve, reducedMotion ? 50 : 650))

    try {
      await onSignOut()
    } catch {
      setPhase('dashboard')
      setIsSigningOut(false)
      setNotice('We could not sign you out. Please try again.')
    }
  }

  return (
    <section className={`dashboard-experience dashboard-experience--${phase}`} aria-label="SINWA STUDIO dashboard">
      {phase === 'welcome' || phase === 'welcome-exit' ? (
        <div className={`dashboard-welcome${phase === 'welcome-exit' ? ' dashboard-welcome--leaving' : ''}`} aria-live="polite">
          <div className="dashboard-welcome__content">
            <p className="dashboard-welcome__eyebrow">YOUR ACADEMIC EXPERIENCE</p>
            <h1 className="dashboard-welcome__title">
              <span>Hey,</span>
              <span>{firstName}.</span>
            </h1>
            <p className="dashboard-welcome__line">Welcome to <em>SINWA STUDIO.</em></p>
            <p className="dashboard-welcome__caption">Your campus. Your journey. All connected.</p>
          </div>
          <span className="dashboard-welcome__orbit dashboard-welcome__orbit--one" aria-hidden="true" />
          <span className="dashboard-welcome__orbit dashboard-welcome__orbit--two" aria-hidden="true" />
        </div>
      ) : null}

      <div className="dashboard-shell" aria-hidden={phase !== 'dashboard'}>
        <header className="dashboard-topbar">
          <div className="dashboard-wordmark">
            <span className="dashboard-wordmark__name">SINWA STUDIO</span>
            <span className="dashboard-wordmark__context">
              <span className="dashboard-wordmark__status" aria-hidden="true" />
              {identityLabel}
            </span>
          </div>
          <button
            className="dashboard-signout"
            type="button"
            onClick={() => setConfirmSignOut(true)}
            disabled={isSigningOut || phase !== 'dashboard'}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 17l5-5-5-5M15 12H3M21 4v16" /></svg>
            <span>Sign Out</span>
          </button>
        </header>

        <div className="dashboard-intro">
          <p className="dashboard-intro__eyebrow"><span /> ACADEMIC SERVICES</p>
          <h2>Your academic space.<br /><em>Everything starts here.</em></h2>
          <p className="dashboard-intro__description">One thoughtful space for every part of your academic journey.</p>
        </div>

        <section className="dashboard-carousel" aria-label="Academic modules">
          <div className="dashboard-carousel__heading">
            <div className="dashboard-carousel__heading-copy">
              <p className="dashboard-carousel__eyebrow">EXPLORE YOUR SERVICES</p>
              <h3>One campus. <em>Every possibility.</em></h3>
            </div>
            <div className="dashboard-carousel__controls" aria-label="Carousel controls">
              <button type="button" onClick={() => scrollCarousel(-1)} aria-label="Previous modules" disabled={phase !== 'dashboard'}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button type="button" onClick={() => scrollCarousel(1)} aria-label="Next modules" disabled={phase !== 'dashboard'}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
          <div className="dashboard-carousel__viewport" ref={carouselRef} onScroll={handleCarouselScroll}>
            <div className="dashboard-carousel__track">
              {modules.map((item, index) => (
                <button
                  className={`dashboard-card dashboard-card--${item.key}`}
                  key={item.key}
                  type="button"
                  onClick={() => handleModuleClick(item.title)}
                  style={{ animationDelay: `${index * 65}ms` }}
                  aria-label={`${item.title}. ${item.description}`}
                  disabled={phase !== 'dashboard'}
                >
                  <span className="dashboard-card__shine" aria-hidden="true" />
                  <span className="dashboard-card__number">{item.number}</span>
                  <span className="dashboard-card__icon"><DashboardIcon name={item.icon} /></span>
                  <span className="dashboard-card__copy">
                    <strong className="dashboard-card__title">{item.title}</strong>
                    <span className="dashboard-card__subtitle">{item.subtitle}</span>
                    <span className="dashboard-card__description">{item.description}</span>
                  </span>
                  <span className="dashboard-card__bottom">
                    <span>EXPLORE MODULE</span>
                    <span className="dashboard-card__arrow" aria-hidden="true">↗</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="dashboard-carousel__footer">
            <div className="dashboard-carousel__pagination" aria-label="Choose a module">
              {modules.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  className={index === activeModuleIndex ? 'is-active' : ''}
                  onClick={() => scrollToModule(index)}
                  aria-label={`Go to ${item.title}`}
                  aria-current={index === activeModuleIndex ? 'step' : undefined}
                  disabled={phase !== 'dashboard'}
                />
              ))}
            </div>
            <span className="dashboard-carousel__count"><strong>{String(activeModuleIndex + 1).padStart(2, '0')}</strong> / {String(modules.length).padStart(2, '0')}</span>
            <span className="dashboard-carousel__hint">SWIPE OR USE ARROWS TO EXPLORE</span>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>ONE SPACE. EVERY ACADEMIC MOMENT.</span>
          <span>© SINWA STUDIO</span>
        </footer>
      </div>

      {confirmSignOut && (
        <div className="dashboard-signout-overlay" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !isSigningOut) setConfirmSignOut(false)
        }}>
          <section className="dashboard-signout-dialog" role="dialog" aria-modal="true" aria-labelledby="dashboard-signout-title">
            <span className="dashboard-signout-dialog__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M10 17l5-5-5-5M15 12H3M21 4v16" /></svg>
            </span>
            <h2 id="dashboard-signout-title">Leaving so soon?</h2>
            <p>Your session will end and you will return to the SINWA STUDIO home page.</p>
            <div className="dashboard-signout-dialog__actions">
              <button type="button" onClick={() => setConfirmSignOut(false)} disabled={isSigningOut}>Stay here</button>
              <button type="button" onClick={handleConfirmSignOut} disabled={isSigningOut}>
                {isSigningOut ? 'Signing out…' : 'Sign Out'}
              </button>
            </div>
          </section>
        </div>
      )}

      {notice && <div className="dashboard-toast" role="status" aria-live="polite">{notice}</div>}
    </section>
  )
}
