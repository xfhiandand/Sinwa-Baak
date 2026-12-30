import { useEffect, useRef, useState } from 'react'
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
  size: 'feature' | 'quarter' | 'third'
}

const modules: DashboardModule[] = [
  {
    number: '01', key: 'krs', title: 'KRS', subtitle: 'Kartu Rencana Studi',
    description: 'Plan your semester, shape your study path, and keep every academic choice in one place.',
    icon: 'krs', size: 'feature',
  },
  {
    number: '02', key: 'students', title: 'Mahasiswa Aktif', subtitle: 'Student Directory',
    description: 'A clear overview of active student records and academic profiles.',
    icon: 'students', size: 'quarter',
  },
  {
    number: '03', key: 'classes', title: 'Jadwal Perkuliahan', subtitle: 'Class Schedules',
    description: 'Stay in sync with weekly classes, rooms, and teaching sessions.',
    icon: 'classes', size: 'quarter',
  },
  {
    number: '04', key: 'exams', title: 'Jadwal Ujian', subtitle: 'Exam Schedules',
    description: 'Everything about exam dates, sessions, and room assignments.',
    icon: 'exams', size: 'third',
  },
  {
    number: '05', key: 'kpat', title: 'KPAT', subtitle: 'Kuliah Pendek Alih Tahun',
    description: 'A dedicated space for short academic programs and inter-year courses.',
    icon: 'kpat', size: 'third',
  },
  {
    number: '06', key: 'news', title: 'Pengumuman', subtitle: 'Campus Announcements',
    description: 'Important updates and official information from your campus.',
    icon: 'news', size: 'third',
  },
  {
    number: '07', key: 'calendar', title: 'Kalender Akademik', subtitle: 'Academic Calendar',
    description: 'Keep track of semesters, important dates, and academic milestones.',
    icon: 'calendar', size: 'quarter',
  },
  {
    number: '08', key: 'archive', title: 'Arsip', subtitle: 'Academic Archive',
    description: 'A more organized home for academic documents and records.',
    icon: 'archive', size: 'quarter',
  },
  {
    number: '09', key: 'grades', title: 'Nilai', subtitle: 'Academic Results',
    description: 'Follow academic results and learning progress throughout the journey.',
    icon: 'grades', size: 'quarter',
  },
  {
    number: '10', key: 'reports', title: 'Perekapan', subtitle: 'Academic Reports',
    description: 'Bring academic information together in clear, useful summaries.',
    icon: 'reports', size: 'quarter',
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

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'S'
}

export default function DashboardExperience({ profile }: DashboardExperienceProps) {
  const [phase, setPhase] = useState<'welcome' | 'welcome-exit' | 'dashboard'>('welcome')
  const [notice, setNotice] = useState('')
  const noticeTimer = useRef<number | null>(null)
  const displayName = profile.fullName?.trim() || profile.email
  const firstName = displayName.split(/\s+/)[0]

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const leaveWelcome = window.setTimeout(() => setPhase('welcome-exit'), reducedMotion ? 1700 : 3900)
    const showDashboard = window.setTimeout(() => setPhase('dashboard'), reducedMotion ? 1800 : 4750)

    return () => {
      window.clearTimeout(leaveWelcome)
      window.clearTimeout(showDashboard)
      if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
    }
  }, [])

  const handleModuleClick = (title: string) => {
    setNotice(`${title} will be available in the next development stage.`)
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current)
    noticeTimer.current = window.setTimeout(() => setNotice(''), 3000)
  }

  return (
    <section className={`dashboard-experience dashboard-experience--${phase}`} aria-label="SINWA STUDIO dashboard">
      {phase !== 'dashboard' && (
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
      )}

      <div className="dashboard-shell" aria-hidden={phase !== 'dashboard'}>
        <header className="dashboard-topbar">
          <div className="dashboard-wordmark">
            <span className="dashboard-wordmark__name">SINWA STUDIO</span>
            <span className="dashboard-wordmark__divider" />
            <span className="dashboard-wordmark__context">ACADEMIC WORKSPACE</span>
          </div>
          <div className="dashboard-user">
            <span className="dashboard-user__avatar">{getInitials(displayName)}</span>
            <span className="dashboard-user__identity">
              <strong>{displayName}</strong>
              <small>{getRoleLabel(profile.role)}</small>
            </span>
            <span className="dashboard-user__status" title="Active account" aria-label="Active account" />
          </div>
        </header>

        <div className="dashboard-intro">
          <div className="dashboard-intro__copy">
            <p className="dashboard-intro__eyebrow"><span /> YOUR CAMPUS, CONNECTED</p>
            <h2>Your academic space.<br /><em>Everything starts here.</em></h2>
            <p className="dashboard-intro__description">One thoughtful space for every part of your academic journey.</p>
          </div>
          <div className="dashboard-intro__badge">
            <span className="dashboard-intro__badge-dot" />
            <span>YOUR WORKSPACE</span>
          </div>
        </div>

        <div className="dashboard-grid" aria-label="Academic modules">
          {modules.map((item, index) => (
            <button
              className={`dashboard-card dashboard-card--${item.key} dashboard-card--${item.size}`}
              key={item.key}
              type="button"
              onClick={() => handleModuleClick(item.title)}
              style={{ animationDelay: `${index * 75}ms` }}
              aria-label={`${item.title}. ${item.description}`}
            >
              <span className="dashboard-card__shine" aria-hidden="true" />
              <span className="dashboard-card__top">
                <span className="dashboard-card__icon"><DashboardIcon name={item.icon} /></span>
                <span className="dashboard-card__number">{item.number}</span>
              </span>
              <span className="dashboard-card__copy">
                <span className="dashboard-card__subtitle">{item.subtitle}</span>
                <strong className="dashboard-card__title">{item.title}</strong>
                <span className="dashboard-card__description">{item.description}</span>
              </span>
              {item.key === 'krs' && (
                <span className="dashboard-card__preview" aria-hidden="true">
                  <span className="dashboard-card__preview-label">SEMESTER PLANNER</span>
                  <span className="dashboard-card__preview-lines"><i /><i /><i /><i /></span>
                  <span className="dashboard-card__preview-caption">YOUR STUDY PATH, IN FOCUS</span>
                </span>
              )}
              <span className="dashboard-card__bottom">
                <span>EXPLORE MODULE</span>
                <span className="dashboard-card__arrow" aria-hidden="true">↗</span>
              </span>
            </button>
          ))}
        </div>

        <footer className="dashboard-footer">
          <span>ONE SPACE. EVERY ACADEMIC MOMENT.</span>
          <span>© SINWA STUDIO</span>
        </footer>
      </div>

      {notice && <div className="dashboard-toast" role="status" aria-live="polite">{notice}</div>}
    </section>
  )
}
