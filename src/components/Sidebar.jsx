import './Sidebar.css'
import './material-icons.css'
import { useEffect, useState } from 'react'

function Sidebar() {
  const [activeSection, setActiveSection] = useState('')
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return !window.matchMedia('(prefers-color-scheme: light)').matches
  })

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'work', 'contact']
      const scrollPosition = window.scrollY + window.innerHeight / 2

      for (const sectionId of sections) {
        const section = document.getElementById(sectionId)
        if (section) {
          const { offsetTop, offsetHeight } = section
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check on mount
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <nav className="sidebar">
      <div className="sidebar-content">
        <ul className="nav-links">
          <li>
            <a href="#about" className={activeSection === 'about' ? 'active' : ''}>
              <span className="nav-link-text">About</span>
              <span className="material-icons" aria-hidden="true" style={{ fontSize: '20px', verticalAlign: 'middle' }}>
                person
              </span>
            </a>
          </li>
          <li>
            <a href="#work" className={activeSection === 'work' ? 'active' : ''}>
              <span className="nav-link-text">Work</span>
              <span className="material-icons" aria-hidden="true" style={{ fontSize: '20px', verticalAlign: 'middle' }}>
                keyboard
              </span>
            </a>
          </li>
          <li>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>
              <span className="nav-link-text">Contact</span>
              <span className="material-icons" aria-hidden="true" style={{ fontSize: '20px', verticalAlign: 'middle' }}>
                mail
              </span>
            </a>
          </li>
        </ul>
        <label className="theme-switch">
          <span className="theme-toggle-row">
            <span className="theme-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            </span>
            <input
              type="checkbox"
              checked={isDark}
              onChange={toggleTheme}
              aria-label="Toggle dark mode"
            />
            <span className="slider" />
            <span className="theme-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </span>
          </span>
        </label>
      </div>
    </nav>
  )
}

export default Sidebar
