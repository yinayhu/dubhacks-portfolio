import './Navbar.css'

const defaultLinks = [
  {
    label: 'About',
    href: '#about',
    image: '/assets/nav/nav_about.png',
  },
  {
    label: 'Projects',
    href: '#projects',
    image: '/assets/nav/nav_projects.png',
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
}) {
  return (
    <nav
      className={`navbar ${className}`.trim()}
      aria-label={ariaLabel}
      style={style}
    >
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
  )
}

export default Navbar
