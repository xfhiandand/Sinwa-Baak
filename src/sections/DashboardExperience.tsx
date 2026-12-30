import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { UserProfile } from '../lib/authService'
import './DashboardExperience.css'

type DashboardExperienceProps = {
  profile: UserProfile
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

export default function DashboardExperience({ profile }: DashboardExperienceProps) {
  const [phase, setPhase] = useState<'welcome' | 'welcome-exit' | 'dashboard'>('welcome')
  const [notice, setNotice] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const noticeTimer = useRef<number | null>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({ pointerId: -1, startX: 0, startScrollLeft: 0, moved: false })
  const displayName = profile.fullName?.trim() || profile.email
  const identityLabel = `${displayName} · ${getRoleLabel(profile.role)} · ACTIVE`

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveWelcome = window.setTimeout(() => setPhase('welcome-exit'), reducedMotion ? 1700 : 3900)
    const showDashboard = window.setTimeout(() => setPhase('dashboard'), reducedMotion ? 1800 : 4750)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.clearTimeout(leaveWelcome)
      window.clearTimeout(showDashboard)
      if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const handleModuleClick = (title: string) => {
    setNotice(`${title} will be available in the next development stage.`)
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(''), 3000)
  }

  const updateActiveIndex = () => {
    const rail = railRef.current
    if (!rail) return
    const cards = Array.from(rail.children) as HTMLElement[]
    if (!cards.length) return
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - rail.scrollLeft)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = index
      }
    })
    setActiveIndex((current) => current === nearestIndex ? current : nearestIndex)
  }

  const scrollToModule = (index: number) => {
    const rail = railRef.current
    const card = rail?.children[index] as HTMLElement | undefined
    if (!rail || !card) return
    rail.scrollTo({ left: card.offsetLeft, behavior: 'smooth' })
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const rail = railRef.current
    if (!rail) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: rail.scrollLeft,
      moved: false,
    }
    rail.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    const rail = railRef.current
    if (!rail || drag.pointerId !== event.pointerId || !event.buttons) return
    const delta = event.clientX - drag.startX
    if (Math.abs(delta) > 5) drag.moved = true
    if (drag.moved) rail.scrollLeft = drag.startScrollLeft - delta
  }

  const finishPointerDrag = (event: PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current
    const drag = dragRef.current
    if (drag.pointerId !== event.pointerId) return
    dragRef.current.pointerId = -1
    if (rail?.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId)
    if (drag.moved) window.setTimeout(updateActiveIndex, 40)
  }

  const handleCardClick = (title: string) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false
      return
    }
    handleModuleClick(title)
  }

  const handleRailKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollToModule(Math.min(modules.length - 1, activeIndex + 1))
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollToModule(Math.max(0, activeIndex - 1))
    }
  }

  return (
    <section className={`dashboard-experience dashboard-experience--${phase}`} aria-label="SINWA STUDIO dashboard">
      {phase !== 'dashboard' && (
        <div className={`dashboard-welcome${phase === 'welcome-exit' ? ' dashboard-welcome--leaving' : ''}`} aria-live="polite">
          <div className="dashboard-welcome__content">
            <p className="dashboard-welcome__eyebrow">YOUR ACADEMIC EXPERIENCE</p>
            <h1 className="dashboard-welcome__title">
              <span>Hey,</span>
              <span>{displayName.split(/\s+/)[0]}.</span>
            </h1>
            <p className="dashboard-welcome__line">Welcome to <em>SINWA STUDIO.</em></p>
            <p className="dashboard-welcome__caption">Your campus. Your journey. All connected.</p>
          </div>
          <span className="dashboard-welcome__orbit dashboard-welcome__orbit--one" aria-hidden="true" />
          <span className="dashboard-welcome__orbit dashboard-welcome__orbit--two" aria-hidden="true" />
        </div>
      )}

      <div className="dashboard-shell" aria-hidden={phase !== 'dashboard'}>
        <header className="dashboard-topbar">
          <div className="dashboard-wordmark">
            <span className="dashboard-wordmark__name">SINWA STUDIO</span>
            <span className="dashboard-wordmark__context">
              <span className="dashboard-wordmark__status" aria-hidden="true" />
              {identityLabel}
            </span>
          </div>
        </header>

        <div className="dashboard-intro">
          <p className="dashboard-intro__eyebrow"><span /> ACADEMIC SERVICES</p>
          <h2>Your academic space.<br /><em>Everything starts here.</em></h2>
          <p className="dashboard-intro__description">Swipe through your academic workspace.</p>
        </div>

        <section className="dashboard-carousel-panel" aria-label="Academic service carousel">
          <div className="dashboard-carousel-panel__header">
            <div className="dashboard-carousel-panel__heading">
              <span className="dashboard-carousel-panel__eyebrow">EXPLORE YOUR WORKSPACE</span>
              <strong>{String(activeIndex + 1).padStart(2, '0')} <span>/</span> {String(modules.length).padStart(2, '0')}</strong>
            </div>
            <div className="dashboard-carousel-panel__controls">
              <button
                className="dashboard-carousel-arrow"
                type="button"
                onClick={() => scrollToModule(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous menu"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                className="dashboard-carousel-arrow"
                type="button"
                onClick={() => scrollToModule(Math.min(modules.length - 1, activeIndex + 1))}
                disabled={activeIndex === modules.length - 1}
                aria-label="Next menu"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>

          <div
            className="dashboard-carousel-viewport"
            ref={railRef}
            role="region"
            aria-label="Academic menus. Use left and right arrow keys or swipe horizontally."
            tabIndex={0}
            onScroll={updateActiveIndex}
            onKeyDown={handleRailKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={finishPointerDrag}
          >
            {modules.map((item, index) => (
              <button
                className={`dashboard-card dashboard-card--${item.key}${activeIndex === index ? ' is-active' : ''}`}
                key={item.key}
                type="button"
                onClick={() => handleCardClick(item.title)}
                aria-label={`${item.title}. ${item.description}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                style={{ animationDelay: `${index * 65}ms` }}
              >
                <span className="dashboard-card__number">{item.number}</span>
                <span className="dashboard-card__icon"><DashboardIcon name={item.icon} /></span>
                <span className="dashboard-card__copy">
                  <strong className="dashboard-card__title">{item.title}</strong>
                  <span className="dashboard-card__subtitle">{item.subtitle}</span>
                </span>
                <span className="dashboard-card__bottom">
                  <span>EXPLORE MODULE</span>
                  <span className="dashboard-card__arrow" aria-hidden="true">↗</span>
                </span>
              </button>
            ))}
          </div>

          <div className="dashboard-carousel-panel__footer">
            <div className="dashboard-carousel-dots" aria-label={`Menu ${activeIndex + 1} of ${modules.length}`}>
              {modules.map((item, index) => (
                <button
                  key={item.key}
                  className={`dashboard-carousel-dot${activeIndex === index ? ' is-active' : ''}`}
                  type="button"
                  onClick={() => scrollToModule(index)}
                  aria-label={`Go to ${item.title}`}
                  aria-current={activeIndex === index ? 'true' : undefined}
                />
              ))}
            </div>
            <span className="dashboard-carousel-hint">SWIPE OR DRAG TO EXPLORE</span>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>ONE SPACE. EVERY ACADEMIC MOMENT.</span>
          <span>© SINWA STUDIO</span>
        </footer>
      </div>

      {notice && <div className="dashboard-toast" role="status" aria-live="polite">{notice}</div>}
    </section>
  )
}
