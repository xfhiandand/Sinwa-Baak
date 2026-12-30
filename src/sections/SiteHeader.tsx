import { useState } from 'react'
import BrandMark from '../components/BrandMark'
import { navigation } from '../data/landing'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <BrandMark />

        <button
          className={`mobile-menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} aria-label="Navigasi utama">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="button button--small button--dark site-nav__cta" href="#ruang-lingkup" onClick={closeMenu}>
            Jelajahi sistem <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
