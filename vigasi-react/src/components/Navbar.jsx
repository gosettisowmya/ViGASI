import { useEffect, useState, useRef } from 'react'
import '../styles/navbar.css'

const navItems = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Products',   href: '#values' },
  { label: 'Careers',    href: '#timeline' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact',    href: '#contact' },
]

const NAV_H = 70

export default function Navbar() {
  const [isFixed,   setIsFixed]   = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [activeNav, setActiveNav] = useState('')
  const isFixedRef = useRef(false) // sync ref so handleAnchor always reads latest

  useEffect(() => {
    const aboutSection = document.getElementById('about')
    if (!aboutSection) return

    /* ── IntersectionObserver: fixed ONLY while About is in viewport ── */
    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldFix = entry.isIntersecting
        setIsFixed(shouldFix)
        isFixedRef.current = shouldFix
      },
      {
        root: null,         // viewport
        rootMargin: '0px',  // trigger exactly when About touches viewport edge
        threshold: 0,       // fire as soon as even 1px of About is visible
      }
    )
    observer.observe(aboutSection)

    /* ── Active nav highlight on scroll ── */
    function handleScroll() {
      const sections = document.querySelectorAll('section[id], footer[id]')
      let current = ''
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - NAV_H - 20) current = sec.id
      })
      setActiveNav(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  /* ── Smooth scroll with correct offset based on latest fixed state ── */
  function handleAnchor(e, href) {
    e.preventDefault()
    const target = document.querySelector(href)
    if (!target) return
    // Use ref (not state) so we always get the latest value
    const offset = isFixedRef.current ? NAV_H : 0
    const top = target.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        className={[
          'navbar',
          isFixed ? 'navbar--fixed' : '',
        ].filter(Boolean).join(' ')}
        id="navbar"
      >
        <a href="#home" className="nav-logo" onClick={e => handleAnchor(e, '#home')}>
          <div className="logo-icon">V</div>
          <span className="logo-text">VIGASI</span>
        </a>

        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.href}>
              <a
                href={item.href}
                className={activeNav === item.href.slice(1) ? 'active' : ''}
                onClick={e => handleAnchor(e, item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="btn-signin">Sign In</button>
          <button className="btn-primary"><span>Get Started</span></button>
        </div>

        <button
          className="hamburger"
          id="hamburger"
          onClick={() => setMenuOpen(p => !p)}
          aria-label="Toggle menu"
        >
          <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
          <span style={{ opacity: menuOpen ? '0' : '1' }} />
          <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobileMenu">
        {navItems.map(item => (
          <a key={item.href} href={item.href} onClick={e => handleAnchor(e, item.href)}>
            {item.label}
          </a>
        ))}
      </div>
    </>
  )
}
