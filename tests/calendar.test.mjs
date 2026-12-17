import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  contactLinks, eventTitle, fetchCalendarEvents, getDateParts, getEventTime, isTrial, trialDay,
} from '../src/calendar.ts'

const now = Date.parse('2026-12-14T09:00:00+01:00')
const friday = {
  id: 'friday',
  summary: 'Corso F1 & F3D',
  start: { dateTime: '2026-12-18T19:30:00Z' },
  end: { dateTime: '2026-12-18T21:30:00Z' },
}

test('riconosce la lezione del venerdì con sigla o nome esteso, senza confondere le altre Forme', () => {
  for (const summary of ['Corso F1 & F3D', 'Forma 1', 'Corso f1', 'Corso forma 1']) {
    assert.equal(isTrial({ ...friday, summary }, now), true, summary)
  }
  for (const summary of ['F10', 'F1D', 'Forma 10', 'Gara', 'F1 annullato', 'Corso F1 senza prove']) {
    assert.equal(isTrial({ ...friday, summary }, now), false, summary)
  }
  assert.equal(eventTitle(friday), 'Corso Forma 1 e Forma 3 doppie spade')
})

test('le eccezioni esplicite funzionano anche fuori dal venerdì, [no prova] prevale', () => {
  const special = { ...friday, summary: 'Incontro', start: { dateTime: '2026-12-17T19:30:00Z' } }
  assert.equal(isTrial({ ...special, summary: 'Corso F1' }, now), false)
  assert.equal(isTrial({ ...special, description: '[PROVA]' }, now), true)
  assert.equal(isTrial({ ...friday, description: '[no prova]' }, now), false)
  assert.equal(isTrial({ ...special, summary: '[prova] Incontro', description: '[NO PROVA]' }, now), false)
  assert.equal(eventTitle({ ...special, summary: 'Incontro [PROVA]' }), 'Incontro')
})

test('il giorno della settimana è quello di Genova anche se il browser ha un altro fuso orario', () => {
  const event = { ...friday, start: { dateTime: '2026-12-17T23:10:00Z' } }
  assert.equal(isTrial(event, now), true)
  assert.equal(trialDay(event), 'Venerdì 18 dicembre')
  assert.deepEqual(getDateParts(event), { day: '18', weekday: 'VEN', month: 'DIC' })
  assert.equal(getEventTime(friday), '20:30 – 22:30')
})

test('non invita a prove già iniziate, eliminate o senza un orario preciso', () => {
  const allDay = { ...friday, start: { date: '2026-12-18' }, end: { date: '2026-12-19' } }
  assert.equal(isTrial(allDay, now), false)
  assert.equal(getEventTime(allDay), 'Tutto il giorno')
  assert.equal(isTrial(friday, Date.parse(friday.start.dateTime)), false)
  assert.equal(isTrial(friday, Date.parse(friday.end.dateTime)), false)
  assert.equal(isTrial({ ...friday, status: 'cancelled' }, now), false)
})

test('WhatsApp, Telegram ed eMail propongono la stessa richiesta con o senza data', () => {
  for (const event of [friday, undefined]) {
    const links = contactLinks(event)
    const wa = new URL(links.whatsapp)
    const tg = new URL(links.telegram)
    const email = new URL(links.email)
    assert.equal(wa.hostname, 'wa.me')
    assert.equal(tg.pathname, '/anderopoli')
    assert.equal(email.protocol, 'mailto:')
    assert.equal(email.pathname, 'genova@ludosport.net')
    assert.deepEqual([...email.searchParams.keys()], ['subject', 'body'])
    assert.equal(email.searchParams.get('subject'), 'Prova gratuita LudoSport Genova')
    const message = wa.searchParams.get('text')
    assert.equal(tg.searchParams.get('text'), message)
    assert.equal(email.searchParams.get('body'), message)
    assert.doesNotMatch(message, /nome|telefono|ricontatt/i)
    assert.match(message, /prova gratuita/)
    if (event) assert.match(message, /venerdì 18 dicembre alle 20:30/)
    else assert.match(message, /Quando posso venire/)
  }
})

test('continua la ricerca della prova oltre i primi cinque eventi, anche su più pagine', async (t) => {
  const regular = Array.from({ length: 5 }, (_, id) => ({ ...friday, id: String(id), summary: 'Corso avanzato' }))
  const pages = [{ items: regular, nextPageToken: 'two' }, { items: [friday], nextPageToken: 'three' }]
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url) => {
    calls.push(new URL(url).searchParams)
    return Response.json(pages.shift())
  })
  const results = await fetchCalendarEvents('test', new AbortController().signal, now)
  assert.equal(calls.length, 2)
  assert.equal(calls[0].get('timeMin'), new Date(now).toISOString())
  assert.equal(calls[1].get('pageToken'), 'two')
  assert.equal(calls[0].get('timeMax'), calls[1].get('timeMax'))
  assert.deepEqual(results.slice(0, 5), regular)
  assert.deepEqual(results.find((event) => isTrial(event, now)), friday)
})

test('distingue il calendario vuoto da un errore di Google', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({}))
  const signal = new AbortController().signal
  assert.deepEqual(await fetchCalendarEvents('test', signal, now), [])
  fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }))
  await assert.rejects(fetchCalendarEvents('test', signal, now), /503/)
})
