import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { nav, profile } from '../data/site'

function useTheme() {
  const [theme, setTheme] = useState<'day' | 'night'>(() =>
    document.documentElement.dataset.theme === 'night' ? 'night' : 'day',
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'night' ? 'day' : 'night'))] as const
}

export function Nav() {
  const [theme, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach((n) => {
      const el = document.querySelector(n.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container">
        <div className="nav__inner">
          <a href="#top" className="nav__brand" data-cursor="Top">
            <span className="nav__logo" aria-hidden="true">
              {initials}
            </span>
            {profile.name}
          </a>

          <nav aria-label="Main">
            <ul className="nav__links">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={active === n.href ? 'is-active' : ''}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'night' ? 'Switch to day mode' : 'Switch to night mode'}
              data-cursor={theme === 'night' ? 'Day' : 'Night'}
            >
              {theme === 'night' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className="btn btn--primary nav__cta">
              Let&apos;s talk
            </a>
            <button
              type="button"
              className="icon-btn nav__menu-btn"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" className="nav__mobile" aria-label="Mobile">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
