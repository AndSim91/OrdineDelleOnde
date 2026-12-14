import { useEffect, useState } from 'react'
import { fetchCalendarEvents, isTrial, type GoogleCalendarEvent } from './calendar'

const apiKey = import.meta.env.VITE_GOOGLE_CALENDAR_API_KEY
const refreshInterval = 15 * 60 * 1000

export type CalendarState = {
  status: 'loading' | 'ready' | 'error'
  events: GoogleCalendarEvent[]
  now: number
}

export function useSchoolCalendar() {
  const [calendar, setCalendar] = useState<CalendarState>(() => ({
    events: [], status: apiKey ? 'loading' : 'error', now: Date.now(),
  }))

  useEffect(() => {
    if (!apiKey) return

    let stopped = false
    let controller: AbortController
    let timer: number
    async function refresh(key: string) {
      controller = new AbortController()
      timer = window.setTimeout(() => controller.abort(), 10000)
      try {
        const events = await fetchCalendarEvents(key, controller.signal, Date.now())
        if (!stopped) setCalendar({ status: 'ready', events, now: Date.now() })
      } catch {
        if (!stopped) setCalendar({ status: 'error', events: [], now: Date.now() })
      } finally {
        window.clearTimeout(timer)
        if (!stopped) timer = window.setTimeout(refresh, refreshInterval, key)
      }
    }
    void refresh(apiKey)
    return () => {
      stopped = true
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [])

  // Al via di una lezione la sua data non va più proposta, anche se la scheda è rimasta aperta.
  const nextStart = calendar.events.find((event) =>
    event.start.dateTime && Date.parse(event.start.dateTime) > calendar.now
  )?.start.dateTime
  useEffect(() => {
    if (!nextStart) return
    const delay = Date.parse(nextStart) - Date.now()
    if (delay > refreshInterval + 10000) return
    const timer = window.setTimeout(() => {
      setCalendar((current) => ({ ...current, now: Date.now() }))
    }, Math.max(0, delay) + 10)
    return () => window.clearTimeout(timer)
  }, [nextStart, calendar.now])

  return { ...calendar, nextTrial: calendar.events.find((event) => isTrial(event, calendar.now)) }
}
