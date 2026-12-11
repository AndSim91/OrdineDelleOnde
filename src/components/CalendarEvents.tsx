import { useEffect, useState } from 'react'
import { Icon } from './Icons'

type GoogleCalendarDate = {
  date?: string
  dateTime?: string
}

type GoogleCalendarEvent = {
  id: string
  summary?: string
  location?: string
  htmlLink?: string
  start: GoogleCalendarDate
  end: GoogleCalendarDate
}

type GoogleCalendarResponse = {
  items?: GoogleCalendarEvent[]
  nextPageToken?: string
}

type CalendarEventsProps = {
  calendarId: string
  calendarUrl: string
  maxEvents?: number
  whatsappUrl?: string
  telegramUrl?: string
}

function isFridayF1(event: GoogleCalendarEvent) {
  if (!event.summary || !/\bF1\b/.test(event.summary)) {
    return false
  }

  const start = getEventStart(event)

  if (!start) {
    return false
  }

  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: TIME_ZONE,
  }).format(start)

  return weekday === 'Fri'
}

function buildTrialUrl(baseUrl: string, event: GoogleCalendarEvent) {
  const start = getEventStart(event)

  if (!start) {
    return baseUrl
  }

  const parts = new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    month: 'long',
    timeZone: TIME_ZONE,
  }).formatToParts(start)

  const day = parts.find((item) => item.type === 'day')?.value ?? ''
  const month = parts.find((item) => item.type === 'month')?.value ?? ''
  const message = `Ciao! Ho visto il sito di Ludosport Genova e vorrei chiedervi informazioni riguardanti i corsi.\nMi interesserebbe la data del ${day} di ${month}`
  const url = new URL(baseUrl)
  url.searchParams.set('text', message)
  return url.toString()
}

const TIME_ZONE = 'Europe/Rome'

function getEventStart(event: GoogleCalendarEvent) {
  const value = event.start.dateTime ?? event.start.date

  if (!value) {
    return null
  }

  return event.start.date ? new Date(`${value}T12:00:00Z`) : new Date(value)
}

function getDateParts(event: GoogleCalendarEvent) {
  const start = getEventStart(event)

  if (!start) {
    return { day: '--', month: '', weekday: '' }
  }

  const parts = new Intl.DateTimeFormat('it-IT', {
    day: '2-digit',
    month: 'short',
    weekday: 'short',
    timeZone: TIME_ZONE,
  }).formatToParts(start)

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === type)?.value.replace('.', '') ?? ''

  return {
    day: part('day'),
    month: part('month').toUpperCase(),
    weekday: part('weekday').toUpperCase(),
  }
}

function getEventTime(event: GoogleCalendarEvent) {
  if (event.start.date) {
    if (!event.end.date) {
      return 'Tutto il giorno'
    }

    const inclusiveEnd = new Date(`${event.end.date}T12:00:00Z`)
    inclusiveEnd.setUTCDate(inclusiveEnd.getUTCDate() - 1)

    if (event.start.date === inclusiveEnd.toISOString().slice(0, 10)) {
      return 'Tutto il giorno'
    }

    const end = new Intl.DateTimeFormat('it-IT', {
      day: 'numeric',
      month: 'short',
      timeZone: TIME_ZONE,
    }).format(inclusiveEnd)

    return `Tutto il giorno · fino al ${end}`
  }

  if (!event.start.dateTime) {
    return 'Orario da definire'
  }

  const formatter = new Intl.DateTimeFormat('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  })
  const startDate = new Date(event.start.dateTime)
  const start = formatter.format(startDate)

  if (!event.end.dateTime) {
    return start
  }

  const endDate = new Date(event.end.dateTime)
  const dayFormatter = new Intl.DateTimeFormat('en-CA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: TIME_ZONE,
  })

  if (dayFormatter.format(startDate) === dayFormatter.format(endDate)) {
    return `${start} – ${formatter.format(endDate)}`
  }

  const end = new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    month: 'short',
    timeZone: TIME_ZONE,
    weekday: 'short',
  }).format(endDate)

  return `${start} – ${end}`
}

async function fetchCalendarEvents(
  calendarId: string,
  apiKey: string,
  maxEvents: number,
  signal: AbortSignal,
) {
  const events: GoogleCalendarEvent[] = []
  let pageToken: string | undefined

  for (let page = 0; page < 10 && events.length < maxEvents; page += 1) {
    const params = new URLSearchParams({
      maxResults: String(maxEvents - events.length),
      orderBy: 'startTime',
      showDeleted: 'false',
      singleEvents: 'true',
      timeMin: new Date().toISOString(),
      timeZone: TIME_ZONE,
    })

    if (pageToken) {
      params.set('pageToken', pageToken)
    }

    const endpoint = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?${params}`
    const response = await fetch(endpoint, {
      headers: { 'X-Goog-Api-Key': apiKey },
      signal,
    })

    if (!response.ok) {
      throw new Error(`Google Calendar ha risposto con stato ${response.status}`)
    }

    const data = (await response.json()) as GoogleCalendarResponse
    events.push(...(data.items ?? []))
    pageToken = data.nextPageToken

    if (!pageToken) {
      break
    }
  }

  return events.slice(0, maxEvents)
}

export function CalendarEvents({ calendarId, calendarUrl, maxEvents = 5, whatsappUrl, telegramUrl }: CalendarEventsProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_CALENDAR_API_KEY
  const [events, setEvents] = useState<GoogleCalendarEvent[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(apiKey ? 'loading' : 'error')

  useEffect(() => {
    if (!apiKey) {
      return
    }

    const controller = new AbortController()

    fetchCalendarEvents(calendarId, apiKey, maxEvents, controller.signal)
      .then((items) => {
        setEvents(items)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }

        setStatus('error')
      })

    return () => controller.abort()
  }, [apiKey, calendarId, maxEvents])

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
          <a href={calendarUrl} target="_blank" rel="noreferrer">
            Apri Google Calendar
            <Icon name="external" />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="calendar-events-region" aria-live="polite">
      <ol className="calendar-events" aria-label={`Prossimi ${events.length} appuntamenti`}>
        {events.map((event, index) => {
          const date = getDateParts(event)
          const isNext = index === 0
          const trialUrl = whatsappUrl && isFridayF1(event) ? buildTrialUrl(whatsappUrl, event) : null

          return (
            <li className={`calendar-event${isNext ? ' calendar-event-next' : ''}`} key={event.id}>
              <time className="calendar-event-date" dateTime={event.start.dateTime ?? event.start.date}>
                <span>{date.month}</span>
                <strong>{date.day}</strong>
                <span>{date.weekday}</span>
              </time>
              <div className="calendar-event-copy">
                {isNext ? <span className="calendar-event-next-label">Prossimo appuntamento</span> : null}
                <span className="calendar-event-time">{getEventTime(event)}</span>
                <h3>{event.summary ?? 'Evento Ordine delle Onde'}</h3>
                {event.location ? <p>{event.location}</p> : null}
                {trialUrl ? (
                  <a className="calendar-event-cta" href={trialUrl} target="_blank" rel="noreferrer">
                    Prenota una lezione di prova
                    <Icon name="arrow" />
                  </a>
                ) : null}
                {trialUrl && telegramUrl ? (
                  <a className="calendar-event-telegram" href={telegramUrl} target="_blank" rel="noreferrer">
                    <Icon name="telegram" />
                    o scrivici su Telegram
                  </a>
                ) : null}
              </div>
              <a
                className="calendar-event-link"
                href={event.htmlLink ?? calendarUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Apri ${event.summary ?? 'evento'} in Google Calendar`}
              >
                <Icon name="external" />
              </a>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
