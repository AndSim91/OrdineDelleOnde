import { useEffect, useRef, useState, type FormEvent } from 'react'
import { callbackDraft, schoolEmail } from '../callback'
import { Icon } from './Icons'

type Panel = 'form' | 'privacy' | 'draft'

const titles: Record<Panel, string> = {
  form: 'Ti scriviamo noi',
  privacy: 'Nota sulla privacy',
  draft: 'Completa l’invio',
}

export function CallbackDialog({ whatsapp, onClose }: { whatsapp: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const touchStart = useRef(0)
  const [panel, setPanel] = useState<Panel>('form')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [read, setRead] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const draft = callbackDraft(name, phone, read)

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    dialog.current?.scrollTo(0, 0)
  }, [panel])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
    if (!draft.mailto) {
      const field = !draft.validName ? 'name' : !draft.validPhone ? 'phone' : 'read'
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${field}"]`)?.focus()
      return
    }
    setPanel('draft')
    window.location.href = draft.mailto
  }

  return (
    <dialog
      className="callback-dialog" ref={dialog} aria-labelledby="callback-title" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
    >
      <div className="callback-inner">
        <div
          className="callback-handle" aria-hidden="true"
          onTouchStart={event => { touchStart.current = event.touches[0].clientY }}
          onTouchEnd={event => {
            if (event.changedTouches[0].clientY - touchStart.current > 90) dialog.current?.close()
          }}
        />
        <button type="button" className="callback-dismiss" aria-label="Chiudi" onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
        <h2 id="callback-title" ref={title} tabIndex={-1}>{titles[panel]}</h2>
        {panel === 'form' ? (
          <form method="dialog" noValidate onSubmit={submit}>
            <p>Lasciaci il tuo numero per concordare una prova. Si aprirà la tua app di posta, dove potrai toccare «Invia».</p>
            <div>
              <input
                type="text" name="name" autoComplete="name" aria-label="Nome" placeholder="Nome" maxLength={70} required
                value={name} onChange={event => setName(event.target.value)}
                aria-invalid={attempted && !draft.validName}
                aria-describedby={attempted && !draft.validName ? 'name-error' : undefined}
              />
              {attempted && !draft.validName && <small id="name-error" role="alert">Inserisci il tuo nome.</small>}
            </div>
            <div>
              <input
                type="tel" name="phone" autoComplete="tel" aria-label="Numero di telefono" placeholder="Numero di telefono"
                maxLength={28} required value={phone} onChange={event => setPhone(event.target.value)}
                aria-invalid={attempted && !draft.validPhone}
                aria-describedby={attempted && !draft.validPhone ? 'phone-error' : undefined}
              />
              {attempted && !draft.validPhone && <small id="phone-error" role="alert">Inserisci un numero di telefono valido.</small>}
            </div>
            <div>
              <div className="callback-privacy">
                <label>
                  <input
                    type="checkbox" name="read" required checked={read} onChange={event => setRead(event.target.checked)}
                    aria-label="Ho letto la nota sulla privacy" aria-invalid={attempted && !read}
                    aria-describedby={attempted && !read ? 'read-error' : undefined}
                  />
                  Ho letto la
                </label>
                <button type="button" onClick={() => setPanel('privacy')}>nota sulla privacy</button>
              </div>
              {attempted && !read && <small id="read-error" role="alert">Conferma di aver letto la nota.</small>}
            </div>
            <button type="submit" className="button button-primary">Prepara l’email <Icon name="arrow" /></button>
          </form>
        ) : (
          <div className="callback-detail">
            {panel === 'privacy' ? (
              <>
                <p>Il sito usa nome e telefono per preparare una bozza nella tua app di posta. Non li salva sul server. Quando chiudi il modulo, i campi si svuotano.</p>
                <p>Se invii l’email, la scuola riceve il tuo indirizzo email, il nome e il numero di telefono per ricontattarti e concordare la prova.</p>
                <p>Per informazioni sui tuoi dati scrivi a <a href={`mailto:${schoolEmail}`}>{schoolEmail}</a>.</p>
              </>
            ) : (
              <>
                <p role="status">Tocca «Invia» nella tua app di posta per far arrivare la richiesta alla scuola.</p>
                <p>Se l’app non si è aperta, copia questo messaggio e invialo a <a href={draft.mailto ?? undefined}>{schoolEmail}</a>.</p>
                <blockquote>{draft.body}</blockquote>
              </>
            )}
            <button type="button" className="button button-primary" onClick={() => setPanel('form')}>
              Torna al modulo <Icon name="arrow" />
            </button>
          </div>
        )}
        <a href={whatsapp} target="_blank" rel="noreferrer" className="callback-whatsapp">
          <Icon name="whatsapp" /><span>Preferisco prenotare su WhatsApp</span>
        </a>
      </div>
    </dialog>
  )
}
