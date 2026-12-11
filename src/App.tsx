import { useMemo } from 'react'
import { AutoplayVideo } from './components/AutoplayVideo'
import { CalendarEvents } from './components/CalendarEvents'
import { Header } from './components/Header'
import { Icon } from './components/Icons'

const WHATSAPP_URL =
  'https://wa.me/393200809640?text=Ciao%21%20Ho%20visto%20il%20sito%20di%20Ludosport%20Genova%20e%20vorrei%20chiedervi%20informazioni%20riguardanti%20i%20corsi.'
const TELEGRAM_CHANNEL_URL = 'https://t.me/lsonde'
const TELEGRAM_CONTACT_URL = 'https://t.me/anderopoli'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar?cid=bHVkb3Nwb3J0LmdlQGdtYWlsLmNvbQ'

const GOOGLE_CALENDAR_ID = 'ludosport.ge@gmail.com'

const NETWORK_FACTS = [
  ['2006', 'Anno di nascita di Ludosport a Milano'],
  ['12', 'Nazioni con accademie Ludosport attive'],
  ['2.000+', 'Praticanti in tutto il mondo'],
] as const

const FORMS = [
  { number: '1', name: 'Forma 1', trait: 'Equilibrata', desc: 'La base di tutto: equilibrio, controllo e precisione.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form1.png' },
  { number: '2', name: 'Forma 2', trait: 'Esplosiva', desc: 'Attacchi rapidi e diretti, con potenza esplosiva.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form2.png' },
  { number: '3', name: 'Forma 3', trait: 'Ingannevole', desc: 'Finte e inganni: colpisci dove l’avversario non ti aspetta.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form3.png' },
  { number: '4', name: 'Forma 4', trait: 'Imprevedibile', desc: 'Cambi di ritmo e traiettorie imprevedibili.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form4.png' },
  { number: '5', name: 'Forma 5', trait: 'Minacciosa', desc: 'Pressione costante e massimo controllo dell’arena.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form5.png' },
  { number: '6', name: 'Forma 6', trait: 'Sofisticata', desc: 'Colpi misurati, eleganti e precisi.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form6.png' },
  { number: '7', name: 'Forma 7', trait: 'Aggressiva', desc: 'Offensività totale, senza lasciare respiro all’avversario.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form7.png' },
] as const

