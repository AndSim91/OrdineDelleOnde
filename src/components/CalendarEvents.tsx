import { useState } from 'react'
import { CALENDAR_URL, eventTitle, getDateParts, getEventTime, isTrial, trialDay, type GoogleCalendarEvent } from '../calendar'
import type { CalendarState } from '../useSchoolCalendar'
import { ContactCta } from './ContactCta'
import { Icon } from './Icons'

export function NextTrial({ event, loading }: { event?: GoogleCalendarEvent; loading: boolean }) {
  const date = event && getDateParts(event)

  return (
    <section className="next-trial" id="prova" aria-labelledby="prova-title">
      <div className="shell next-trial-inner">
        <div className="next-trial-date" aria-hidden="true">
          {date ? <><strong>{date.day}</strong><span>{date.weekday}<br />{date.month}</span></> : <Icon name="calendar" />}
        </div>
        <div className="next-trial-copy" aria-live="polite" aria-busy={loading}>
          <h2 id="prova-title">Prossima prova gratuita</h2>
          {event ? (
            <>
              <time dateTime={event.start.dateTime}>
                {trialDay(event)} <span>{getEventTime(event)}</span>
              </time>
              <p>{event.location || 'Scrivici per confermare la palestra.'}</p>
            </>
          ) : (
            <>
              <strong>{loading ? 'Cerchiamo la prossima data…' : 'Scegli una data con noi'}</strong>
              <p>Scrivici per conoscere giorno, orario e palestra.</p>
            </>
          )}
        </div>
        <ContactCta
          label={event ? 'Richiedi la prova' : 'Chiedi le date'}
          event={event}
          toggleClassName="button button-black"
        />
      </div>
    </section>
  )
}

export function CalendarEvents({ events, status, now }: CalendarState) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? events : events.slice(0, 5)
  if (status === 'loading') {
    return (
      <div className="calendar-events-region" aria-busy="true" aria-live="polite">
        <span className="sr-only">Caricamento degli appuntamenti in corso.</span>
        <div className="calendar-events" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div className="calendar-event calendar-event-loading" key={item}>
              <span />
              <div>
                <span />
                <span />
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (status === 'error' || events.length === 0) {
    const isError = status === 'error'

    return (
      <div className="calendar-events-region" aria-live="polite">
        <div className="calendar-empty">
          <Icon name="calendar" />
          <strong>{isError ? 'Calendario non disponibile' : 'Nessun appuntamento in programma'}</strong>
          <p>
            {isError
              ? 'Puoi consultare gli appuntamenti direttamente su Google Calendar.'
              : 'Le prossime lezioni e gli eventi compariranno qui automaticamente.'}
          </p>
          <a href={CALENDAR_URL} target="_blank" rel="noreferrer">
            Apri Google Calendar
            <Icon name="external" />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="calendar-events-region" aria-live="polite">
      <ol className="calendar-events" aria-label="Prossimi appuntamenti">
        {visible.map((event) => {
          const date = getDateParts(event)
          const trial = isTrial(event, now)
          const title = eventTitle(event)
          return (
            <li className={trial ? 'calendar-event calendar-event-trial' : 'calendar-event'} key={event.id}>
              <time className="calendar-event-date" dateTime={event.start.dateTime ?? event.start.date}>
                <span>{date.month}</span>
                <strong>{date.day}</strong>
                <span>{date.weekday}</span>
              </time>
              <div className="calendar-event-copy">
                {trial && <span className="calendar-event-label">Prova per principianti</span>}
                <span className="calendar-event-time">{getEventTime(event)}</span>
                <h3>{title}</h3>
                {event.location && <p>{event.location}</p>}
              </div>
              <a
                className="calendar-event-link"
                href={event.htmlLink ?? CALENDAR_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`Apri ${title} del ${date.day} ${date.month} in Google Calendar`}
              >
                <Icon name="external" />
              </a>
              {trial && <ContactCta label="Richiedi la prova" event={event} toggleClassName="button button-primary calendar-event-cta" />}
            </li>
          )
        })}
      </ol>
      {events.length > 5 && (
        <button type="button" className="calendar-more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Mostra solo i prossimi 5' : 'Altri appuntamenti'}
          <Icon name="chevron" />
        </button>
      )}
    </div>
  )
}
