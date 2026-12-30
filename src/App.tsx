import { useCallback, useEffect, useState } from 'react'
import type { UserProfile } from './lib/authService'
import { restoreCurrentSession, signOutCurrentUser } from './lib/authService'
import BackgroundVideo from './components/BackgroundVideo'
import SiteHeader from './sections/SiteHeader'
import HeroSection from './sections/HeroSection'
import BentoSection from './sections/BentoSection'
import SignInExperience from './sections/SignInExperience'
import DashboardExperience from './sections/DashboardExperience'

export default function App() {
  const [signInOpen, setSignInOpen] = useState(false)
  const [dashboardProfile, setDashboardProfile] = useState<UserProfile | null>(null)
  const [sessionReady, setSessionReady] = useState(false)
  const [sessionRestored, setSessionRestored] = useState(false)
  const dashboardActive = dashboardProfile !== null

  // Wait for Firebase to finish restoring browser persistence before showing the landing page.
  // This prevents a signed-in user from briefly seeing Sign In after refreshing.
  useEffect(() => {
    let mounted = true

    restoreCurrentSession()
      .then((profile) => {
        if (!mounted) return
        if (profile) {
          setDashboardProfile(profile)
          setSessionRestored(true)
        }
        setSessionReady(true)
      })
      .catch(() => {
        if (!mounted) return
        setDashboardProfile(null)
        setSessionRestored(false)
        setSessionReady(true)
      })

    return () => {
      mounted = false
    }
  }, [])

  const handleAuthenticated = useCallback((profile: UserProfile) => {
    window.scrollTo(0, 0)
    setSessionRestored(false)
    setDashboardProfile(profile)
    setSignInOpen(false)
  }, [])

  const handleSignOut = useCallback(async () => {
    await signOutCurrentUser()
    setDashboardProfile(null)
    setSessionRestored(false)
    setSignInOpen(false)
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (dashboardActive) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    let frame = 0

    const updateParallax = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const viewport = window.innerHeight || 1
        const rawProgress = Math.min(1, Math.max(0, window.scrollY / (viewport * 0.86)))
        const progress = reduceMotion
          ? rawProgress
          : rawProgress * rawProgress * (3 - 2 * rawProgress)
        const remaining = Math.pow(1 - progress, 1.18)

        root.style.setProperty('--hero-scroll-progress', progress.toFixed(3))
        root.style.setProperty('--hero-scroll-blur', `${(reduceMotion ? 0 : progress * 7).toFixed(2)}px`)
        root.style.setProperty('--hero-scroll-opacity', remaining.toFixed(3))
        root.style.setProperty('--hero-scroll-y', `${(reduceMotion ? 0 : -30 * progress).toFixed(2)}px`)
        root.style.setProperty('--hero-overlay-opacity', (reduceMotion ? 0 : progress * 0.12).toFixed(3))

        if (progress >= 0.985) root.dataset.heroDismissed = 'true'
        else delete root.dataset.heroDismissed
      })
    }

    updateParallax()
    window.addEventListener('scroll', updateParallax, { passive: true })
    window.addEventListener('resize', updateParallax)

    let observer: IntersectionObserver | null = null
    if (!reduceMotion) {
      root.classList.add('motion-ready')
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.08, rootMargin: '0px 0px -28px 0px' },
      )

      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => observer?.observe(element))
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateParallax)
      window.removeEventListener('resize', updateParallax)
      observer?.disconnect()
      root.classList.remove('motion-ready')
      root.style.removeProperty('--hero-scroll-progress')
      root.style.removeProperty('--hero-scroll-blur')
      root.style.removeProperty('--hero-scroll-opacity')
      root.style.removeProperty('--hero-scroll-y')
      root.style.removeProperty('--hero-overlay-opacity')
      delete root.dataset.heroDismissed
    }
  }, [dashboardActive])

  useEffect(() => {
    if (!signInOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [signInOpen])

  if (!sessionReady) {
    return (
      <div className="site-app site-app--session-checking">
        <BackgroundVideo />
        <div className="session-restore-screen" role="status" aria-live="polite">
          <span className="session-restore-screen__mark" aria-hidden="true" />
          <span>Restoring your academic space...</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`site-app${signInOpen ? ' site-app--signing-in' : ''}${dashboardActive ? ' site-app--dashboard-active' : ''}`}>
      <BackgroundVideo
        source={dashboardActive ? '/videos/sinwa-dashboard.mp4?v=20261230-02' : '/videos/sinwa-background.mp4?v=20261230-02'}
        fallbackSource="/videos/sinwa-background.mp4?v=20261230-02"
      />
      <SiteHeader onSignIn={() => setSignInOpen(true)} />
      <main className="site-main" aria-hidden={signInOpen || dashboardActive}>
        <div className="hero-scroll-stage">
          <HeroSection />
        </div>
        <div className="page-sections">
          <BentoSection />
        </div>
      </main>
      {signInOpen && (
        <SignInExperience
          onBack={() => setSignInOpen(false)}
          onAuthenticated={handleAuthenticated}
        />
      )}
      {dashboardProfile && (
        <DashboardExperience
          profile={dashboardProfile}
          initialPhase={sessionRestored ? 'dashboard' : 'welcome'}
          onSignOut={handleSignOut}
        />
      )}
    </div>
  )
}
