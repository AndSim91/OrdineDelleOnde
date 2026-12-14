import { useEffect, useRef, useState } from 'react'
import { useDismiss } from './useDismiss'
import { Icon } from './Icons'

const NAV_ITEMS = [
  ['Lo sport', '#sport'],
  ['Scuola', '#scuola'],
  ['Corsi e sedi', '#corsi'],
  ['Calendario', '#calendario'],
  ['Domande', '#domande'],
] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const closeMenu = () => setMenuOpen(false)

  useDismiss(menuOpen, setMenuOpen, header, toggle)
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 980px)')
    const collapse = () => setMenuOpen(false)
    desktop.addEventListener('change', collapse)
    return () => desktop.removeEventListener('change', collapse)
  }, [])

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Ordine delle Onde, torna all'inizio">
          <img src="/assets/brand/logo-ordine.svg" alt="" />
          <span>ORDINE DELLE ONDE</span>
        </a>
        <nav className="desktop-nav" aria-label="Navigazione principale">
          {NAV_ITEMS.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className="button button-primary header-cta" href="#prova">Prova gratuita</a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} id="mobile-menu" inert={!menuOpen}>
        <nav aria-label="Navigazione mobile">
          <a className="mobile-menu-cta" href="#prova" onClick={closeMenu}>
            Prova gratuita <Icon name="arrow" />
          </a>
          {NAV_ITEMS.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label} <Icon name="arrow" />
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
