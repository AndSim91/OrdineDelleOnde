import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'

type ContactCtaProps = {
  label: string
  whatsappUrl: string
  telegramUrl: string
  toggleClassName?: string
  leadIcon?: 'whatsapp' | null
  menuUp?: boolean
}

export function ContactCta({
  label,
  whatsappUrl,
  telegramUrl,
  toggleClassName = 'button button-primary',
  leadIcon = 'whatsapp',
  menuUp = false,
}: ContactCtaProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open ])

  return (
    <div className={menuUp ? 'contact-cta contact-cta-up' : 'contact-cta'} ref={rootRef}>
      <button
        type="button"
        className={toggleClassName}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {leadIcon ? <Icon name={leadIcon} /> : null}
        {label}
        <Icon name="chevron" className="contact-cta-chevron" />
      </button>
      {open ? (
        <div className="contact-cta-menu" role="menu">
          <a href={whatsappUrl} target="_blank" rel="noreferrer" role="menuitem" onClick={() => setOpen(false)}>
            <Icon name="whatsapp" />
            WhatsApp
          </a>
          <a href={telegramUrl} target="_blank" rel="noreferrer" role="menuitem" onClick={() => setOpen(false)}>
            <Icon name="telegram" />
            Telegram
          </a>
        </div>
      ) : null}
    </div>
  )
}
