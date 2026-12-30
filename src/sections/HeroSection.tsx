const academicLinks = [
  {
    label: 'Students',
    href: '#tentang',
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    label: 'Learning',
    href: '#tentang',
    icon: (
      <>
        <path d="m3 7 9-4 9 4-9 4-9-4Z" />
        <path d="M7 9v6c3.5 2.5 6.5 2.5 10 0V9M21 7v6" />
      </>
    ),
  },
  {
    label: 'Library',
    href: '#tentang',
    icon: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
        <path d="M8 7h8M8 11h7" />
      </>
    ),
  },
  {
    label: 'Schedules',
    href: '#pengumuman',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h7" />
      </>
    ),
  },
  {
    label: 'Graduation',
    href: '#tentang',
    icon: (
      <>
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6" />
        <path d="M22 15v3" />
      </>
    ),
  },
]

export default function HeroSection() {
  return (
    <section className="hero-section" id="beranda" aria-label="SINWA STUDIO">
      <div className="container hero-container">
        <div className="hero-copy" data-reveal>
          <p className="hero-kicker"><span /> THE ACADEMIC EXPERIENCE, REIMAGINED</p>
          <h1 className="hero-title">
            SINWA <span>STUDIO</span>
          </h1>
          <p className="hero-tagline">Your academic world, beautifully connected.</p>
          <p className="hero-description">
            One intelligent space for campus life, learning, and every milestone in between.
          </p>
        </div>

        <nav className="hero-academic-links" aria-label="Explore academic areas" data-reveal>
          {academicLinks.map((item) => (
            <a className="hero-academic-link" href={item.href} key={item.label} aria-label={item.label} title={item.label}>
              <span className="hero-academic-link__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
                  {item.icon}
                </svg>
              </span>
            </a>
          ))}
        </nav>

        <a className="hero-scroll-cue" href="#pengumuman" aria-label="Scroll to explore SINWA STUDIO" data-reveal>
          <span className="hero-scroll-cue__line" />
          <span>SCROLL TO EXPLORE</span>
          <span className="hero-scroll-cue__arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
