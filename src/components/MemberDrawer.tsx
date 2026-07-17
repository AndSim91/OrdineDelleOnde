import { useEffect, useRef } from 'react'
import { Icon, type IconName } from './Icons'

type MemberDrawerProps = {
  open: boolean
  onClose: () => void
}

type MemberLink = {
  label: string
  detail: string
  href: string
  icon: IconName
}

const MEMBER_LINKS: MemberLink[] = [
  {
    label: 'Profilo LudoSport+',
    detail: 'Profilo della scuola e membri',
    href: 'https://ludosportplus.com/school-profile/ludosport-genova-ordine-delle-onde',
    icon: 'people',
  },
  {
    label: 'Regolamento sportivo',
    detail: 'Documento ufficiale SLM',
    href: 'https://slm.ludosport.net/wp-content/uploads/2025/11/Regolamento-Sportivo-LudoSport-20250915-IT00.pdf',
    icon: 'document',
  },
  {
    label: 'Aggiornamenti della scuola',
    detail: 'Instagram @ludosport.onde',
    href: 'https://www.instagram.com/ludosport.onde/',
    icon: 'instagram',
  },
]

export function MemberDrawer({ open, onClose }: MemberDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const drawer = closeButtonRef.current?.closest<HTMLElement>('.member-drawer')

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()

      if (event.key !== 'Tab' || !drawer) return

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      )
      const first = focusable[0]
      const last = focusable.at(-1)

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.body.classList.add('drawer-open')
    closeButtonRef.current?.focus()
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.classList.remove('drawer-open')
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  return (
    <div className={`drawer-layer${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <button className="drawer-backdrop" type="button" aria-label="Chiudi area iscritti" onClick={onClose} />
      <aside className="member-drawer" role="dialog" aria-modal="true" aria-labelledby="member-title">
        <div className="drawer-head">
          <div>
            <span className="section-number">Area iscritti</span>
            <h2 id="member-title">Tutto a portata di mano.</h2>
          </div>
          <button ref={closeButtonRef} className="icon-button" type="button" aria-label="Chiudi" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <a className="next-session" href="#calendario" onClick={onClose}>
          <Icon name="calendar" />
          <div>
            <span>Calendario della scuola</span>
            <strong>Lezioni ed eventi</strong>
            <small>Date aggiornate automaticamente</small>
          </div>
        </a>

        <div className="drawer-links">
          {MEMBER_LINKS.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              <Icon name={link.icon} />
              <span>
                <strong>{link.label}</strong>
                <small>{link.detail}</small>
              </span>
              <Icon className="drawer-link-arrow" name="external" />
            </a>
          ))}
        </div>

        <p className="drawer-note">
          Questo pannello raccoglie i collegamenti più utili per seguire il calendario, i documenti e gli
          aggiornamenti della scuola.
        </p>
      </aside>
    </div>
  )
}
