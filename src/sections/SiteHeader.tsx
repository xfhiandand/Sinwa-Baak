import { useEffect, useState } from 'react'

type SiteHeaderProps = {
  onSignIn: () => void
}

const navigation = [
  { label: 'Announcements', href: '#pengumuman' },
  { label: 'About', href: '#tentang' },
  { label: 'Contact', href: '#kontak' },
]

export default function SiteHeader({ onSignIn }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => {
      const threshold = Math.max(90, window.innerHeight * 0.19)
      setScrolled(window.scrollY > threshold)
    }

    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('resize', updateHeader)
    return () => {
      window.removeEventListener('scroll', updateHeader)
      window.removeEventListener('resize', updateHeader)
    }
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="site-header__group">
        <div className="site-header__shell">
          <nav className="site-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-header__actions">
          <button
            className="button button--ink button--nav site-header__sign-in"
            type="button"
            onClick={onSignIn}
            aria-haspopup="dialog"
            aria-controls="sinwa-sign-in"
          >
            Sign In <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </header>
  )
}
