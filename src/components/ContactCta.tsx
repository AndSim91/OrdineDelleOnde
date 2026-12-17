import { useId, useLayoutEffect, useRef, useState } from 'react'
import { contactLinks, type GoogleCalendarEvent } from '../calendar'
import { useDismiss } from './useDismiss'
import { Icon } from './Icons'

type ContactCtaProps = {
  label: string
  event?: GoogleCalendarEvent
  toggleClassName?: string
  preferAbove?: boolean
}

export function ContactCta({ label, event, toggleClassName = 'button button-primary', preferAbove }: ContactCtaProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()
  const links = contactLinks(event)

  useLayoutEffect(() => {
    if (!open) return
    function positionMenu() {
      if (!panel.current || !toggle.current) return
      const button = toggle.current.getBoundingClientRect()
      const menu = panel.current
      const roomBelow = window.innerHeight - button.bottom
      const needed = menu.offsetHeight + 16
      const above = (preferAbove && button.top >= needed) || (roomBelow < needed && button.top > roomBelow)
      menu.style.top = above ? 'auto' : 'calc(100% + 8px)'
      menu.style.bottom = above ? 'calc(100% + 8px)' : 'auto'
      const left = Math.max(12, Math.min(button.left, document.documentElement.clientWidth - menu.offsetWidth - 12))
      menu.style.left = `${left - button.left}px`
    }
    positionMenu()
    window.addEventListener('resize', positionMenu)
    return () => window.removeEventListener('resize', positionMenu)
  }, [open, preferAbove])

  useDismiss(open, setOpen, root, toggle)

  return (
    <div className="contact-cta" ref={root}>
      <button
        ref={toggle}
        type="button"
        className={toggleClassName}
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Icon name="chevron" className="contact-cta-chevron" />
      </button>
      <div id={id} ref={panel} className="contact-cta-menu" hidden={!open}>
        <span className="contact-cta-prompt">Scegli dove scriverci.</span>
        <a href={links.whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          <Icon name="whatsapp" /> WhatsApp
        </a>
        <a href={links.telegram} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          <Icon name="telegram" /> Telegram
        </a>
        <a href={links.email} onClick={() => setOpen(false)}>
          <Icon name="mail" /> eMail
        </a>
      </div>
    </div>
  )
}
