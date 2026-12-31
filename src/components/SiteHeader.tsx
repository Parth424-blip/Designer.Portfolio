import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const homeLink = location.pathname === '/' ? '#top' : '/'

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="nav-shell page-width" aria-label="Main navigation">
        <Link className="wordmark" to="/" onClick={closeMenu}>
          Parth Tiwari
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} strokeWidth={1.3} /> : <Menu size={24} strokeWidth={1.3} />}
        </button>
        <div
          className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}
          id="primary-navigation"
        >
          <a href={`${homeLink === '#top' ? '' : '/'}#work`} onClick={closeMenu}>
            Work
          </a>
          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
          <span className="resume-label">Résumé ↗</span>
          <a href="https://github.com/Parth424-blip" target="_blank" rel="noreferrer">
            Github ↗
          </a>
        </div>
      </nav>
    </header>
  )
}
