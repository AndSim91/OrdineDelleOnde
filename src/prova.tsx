import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { contactLinks, getEventTime, trialDay } from './calendar'
import { AutoplayVideo } from './components/AutoplayVideo'
import { CallbackDialog } from './components/CallbackDialog'
import { ContactCta } from './components/ContactCta'
import { Icon } from './components/Icons'
import { useSchoolCalendar } from './useSchoolCalendar'
import './styles.css'
import './prova.css'

const questions = [
  ['Cosa devo portare?', 'Abiti comodi e scarpe da palestra. Per la lezione ti prestiamo una delle spade della scuola.'],
  ['Posso iniziare da zero?', 'Sì, dai 13 anni puoi iniziare con la Forma 1, il corso per principianti. Non serve aver già praticato scherma.'],
  ['Come confermo il mio posto?', 'Scrivici su WhatsApp o Telegram, oppure chiedi di essere ricontattato. Il posto è confermato quando ricevi la risposta della scuola.'],
  ['E se quel giorno non posso?', 'Scrivici indicando quando sei disponibile. Cercheremo insieme un’altra data.'],
]

function TrialLocation({ location }: { location?: string }) {
  if (!location) return <p>Scrivici per confermare la palestra.</p>
  const address = location
    .replace(/^A\.S\.D\.\s*/i, '')
    .replace(/, (\d+), \d{5} Genova GE, Italia$/i, ' $1, Genova')
  const [place, ...street] = address.split(/, (?=Via )/i)
  return (
    <a className="event-location" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`}
      target="_blank" rel="noreferrer">
      <Icon name="map" />
      <span>{place}{street.length > 0 && <><br />{street.join(', ')}</>}</span>
    </a>
  )
}

function TrialPage() {
  const { nextTrial, status } = useSchoolCalendar()
  const [callbackOpen, setCallbackOpen] = useState(false)
  const loading = status === 'loading'

  return (
    <div className="event-page">
      <header className="event-header">
        <a href="/" className="event-brand">
          <img src="/assets/brand/logo-ordine.svg" alt="" width="32" height="43" />
          Ordine delle Onde
        </a>
        <a href="/" className="event-home"><span>Il sito</span><Icon name="arrow" /></a>
      </header>
      <main>
        <div className="event-intro">
          <section className="event-hero">
            <AutoplayVideo
              variant="event"
              src="/assets/videos/prova-eventi.mp4"
              poster="/assets/videos/prova-eventi.webp"
              title="Duelli di LudoSport"
              suspended={callbackOpen}
            />
            <div className="event-copy">
              <h1>Prova LudoSport <span>a Genova!</span></h1>
              <p>La scherma con spade luminose, anche se parti da zero.</p>
              <strong>Dai 13 anni · La spada te la prestiamo noi</strong>
            </div>
          </section>
          <section className="event-trial" aria-labelledby="prossima">
            <h2 id="prossima">Prossima prova gratuita</h2>
            <div className="event-date" aria-live="polite" aria-busy={loading}>
              {nextTrial ? (
                <>
                  <time dateTime={nextTrial.start.dateTime}>
                    {trialDay(nextTrial)}<br />{getEventTime(nextTrial)}
                  </time>
                  <TrialLocation location={nextTrial.location?.trim()} />
                </>
              ) : (
                <>
                  <strong>{loading ? 'Cerchiamo la prossima data…' : 'Scegli una data con noi'}</strong>
                  <p>Scrivici per conoscere giorno, orario e palestra.</p>
                </>
              )}
            </div>
            <ContactCta label="Richiedi la prova" event={nextTrial} toggleClassName="button button-black" preferAbove />
            <button type="button" className="event-callback" onClick={() => setCallbackOpen(true)}>
              <span>Preferisco essere ricontattato</span><Icon name="arrow" />
            </button>
          </section>
        </div>
        <section className="event-questions">
          <h2>Prima di iniziare</h2>
          <div className="questions-list">
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<Icon name="chevron" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      {callbackOpen && (
        <CallbackDialog whatsapp={contactLinks(nextTrial).whatsapp} onClose={() => setCallbackOpen(false)} />
      )}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TrialPage />
  </StrictMode>,
)
