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
  [
    'Non ho mai fatto scherma. Posso provare?',
    'Sì. Puoi partecipare dai 13 anni e per iniziare non serve alcuna esperienza pregressa nella scherma o in alcuno sport in particolare. Si parte dalla Forma 1, il corso per principianti.',
  ],
  [
    'Come prenoto la prova gratuita?',
    'Scegli una data e invia la richiesta su WhatsApp o Telegram. Informeremo gli istruttori di serata della tua presenza',
  ],
  [
    'Cosa devo portare?',
    'Abiti comodi e scarpe da palestra. Non serve possedere già una spada a lezione, abbiamo già quelle della scuola.',
  ],
  [
    'E se quel giorno non posso?',
    'Scrivici indicando quando sei disponibile. Cercheremo assieme un\'altra data utile.',
  ],
  [
    'Devo partecipare ai tornei?',
    'Il nostro sport nasce con l\'idea di potersi confrontare con atleti di tutto il mondo nell\'arena, ma prima di arrivare a ciò è necessario allenarsi e seguire le lezioni tecniche delle varie Forme. Non è necessario partecipare ai tornei in quanto Atleti.',
  ],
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
          <a className="button button-primary" href="#prova">Prossima prova gratuita <Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  )
}
