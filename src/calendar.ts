type GoogleCalendarDate = {
  date?: string
  dateTime?: string
}

export type GoogleCalendarEvent = {
  id: string
  summary?: string
  description?: string
  status?: string
  location?: string
  htmlLink?: string
  start: GoogleCalendarDate
  end: GoogleCalendarDate
}

type GoogleCalendarResponse = {
  items?: GoogleCalendarEvent[]
  nextPageToken?: string
}

export const CALENDAR_URL = 'https://calendar.google.com/calendar?cid=bHVkb3Nwb3J0LmdlQGdtYWlsLmNvbQ'
export const SCHOOL_EMAIL = 'genova@ludosport.net'
const CALENDAR_ID = 'ludosport.ge@gmail.com'
const TIME_ZONE = 'Europe/Rome'
const trialTag = /\[prova\]/i
const noTrialTag = /\[no prova\]/i
const beginnerCourse = /\b(?:F1|Forma\s*1)\b/i
const dayOfWeek = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: TIME_ZONE })
const startTime = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE })
const longDate = new Intl.DateTimeFormat('it-IT', {
  weekday: 'long', day: 'numeric', month: 'long', timeZone: TIME_ZONE,
})

export function isTrial(event: GoogleCalendarEvent, now: number) {
  const start = getEventStart(event)
  if (!event.start.dateTime || !start || !(start.getTime() > now) || event.status === 'cancelled') return false

  const title = event.summary ?? ''
  const details = title + '\n' + (event.description ?? '')
  if (noTrialTag.test(details) || /\b(annullat[aoie]|sospes[aoie]|senza prove|no prove)\b/i.test(title)) return false
  if (trialTag.test(details)) return true

  // Compatibilità con i corsi già programmati, anche se la sigla viene scritta per esteso.
  return dayOfWeek.format(start) === 'Fri' && beginnerCourse.test(title)
}

export function eventTitle(event: GoogleCalendarEvent) {
  const title = (event.summary ?? '').replace(/\[(?:no )?prova\]/gi, '').trim()
  return title
    .replace(/\bF1\b/gi, 'Forma 1')
    .replace(/\bF3D\b/gi, 'Forma 3 doppie spade')
    .replace(/\s*&\s*/g, ' e ') || 'Evento Ordine delle Onde'
}

export function trialDay(event: GoogleCalendarEvent) {
  const day = longDate.format(getEventStart(event)!)
  return day.charAt(0).toUpperCase() + day.slice(1)
}

export function contactLinks(event?: GoogleCalendarEvent) {
  const message = event
    ? `Ciao! Vorrei fare una prova gratuita di LudoSport a Genova ${trialDay(event).toLowerCase()} alle ${startTime.format(getEventStart(event)!)}. C’è ancora posto?`
    : 'Ciao! Vorrei fare una prova gratuita di LudoSport a Genova. Quando posso venire?'
  const text = encodeURIComponent(message)
  const subject = encodeURIComponent('Prova gratuita LudoSport Genova')
  return {
    whatsapp: `https://wa.me/393200809640?text=${text}`,
    telegram: `https://t.me/anderopoli?text=${text}`,
    email: `mailto:${SCHOOL_EMAIL}?subject=${subject}&body=${text}`,
  }
}

function getEventStart(event: GoogleCalendarEvent) {
  const value = event.start.dateTime ?? event.start.date

  if (!value) {
    return null
  }

  return event.start.date ? new Date(`${value}T12:00:00Z`) : new Date(value)
}

export function getDateParts(event: GoogleCalendarEvent) {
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

export function getEventTime(event: GoogleCalendarEvent) {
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

  const startDate = new Date(event.start.dateTime)
  const start = startTime.format(startDate)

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
    return `${start} – ${startTime.format(endDate)}`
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

// Il calendario mostra cinque righe, ma la prossima prova può trovarsi più avanti.
export async function fetchCalendarEvents(apiKey: string, signal: AbortSignal, now: number) {
  const events: GoogleCalendarEvent[] = []
  const params = new URLSearchParams({
    maxResults: '30',
    orderBy: 'startTime',
    showDeleted: 'false',
    singleEvents: 'true',
    timeMin: new Date(now).toISOString(),
    timeMax: new Date(now + 60 * 86400000).toISOString(),
    timeZone: TIME_ZONE,
    fields: 'nextPageToken,items(id,summary,description,status,location,htmlLink,start,end)',
  })

  for (let page = 0; page < 10; page++) {
    const endpoint = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?${params}`
    const response = await fetch(endpoint, { headers: { 'X-Goog-Api-Key': apiKey }, signal })
    if (!response.ok) throw new Error(`Google Calendar ha risposto con stato ${response.status}`)

    const data = (await response.json()) as GoogleCalendarResponse
    events.push(...(data.items ?? []).filter((event) => event.status !== 'cancelled'))
    if (!data.nextPageToken || (events.length >= 5 && events.some((event) => isTrial(event, now)))) break
    params.set('pageToken', data.nextPageToken)
  }

  return events
}
