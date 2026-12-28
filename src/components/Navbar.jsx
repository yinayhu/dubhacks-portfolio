import './Navbar.css'
import { useEffect, useRef, useState } from 'react'

const defaultLinks = [
  {
    label: 'Projects',
    href: '#projects',
    image: '/assets/nav/nav_projects.png',
  },
  {
    label: 'About',
    href: '#about',
    image: '/assets/nav/nav_about.png',
  },
  {
    label: 'Why DubHacks',
    href: '#why-dh',
    image: '/assets/nav/nav_whyDH.png',
  },
  {
    label: 'Play',
    href: '#play',
    image: '/assets/nav/nav_play.png',
  },
]

function Navbar({
  links = defaultLinks,
  ariaLabel = 'Primary navigation',
  className = '',
  style,
  onLinkClick,
  onRevisitIntro,
}) {
  const [isFloating, setIsFloating] = useState(false)
  const [isHidden, setIsHidden] = useState(false)
  const shellRef = useRef(null)
  const navRef = useRef(null)
  const lastScrollY = useRef(window.scrollY)

  useEffect(() => {
    const shell = shellRef.current
    const nav = navRef.current
    if (!shell || !nav) return

    const updateShellHeight = () => {
      shell.style.height = `${nav.getBoundingClientRect().height}px`
    }

    updateShellHeight()
    const observer = new ResizeObserver(updateShellHeight)
    observer.observe(nav)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateNavbar = () => {
      const currentScrollY = window.scrollY
      const scrollDifference = currentScrollY - lastScrollY.current

      if (currentScrollY < 24) {
        setIsFloating(false)
        setIsHidden(false)
      } else {
        setIsFloating(true)
        if (scrollDifference > 8) {
          setIsHidden(true)
        } else if (scrollDifference < -8) {
          setIsHidden(false)
        }
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', updateNavbar, { passive: true })
    return () => window.removeEventListener('scroll', updateNavbar)
  }, [])

  return (
    <div className="navbar-shell" ref={shellRef}>
      <nav
        ref={navRef}
        className={`navbar ${isFloating ? 'navbar--floating' : ''} ${isHidden ? 'navbar--hidden' : ''} ${className}`.trim()}
        aria-label={ariaLabel}
        style={style}
      >
        {onRevisitIntro && (
          <button
            className="navbar__revisit"
            type="button"
            onClick={onRevisitIntro}
          >
            revisit intro
          </button>
        )}
        <ul className="navbar__links">
          {links.map((link) => (
            <li className="navbar__link-item" key={`${link.href}-${link.label}`}>
              <a
                className="navbar__link"
                href={link.href}
                aria-label={link.label}
                onClick={(event) => {
                  if (onLinkClick) {
                    onLinkClick(event, link)
                  }
                }}
              >
                <img
                  className="navbar__image"
                  src={link.image}
                  alt=""
                  draggable="false"
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
