import { useState } from 'react'
import { Icon } from './Icons'

type HeaderProps = {
  onOpenMembers: () => void
}

const NAV_ITEMS = [
  ['Scuola', '#scuola'],
  ['Forme', '#forme'],
  ['Corsi', '#corsi'],
  ['Calendario', '#calendario'],
  ['LudoSport', '#ludosport'],
] as const

export function Header({ onOpenMembers }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label="Ordine delle Onde, torna all'inizio">
          <img src="/assets/brand/logo-ordine.svg" alt="" />
          <span>ORDINE DELLE ONDE</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigazione principale">
          {NAV_ITEMS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="button button-primary header-cta" href="#corsi">
          Prova gratuita
        </a>

        <button className="button button-outline header-members" type="button" onClick={onOpenMembers}>
          Area iscritti
        </button>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav aria-label="Navigazione mobile">
          <a className="mobile-menu-cta" href="#corsi" onClick={closeMenu}>
            Prova gratuita
            <Icon name="arrow" />
          </a>
          {NAV_ITEMS.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
              <Icon name="arrow" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              closeMenu()
              onOpenMembers()
            }}
          >
            Area iscritti
            <Icon name="people" />
          </button>
        </nav>
      </div>
    </header>
  )
}