const WEAPONS = [
  { name: 'Spada lunga', detail: 'La classica, a una mano', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Long.png' },
  { name: 'Doppia spada corta', detail: 'Due lame, una per mano', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Dual.png' },
  { name: 'Saberstaff', detail: 'Spada a due lame', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Staff.png' },
] as const

const VALUES = [
  { name: 'Servizio', detail: 'Crescere insieme agli altri' },
  { name: 'Cura', detail: 'Il controllo delle tecniche e dei colpi' },
  { name: 'Rispetto', detail: 'Rispettare compagni, avversari e regole' },
] as const

function WaveDivider({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className={`wave-divider${inverted ? ' wave-divider-inverted' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 92" preserveAspectRatio="none">
        <path d="M0 50C180 5 333 84 546 47c229-40 326 17 505 4 157-11 248-63 389-35v76H0Z" />
      </svg>
    </div>
  )
}


type GalleryPhoto = { src: string; alt: string; href: string }
type GalleryVideoItem = { src: string; poster: string; title: string }
type GalleryTile = { kind: 'photo'; item: GalleryPhoto } | { kind: 'video'; item: GalleryVideoItem }

const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/ludosport.onde/'

const GALLERY_PHOTOS: GalleryPhoto[] = [
  { src: '/assets/photos/lineup-nazionale-2026.jpg', alt: 'La line-up nazionale LudoSport 2026: decine di atleti in fila con le spade accese', href: INSTAGRAM_PROFILE_URL },
  { src: '/assets/photos/ig-atleti-muro.jpg', alt: "Tre atleti dell'Ordine delle Onde in divisa con le spade accese", href: 'https://www.instagram.com/p/DTOSVUZCiQX/' },
  { src: '/assets/photos/atleta-primopiano.jpg', alt: 'Primo piano di un atleta con la spada luminosa alzata', href: INSTAGRAM_PROFILE_URL },
  { src: '/assets/photos/ig-atleti-tramonto.jpg', alt: 'Quattro atleti con spade luminose al tramonto a Genova', href: 'https://www.instagram.com/p/C_yewRsKR1T/' },
  { src: '/assets/photos/lezione-allaperto.jpg', alt: "Lezione all'aperto: l'istruttore guida gli allievi sul campo", href: INSTAGRAM_PROFILE_URL },
  { src: '/assets/photos/ig-gruppo-palestra.jpg', alt: 'Il gruppo della scuola in palestra con le spade colorate', href: 'https://www.instagram.com/p/DNdxzGEKDcf/' },
  { src: '/assets/photos/atleti-schiena-schiena.jpg', alt: 'Due atleti schiena contro schiena con spade rossa e blu', href: INSTAGRAM_PROFILE_URL },
  { src: '/assets/photos/ig-atleti-campo.jpg', alt: 'Tre atleti in posa sul campo con spade verde, bianca e rossa', href: 'https://www.instagram.com/p/DLazXrkqNRP/' },
  { src: '/assets/photos/atleta-saberstaff.jpg', alt: 'Atleta in divisa rossa con la spada a due lame blu, in guardia alta', href: INSTAGRAM_PROFILE_URL },
  { src: '/assets/photos/duello-notturno.jpg', alt: 'Duello notturno in piazza: due atleti si affrontano con le spade accese', href: INSTAGRAM_PROFILE_URL },
]

const GALLERY_VIDEOS: GalleryVideoItem[] = [
  { src: '/assets/videos/galleria-video-1.mp4', poster: '/assets/videos/galleria-video-1-poster.jpg', title: 'Video LudoSport: combattimenti con spada luminosa' },
  { src: '/assets/videos/galleria-video-2.mp4', poster: '/assets/videos/galleria-video-2-poster.jpg', title: 'Video LudoSport: duelli e allenamenti' },
  { src: '/assets/videos/promo-ludosport.mp4', poster: '/assets/videos/promo-poster.jpg', title: 'Video promozionale LudoSport: duelli con spada luminosa' },
]

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildGalleryTiles(): GalleryTile[] {
  const photos = shuffled(GALLERY_PHOTOS)
  const videos = shuffled(GALLERY_VIDEOS)
  let p = 0
  let v = 0
  const photo = (): GalleryTile => ({ kind: 'photo', item: photos[p++] })
  const video = (): GalleryTile => ({ kind: 'video', item: videos[v++] })
  const tiles: GalleryTile[] = []
  for (const kind of shuffled(['photos', 'photos', 'mixed', 'videos'] as const)) {
    if (kind === 'photos') tiles.push(photo(), photo(), photo(), photo())
    else if (kind === 'videos') tiles.push(video(), video())
    else tiles.push(...shuffled([photo(), photo(), video()]))
  }
  return tiles
}

function App() {
  const galleryTiles = useMemo(buildGalleryTiles, [])

  return (
    <>
      <Header />

      <main>
        <section className="hero" id="top">
          <div className="hero-media" aria-label="Lezione della scuola LudoSport di Genova">
            <video
              className="hero-video"
              src="/assets/videos/promo-ludosport.mp4"
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>

          <div className="shell hero-content">
            <div className="hero-copy">
              <h1>
                Light Saber Combat.
                <span>A Genova.</span>
              </h1>
              <p>
                Una vera scherma con la spada luminosa: tecniche codificate, competizioni internazionali ed una
                comunità aperta a tutti.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  Prenota una prova
                  <Icon name="arrow" />
                </a>
                <a className="button button-outline-light" href={TELEGRAM_CONTACT_URL} target="_blank" rel="noreferrer">
                  <Icon name="telegram" />
                  Scrivici su Telegram
                </a>
              </div>
              <p className="hero-micro">Lezioni di prova gratuite · Nessuna esperienza richiesta · Dai 13 anni in su</p>
              <p className="hero-facts">
                <span>
                  <strong>Uno Sport Internazionale</strong> nato in Italia
                </span>
              </p>
              <ul className="hero-flags" aria-label="Paesi in cui è presente LudoSport">
                <li><img src="https://flagcdn.com/w80/it.png" alt="Italia" title="Italia" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/es.png" alt="Spagna" title="Spagna" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/us.png" alt="Stati Uniti" title="Stati Uniti" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/fr.png" alt="Francia" title="Francia" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/gb.png" alt="Regno Unito" title="Regno Unito" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/se.png" alt="Svezia" title="Svezia" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/de.png" alt="Germania" title="Germania" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/nl.png" alt="Paesi Bassi" title="Paesi Bassi" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/ie.png" alt="Irlanda" title="Irlanda" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/jp.png" alt="Giappone" title="Giappone" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/cz.png" alt="Repubblica Ceca" title="Repubblica Ceca" loading="lazy" /></li>
                <li><img src="https://flagcdn.com/w80/ca.png" alt="Canada" title="Canada" loading="lazy" /></li>
              </ul>
              <a
                className="hero-social"
                href="https://www.instagram.com/ludosport.onde/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="instagram" /> Seguici su Instagram · @ludosport.onde
              </a>
            </div>
          </div>
          <div className="hero-marquee" aria-hidden="true">
            <div className="hero-marquee-track">
              <span>Ordine delle Onde · Light Saber Combat · Genova ·&nbsp;</span>
              <span>Ordine delle Onde · Light Saber Combat · Genova ·&nbsp;</span>
              <span>Ordine delle Onde · Light Saber Combat · Genova ·&nbsp;</span>
              <span>Ordine delle Onde · Light Saber Combat · Genova ·&nbsp;</span>
            </div>
          </div>
        </section>

        <section className="school section-light" id="scuola">
          <div className="shell school-grid">
            <div className="school-photo">
              <img
                src="/assets/photos/prove-ludosport-genova.jpg"
                alt="Fedozzi, istruttore LudoSport, di spalle durante una lezione a Genova"
                loading="lazy"
              />
            </div>

            <div className="school-copy">
              <span className="section-number">01 · La scuola</span>
              <h2>
                Ordine delle <em>Onde</em>
              </h2>
              <p className="school-lead">
                È la scuola LudoSport di Genova, parte dell’Accademia LudoSport Alpha.
              </p>
              <p>
                Il nome richiama il mare di Genova, la nostra città.
              </p>
              <p>
                In palestra ci si allena in gruppo e si combatte in duello. Ma vincere uno scambio non è la cosa
                più importante: contano la tecnica, la correttezza e aiutare chi hai davanti a migliorare.
              </p>
              <a
                className="text-link text-link-dark"
                href="https://ludosportplus.com/school-profile/ludosport-genova-ordine-delle-onde"
                target="_blank"
                rel="noreferrer"
              >
                Profilo ufficiale della scuola
                <Icon name="external" />
              </a>
            </div>
          </div>
        </section>

        <section className="photo-band photo-band-sep" aria-label="Lezione LudoSport in palestra">
          <video
            src="/assets/videos/banda-lezione.mp4"
            poster="/assets/videos/banda-lezione-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Video di una lezione LudoSport in palestra: gli atleti si allenano con le spade luminose"
          />
          <div className="photo-band-overlay" aria-hidden="true" />
          <div className="shell photo-band-content">
            <h2>
              Nel cuore di <em>Genova.</em>
            </h2>
            <p>Una comunità sportiva aperta a tutti, senza categorie né distinzioni.</p>
          </div>
        </section>

        <section className="sport section-light" id="sport">
          <div className="shell sport-grid">
            <div className="sport-copy">
              <span className="section-number">02 · Lo sport</span>
              <h2>
                Cos’è il <em>Light Saber Combat</em>
              </h2>
              <p className="school-lead">
                Abbiamo tutti visto almeno una volta fantastiche coreografie con le spade laser, sul piccolo e sul
                grande schermo. Ma come si può usare una spada laser in un vero confronto sportivo, non
                coreografato? Da questa semplice domanda nasce LudoSport: tecniche codificate, progressione
                didattica, regole strutturate, valori fondativi e competizioni di livello nazionale ed
                internazionale!
              </p>
              <p>
                I duelli sono veri, con regole e arbitri, e ogni atleta dichiara i colpi che riceve: tecnica,
                controllo e correttezza fanno parte dello stesso confronto. Le sette Forme nascono ispirandosi
                alle discipline di scherma reali e le adattano alla light saber, nel sistema creato dai Maestri
                Fondatori.
              </p>
              <p>
                Puoi praticarlo per divertirti e tenerti in forma, oppure entrare nel circuito agonistico, con
                tornei e classifiche nazionali e internazionali. Divisa e metodo sono identici in ogni
                accademia: One Name, One Sky.
              </p>
              <div className="sport-cta">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" /> Prenota la prova gratuita
                </a>
                <a className="button button-outline" href={TELEGRAM_CONTACT_URL} target="_blank" rel="noreferrer">
                  <Icon name="telegram" /> Scrivici su Telegram
                </a>
                <a
                  className="button button-black"
                  href="https://www.instagram.com/ludosport.onde/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="instagram" /> Seguici su Instagram
                </a>
              </div>
            </div>

            <ol className="sport-history">
              <li>
                <strong>2006</strong>
                <div>
                  <h3>Nasce LudoSport</h3>
                  <p>
                    Nel 2006, a Milano, i Maestri Fondatori creano il Light Saber Combat Sportivo e iniziano a
                    insegnare il sistema da loro sviluppato.
                  </p>
                </div>
              </li>
              <li>
                <strong>Il metodo</strong>
                <div>
                  <h3>7 Forme, 3 Armi</h3>
                  <p>
                    Sette Forme e tre Armi, insegnate allo stesso modo in ogni accademia. Gli istruttori si
                    formano e si certificano alla Scuola Internazionale Superiore di LudoSport.
                  </p>
                </div>
              </li>
              <li>
                <strong>Oggi</strong>
                <div>
                  <h3>Un network mondiale</h3>
                  <p>
                    Partendo da Milano si espande in tutta Italia, per poi diventare internazionale: tornei,
                    classifiche e una comunità che condivide lo stesso sport e gli stessi ideali.
                  </p>
                </div>
              </li>
              <li>
                <strong>Genova</strong>
                <div>
                  <h3>L’Ordine delle Onde</h3>
                  <p>
                    La scuola della città, parte dell’Accademia LudoSport Alpha: corsi per chi parte da zero e per
                    chi già compete.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="values-strip" aria-label="Valori LudoSport">
          <div className="shell values-strip-inner">
            {VALUES.map((value) => (
              <div key={value.name}>
                <strong>{value.name}</strong>
                <span>{value.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="trial">
          <div className="shell">
            <div className="trial-grid" id="corsi">
              <div className="section-heading section-heading-dark">
                <span className="section-number">03 · Prima lezione</span>
                <h2>
                  Provare LudoSport <em>è facile</em>
                </h2>
                <p>Scrivici per prenotare una lezione di prova gratuita!</p>
              </div>

              <ol className="trial-steps">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Contattaci</strong>
                    <p>WhatsApp, Instagram o email: chiedi quando puoi provare o iniziare il prossimo corso.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Porta l’essenziale</strong>
                    <p>Abbigliamento comodo e scarpe da palestra. Le spade le fornisce l'Accademia.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Divertiti!</strong>
                    <p>Non serve conoscere la scherma o avere esperienza: parti dalle basi e impari un passo alla volta.</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="trial-cta">
              <p>Vuoi provare con noi?</p>
              <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" />
                Scrivici su WhatsApp
              </a>
              <a className="button button-outline-light" href={TELEGRAM_CONTACT_URL} target="_blank" rel="noreferrer">
                <Icon name="telegram" />
                Scrivici su Telegram
              </a>
            </div>
          </div>
        </section>

        <section className="schedule section-light" id="calendario">
          <div className="shell schedule-grid">
            <div className="section-heading">
              <span className="section-number">04 · Calendario</span>
              <h2>
                Lezioni ed eventi <em>in calendario</em>
              </h2>
              <p>
                Le prossime lezioni e gli eventi della scuola.
              </p>
            </div>

            <div className="calendar-panel">
              <div className="calendar-panel-head">
                <div>
                  <span>Calendario live</span>
                  <strong>Aggiornato automaticamente</strong>
                </div>
                <a href={GOOGLE_CALENDAR_URL} target="_blank" rel="noreferrer">
                  Apri in Google Calendar
                  <Icon name="external" />
                </a>
              </div>
              <CalendarEvents
                calendarId={GOOGLE_CALENDAR_ID}
                calendarUrl={GOOGLE_CALENDAR_URL}
                maxEvents={5}
                whatsappUrl={WHATSAPP_URL}
                telegramUrl={TELEGRAM_CONTACT_URL}
              />
            </div>

            <div className="gyms">
              <h3>Dove ci alleniamo</h3>
              <div className="gyms-grid">
                <article className="gym-card">
                  <strong>PalaGym Assarotti</strong>
                  <span>Via San Bartolomeo degli Armeni, 1 · 16122 Genova</span>
                  <p>Le forme avanzate</p>
                </article>
                <article className="gym-card">
                  <strong>Ardita Club Genova 2</strong>
                  <span>Via Angelo Carrara, 160 · 16147 Genova</span>
                  <p>Forma 1 per principianti e Forma 3 doppie spade</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="photo-band" aria-label="La comunità LudoSport">
          <img
            src="/assets/photos/lineup-nazionale-2026.jpg"
            alt="La line-up nazionale LudoSport 2026: decine di atleti in fila con le spade accese"
            loading="lazy"
          />
          <div className="photo-band-overlay" aria-hidden="true" />
          <div className="shell photo-band-content">
            <h2>
              One Name. <em>One Sky.</em>
            </h2>
            <p>Scuole, atleti e istruttori condividono lo stesso sistema codificato in tutto il mondo. Anche qui a Genova.</p>
            <div className="photo-band-cta">
              <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> Prenota la prova gratuita
              </a>
              <a className="button button-outline-light" href={TELEGRAM_CONTACT_URL} target="_blank" rel="noreferrer">
                <Icon name="telegram" /> Scrivici su Telegram
              </a>
              <a
                className="button button-outline-light"
                href="https://www.instagram.com/ludosport.onde/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="instagram" /> @ludosport.onde
              </a>
            </div>
          </div>
        </section>

        <section className="network section-light" id="ludosport">
          <div className="shell network-grid">
            <div className="section-heading">
              <span className="section-number">05 · Il network</span>
              <h2>
                Nato in Italia <em>Praticato in tutto il mondo</em>
              </h2>
              <p>
                Uno sport nato in Italia, con accademie in tutto il mondo.
              </p>
              <div className="network-links">
                <a href="https://www.ludosport.net/Learning-Path.html" target="_blank" rel="noreferrer">
                  Percorso didattico <Icon name="external" />
                </a>
                <a href="https://www.italia.ludosport.net/" target="_blank" rel="noreferrer">
                  LudoSport Italia <Icon name="external" />
                </a>
              </div>
            </div>

            <div className="network-facts">
              {NETWORK_FACTS.map(([number, label]) => (
                <div key={number}>
                  <strong>{number}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="photo-band photo-band-sep photo-band-divider" aria-label="Lezione di LudoSport all'aperto">
          <img
            src="/assets/photos/lezione-allaperto.jpg"
            alt="Lezione di LudoSport all'aperto: l'istruttore guida gli allievi con le spade accese"
            loading="lazy"
          />
        </section>

        <section className="forms section-light" id="forme">
          <div className="shell">
            <div className="section-heading">
              <span className="section-number">06 · Forme e armi</span>
              <h2>
                7 Forme. <em>3 Armi.</em>
              </h2>
              <p>
                Ogni Forma è un modo diverso di combattere: si parte dalla Forma 1 e si costruisce il proprio
                stile, una tecnica alla volta.
              </p>
            </div>

            <div className="forms-grid">
              {FORMS.map((form) => (
                <article className="form-card" key={form.number}>
                  <span className="form-card-logo">
                    <img src={form.logo} alt="" loading="lazy" />
                  </span>
                  <span className="form-card-number">F{form.number}</span>
                  <strong>{form.name}</strong>
                  <em>{form.trait}</em>
                  <p className="form-card-desc">{form.desc}</p>
                </article>
              ))}
            </div>

            <div className="weapons-grid">
              {WEAPONS.map((weapon) => (
                <article className="weapon-card" key={weapon.name}>
                  <span className="weapon-card-logo">
                    <img src={weapon.logo} alt="" loading="lazy" />
                  </span>
                  <strong>{weapon.name}</strong>
                  <span>{weapon.detail}</span>
                </article>
              ))}
            </div>
            <p className="forms-note">1 sport: il Light Saber Combat Sportivo.</p>

            <div className="forms-cta">
              <p>
                <strong>Pronto a impugnare la spada?</strong> La prima lezione è gratuita: vieni a provare la Forma 1.
              </p>
              <div className="forms-cta-actions">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" /> Scrivici su WhatsApp
                </a>
                <a className="button button-outline" href={TELEGRAM_CONTACT_URL} target="_blank" rel="noreferrer">
                  <Icon name="telegram" /> Scrivici su Telegram
                </a>
                <a
                  className="button button-black"
                  href="https://www.instagram.com/ludosport.onde/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="instagram" /> Seguici su Instagram
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="equipment" id="attrezzatura">
          <WaveDivider inverted />
          <div className="shell equipment-grid">
            <div className="equipment-copy">
              <span className="section-number">Attrezzatura</span>
              <h2>
                Una spada luminosa <em>Progettata per lo sport</em>
              </h2>
              <p>
                Usiamo le spade ufficiali LudoSport, progettate con i Maestri Fondatori per allenarsi e
                combattere in sicurezza.
              </p>
              <a
                className="button button-outline-light"
                href="https://lamadiluce.it/prodotto/polaris-evo-basic/"
                target="_blank"
                rel="noreferrer"
              >
                Scopri Lama di Luce
                <Icon name="external" />
              </a>
            </div>

            <div className="equipment-photo">
              <div className="equipment-orbit" aria-hidden="true" />
              <img
                src="/assets/photos/spade-luminose-colorate.webp"
                alt="Otto spade luminose sportive con lame di colori diversi"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="social-band" aria-label="Seguici sui social">
          <div className="shell social-band-inner">
            <div>
              <span>Seguici</span>
              <h2>Le Onde in azione.</h2>
              <p>Duelli, allenamenti ed eventi.</p>
            </div>
            <div className="social-band-links">
              <a
                className="button button-primary"
                href="https://www.instagram.com/ludosport.onde/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="instagram" /> Instagram · @ludosport.onde
              </a>
              <a className="button button-outline-light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> Scrivici su WhatsApp
              </a>
              <a
                className="button button-outline-light"
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="telegram" /> Canale Telegram · @lsonde
              </a>
            </div>
          </div>
          <div className="shell social-gallery">
            {galleryTiles.map((tile) =>
              tile.kind === 'photo' ? (
                <a key={tile.item.src} href={tile.item.href} target="_blank" rel="noreferrer">
                  <img src={tile.item.src} alt={tile.item.alt} loading="lazy" />
                </a>
              ) : (
                <AutoplayVideo
                  key={tile.item.src}
                  src={tile.item.src}
                  poster={tile.item.poster}
                  title={tile.item.title}
                />
              ),
            )}
          </div>
        </section>

      </main>

      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-brand">
            <img src="/assets/brand/logo-ordine.svg" alt="" />
            <div>
              <strong>Ordine delle Onde</strong>
              <span>LudoSport Genova</span>
            </div>
          </div>

          <div className="footer-contact">
            <span className="footer-label">Contatti</span>
            <a href="mailto:genova@ludosport.net">
              <Icon name="mail" /> genova@ludosport.net
            </a>
            <a href="tel:+393200809640">
              <Icon name="whatsapp" /> +39 320 0809640
            </a>
            <a href="https://www.instagram.com/ludosport.onde/" target="_blank" rel="noreferrer">
              <Icon name="instagram" /> @ludosport.onde
            </a>
          </div>

          <div className="footer-gyms">
            <span className="footer-label">Le palestre</span>
            <address>
              <strong>PalaGym Assarotti</strong>
              Via San Bartolomeo degli Armeni, 1
              <br />
              16122 Genova · forme avanzate
            </address>
            <address>
              <strong>Ardita Club Genova 2</strong>
              Via Angelo Carrara, 160
              <br />
              16147 Genova · Forma 1 e Forma 3 doppie spade
            </address>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Ordine delle Onde</span>
        </div>
      </footer>

    </>
  )
}

export default App
