import { getEventTime, trialDay, type GoogleCalendarEvent } from '../calendar'
import { Icon } from './Icons'

const gyms = [
  {
    name: 'Ardita Club Genova 2',
    address: 'Via Angelo Carrara, 160 · 16147 Genova',
    courses: 'Forma 1 per principianti e Forma 3 doppie spade',
    location: /ardita club|via (?:angelo )?carrara/i,
  },
  {
    name: 'PalaGym Assarotti',
    address: 'Via San Bartolomeo degli Armeni, 1 · 16122 Genova',
    courses: 'Corsi di livello avanzato',
    location: /palagym assarotti|bartolomeo degli armeni/i,
  },
]

export function Courses({ events, now }: { events: GoogleCalendarEvent[]; now: number }) {
  return (
    <section className="courses section-light" id="corsi">
      <div className="shell">
        <div className="section-heading">
          <span className="section-number">03 · Corsi e sedi</span>
          <h2>Dove ci <em>alleniamo</em></h2>
          <p>Per iniziare scegli la Forma 1. Le lezioni si tengono in due palestre a Genova.</p>
        </div>
        <div className="gyms-grid">
          {gyms.map((gym) => {
            const next = events.find((event) =>
              event.start.dateTime && Date.parse(event.start.dateTime) > now && gym.location.test(event.location ?? '')
            )
            return (
              <article className="gym-card" key={gym.name}>
                <h3>{gym.name}</h3>
                <p>{gym.courses}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gym.address.replace(' · ', ', '))}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="map" />{gym.address}
                </a>
                {next && (
                  <time dateTime={next.start.dateTime}>
                    Prossimo appuntamento in sede<br />
                    <strong>{trialDay(next)} <span>{getEventTime(next)}</span></strong>
                  </time>
                )}
              </article>
            )
          })}
        </div>
        <div className="courses-links">
          <a className="button button-primary" href="#prova">Prossima prova gratuita <Icon name="arrow" /></a>
          <a className="text-link text-link-dark" href="#calendario">Orari e calendario <Icon name="calendar" /></a>
        </div>
      </div>
    </section>
  )
}

const questions = [
  ['Posso provare anche se parto da zero?', 'Sì. Puoi partecipare dai 13 anni e non serve esperienza di scherma. Si comincia dai movimenti di base della Forma 1.'],
  ['Come prenoto la prova gratuita?', 'Scegli una data e invia la richiesta su WhatsApp o Telegram. La scuola ti risponde per confermare il posto e la palestra.'],
  ['Cosa devo portare?', 'Indossa abbigliamento comodo e porta scarpe da palestra. Per la prova ti prestiamo la spada luminosa.'],
  ['E se la prossima data non va bene?', 'Scrivici indicando quando sei disponibile. Ti aiutiamo a trovare un altro appuntamento per principianti.'],
  ['Devo partecipare alle gare?', 'No. Puoi allenarti con il gruppo per divertirti e tenerti in forma. Se vorrai, potrai anche partecipare ai tornei.'],
]

export function Questions() {
  return (
    <section className="questions section-light" id="domande">
      <div className="shell">
        <div className="section-heading">
          <span className="section-number">08 · Prima di iniziare</span>
          <h2>Domande <em>frequenti</em></h2>
        </div>
        <div className="questions-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Icon name="chevron" /></summary>
              <p>{answer}</p>
            </details>
          ))}
          <a className="button button-primary" href="#prova">Prova gratuita <Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  )
}
