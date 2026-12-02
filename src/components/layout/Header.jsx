import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  {
    label: 'Our School',
    links: [
      ['Our story', '#our-school'],
      ['Our approach', '#academics'],
      ['Our campus', '#campus'],
    ],
  },
  {
    label: 'Academics',
    links: [
      ['Early Years', '#divisions'],
      ['Primary School', '#divisions'],
      ['Middle & Senior School', '#divisions'],
    ],
  },
  {
    label: 'Student Life',
    links: [
      ['Arts & culture', '#student-life'],
      ['Sports & athletics', '#student-life'],
      ['Clubs & community', '#student-life'],
    ],
  },
  {
    label: 'Admissions',
    links: [
      ['How to apply', '#admissions'],
      ['Book a visit', '#admissions'],
      ['Enquire today', '#contact-form'],
    ],
  },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  const closeMenus = () => {
    setMenuOpen(false)
    setActiveDropdown('')
  }

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="utility-bar">
        <span>A place to belong. A world to explore.</span>
        <a href="#contact">Plan your visit <ArrowUpRight size={13} /></a>
      </div>
      <div className="nav-shell">
        <a className="brand" href="#top" onClick={closeMenus} aria-label="Horizon International School home">
          <span className="brand-mark" aria-hidden="true"><span>H</span></span>
          <span className="brand-name">Horizon<span>International School</span></span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <div
              className={`nav-item${activeDropdown === item.label ? ' nav-item--active' : ''}`}
              key={item.label}
              onMouseEnter={() => !menuOpen && setActiveDropdown(item.label)}
              onMouseLeave={() => !menuOpen && setActiveDropdown('')}
            >
              <button
                className="nav-link"
                type="button"
                aria-expanded={activeDropdown === item.label}
                onClick={() => setActiveDropdown((active) => active === item.label ? '' : item.label)}
              >
                {item.label}<ArrowDown size={12} />
              </button>
              <div className="nav-dropdown">
                {item.links.map(([label, href]) => (
                  <a key={label} href={href} onClick={closeMenus}>{label}<ArrowUpRight size={13} /></a>
                ))}
              </div>
            </div>
          ))}
          <a className="nav-link nav-plain" href="#campus" onClick={closeMenus}>Campus</a>
          <a className="nav-link nav-plain" href="#news" onClick={closeMenus}>News &amp; Events</a>
          <a className="nav-link nav-plain" href="#contact" onClick={closeMenus}>Contact</a>
          <a className="button button--gold nav-apply" href="#admissions" onClick={closeMenus}>Apply now <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </header>
  )
}
