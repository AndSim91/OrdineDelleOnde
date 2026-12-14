import { type CSSProperties, useLayoutEffect, useMemo } from 'react'
import { AutoplayVideo } from './components/AutoplayVideo'
import { CALENDAR_URL, contactLinks } from './calendar'
import { useSchoolCalendar } from './useSchoolCalendar'
import { Courses, Questions } from './components/PracticalInfo'
import { CalendarEvents, NextTrial } from './components/CalendarEvents'
import { ContactCta } from './components/ContactCta'
import { Header } from './components/Header'
import { Icon } from './components/Icons'

const TELEGRAM_CHANNEL_URL = 'https://t.me/lsonde'
const NETWORK_FACTS = [
  ['2006', 'Anno di nascita di LudoSport a Milano'],
  ['12', 'Nazioni con accademie LudoSport attive'],
  ['2.000+', 'Praticanti in tutto il mondo'],
] as const

// Loghi originali di LudoSport Italia: https://www.italia.ludosport.net/wp-content/uploads/2026/09/
const FORMS = [
  { number: '1', name: 'Forma 1', trait: 'Equilibrata', desc: 'La base di tutto: equilibrio, controllo e precisione.', logo: '/assets/forme/Form1.png' },
  { number: '2', name: 'Forma 2', trait: 'Esplosiva', desc: 'Attacchi rapidi e diretti, con potenza esplosiva.', logo: '/assets/forme/Form2.png' },
  { number: '3', name: 'Forma 3', trait: 'Ingannevole', desc: 'Finte e inganni: colpisci dove l’avversario non ti aspetta.', logo: '/assets/forme/Form3.png' },
  { number: '4', name: 'Forma 4', trait: 'Imprevedibile', desc: 'Cambi di ritmo e traiettorie imprevedibili.', logo: '/assets/forme/Form4.png' },
  { number: '5', name: 'Forma 5', trait: 'Minacciosa', desc: 'Pressione costante e massimo controllo dell’arena.', logo: '/assets/forme/Form5.png' },
  { number: '6', name: 'Forma 6', trait: 'Sofisticata', desc: 'Colpi misurati, eleganti e precisi.', logo: '/assets/forme/Form6.png' },
  { number: '7', name: 'Forma 7', trait: 'Aggressiva', desc: 'Offensività totale, senza lasciare respiro all’avversario.', logo: '/assets/forme/Form7.png' },
] as const

const WEAPONS = [
  {
    id: 'long',
    name: 'Spada lunga',
    detail: 'La classica, a una mano',
    logo: '/assets/forme/Long.png',
    // LudoSport Italia: https://www.italia.ludosport.net/wp-content/uploads/2026/09/Cami-768x512.jpg
    photo: '/assets/photos/ludosport-spada-lunga.jpg',
  },
  {
    id: 'dual',
    name: 'Doppia spada corta',
    detail: 'Due lame, una per mano',
    logo: '/assets/forme/Dual.png',
    // LudoSport Italia: https://www.italia.ludosport.net/wp-content/uploads/2024/05/Accademico24_054-768x512.jpg
    photo: '/assets/photos/ludosport-doppia-corta.jpg',
  },
  {
    id: 'staff',
    name: 'Saberstaff',
    detail: 'Spada a due lame',
    logo: '/assets/forme/Staff.png',
    // LamaDiLuce: https://lamadiluce.it/wp-content/uploads/2025/10/DAY1_2-saberstaff-poses-768x768.jpg
    photo: '/assets/photos/ludosport-saberstaff.jpg',
  },
] as const

const VALUES = [
  { name: 'Servizio', detail: 'Crescere insieme agli altri' },
  { name: 'Cura', detail: 'Il controllo delle tecniche e dei colpi' },
  { name: 'Rispetto', detail: 'Rispettare compagni, avversari e istituzioni' },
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


function AnniversaryLogo() {
  return (
    <img
      src="/assets/brand/ludosport-20-anni.png"
      alt="20 anni di LudoSport"
      width="3536"
      height="2864"
      loading="lazy"
      decoding="async"
    />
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
  const calendar = useSchoolCalendar()

  // Il browser può cercare la sezione prima che React l'abbia inserita nella pagina.
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (!target) return
    const align = () => target.scrollIntoView({ behavior: 'instant' })
    align()
    const initialY = window.scrollY
    let cancelled = false
    void document.fonts.ready.then(() => {
      if (!cancelled && Math.abs(window.scrollY - initialY) < 2) align()
    })
    return () => { cancelled = true }
  }, [])

  return (
    <>
      <Header />

      <main>
        <section className="hero" id="top">
          <AutoplayVideo
            variant="hero"
            src="/assets/videos/prova-genova.mp4"
            poster="/assets/photos/duello-notturno.jpg"
            title="LudoSport in azione"
          />
          <div className="shell hero-content">
            <div className="hero-copy">
              <h1>Light Saber <br />Combat <span>a Genova!</span></h1>
              <p>Unisciti alla scherma del futuro di LudoSport</p>
              <div className="hero-actions">
                <ContactCta label="Prenota una prova gratuita" event={calendar.nextTrial} />
                <a className="text-link" href="#corsi">Le nostre sedi <Icon name="arrow" /></a>
              </div>
              <p className="hero-micro">Prova gratuita · Dai 13 anni · Nessuna esperienza richiesta</p>
            </div>
          </div>
        </section>

        <NextTrial event={calendar.nextTrial} loading={calendar.status === 'loading'} />

        <section className="sport section-light" id="sport">
          <div className="shell sport-grid">
            <div className="sport-copy">
              <span className="section-number">01 · Lo sport</span>
              <h2>
                Cos’è il <em>Light Saber Combat?</em>
              </h2>
              <p className="school-lead">
                Due atleti si affrontano in arena con le spade luminose per aggiudicarsi il duello.
              </p>
              <p>
                In LudoSport impari a muoverti, a controllare i colpi e a riconoscere quelli ricevuti.
                Si parte dalla Forma 1 e si cresce insieme ai compagni, con regole comuni in tutte le accademie.
              </p>
              <p>
                Puoi allenarti per stare in forma e divertirti, oppure partecipare ai tornei nazionali e internazionali.
              </p>
              <div className="sport-cta">
                <a className="text-link text-link-dark" href="#forme">Le sette Forme <Icon name="arrow" /></a>
                <a className="text-link text-link-dark" href="#ludosport">Il network <Icon name="arrow" /></a>
              </div>
            </div>

            <ol className="sport-history">
              <li className="sport-origin">
                <strong>
                  2006
                  <AnniversaryLogo />
                </strong>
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
              <span className="section-number">02 · La scuola</span>
              <h2>
                Ordine delle <em>Onde</em>
              </h2>
              <p className="school-lead">
                La scuola LudoSport di Genova, parte dell’Accademia LudoSport Alpha.
              </p>
              <p>
                Il nome dell’Ordine richiama il mare di Genova, la nostra città.
              </p>
              <p>
                In palestra ci si allena in gruppo e si compete nei duelli. Ma vincere un combattimento non è la cosa
                più importante: contano la tecnica, la correttezza e aiutare chi hai davanti a migliorare.
              </p>
              <p>
                <strong>Andrea Ungaro</strong> è il referente della sede di Genova.
                Scrivigli per concordare la tua prima lezione e conoscere il gruppo.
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
          <AutoplayVideo
            variant="band"
            src="/assets/videos/banda-lezione.mp4"
            poster="/assets/videos/banda-lezione-poster.jpg"
            title="Lezione in palestra a Genova"
          />
          <div className="photo-band-overlay" aria-hidden="true" />
          <div className="shell photo-band-content">
            <h2>
              Nel cuore di <em>Genova.</em>
            </h2>
            <p>Una comunità sportiva aperta a tutti, senza categorie né distinzioni.</p>
          </div>
        </section>

        <Courses events={calendar.events} now={calendar.now} />

        <section className="trial" id="prima-lezione">
          <div className="shell">
            <div className="trial-grid">
              <div className="section-heading section-heading-dark">
                <span className="section-number">04 · Prima lezione</span>
                <h2>
                  Provare LudoSport <em>è facile</em>
                </h2>
                <p>La prima lezione è gratuita. Scegli come contattarci e attendi la conferma della scuola.</p>
                <ContactCta label="Richiedi la prova" event={calendar.nextTrial} />
              </div>

              <ol className="trial-steps">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Contattaci</strong>
                    <p>Scrivici su WhatsApp o Telegram. Ti confermiamo la data e la palestra.</p>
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
                    <p>Parti dalle basi insieme al gruppo. Puoi provare anche se non hai mai praticato scherma.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="schedule section-light" id="calendario">
          <div className="shell schedule-grid">
            <div className="section-heading">
              <span className="section-number">05 · Calendario</span>
              <h2>
                Lezioni <em>ed eventi</em>
              </h2>
              <p>
                {calendar.nextTrial
                  ? 'Se inizi da zero, cerca gli appuntamenti in evidenza per principianti.'
                  : 'Per la tua prima lezione, scrivici e concordiamo una data insieme.'}
              </p>
              <a className="text-link text-link-dark" href="#prova">
                {calendar.nextTrial ? 'Vai alla prossima prova' : 'Chiedi le date'} <Icon name="arrow" />
              </a>
            </div>

            <div className="calendar-panel">
              <div className="calendar-panel-head">
                <div>
                  <span>Google Calendar</span>
                  <strong>{calendar.status === 'ready' ? 'Prossimi appuntamenti' : 'Calendario della scuola'}</strong>
                </div>
                <a href={CALENDAR_URL} target="_blank" rel="noreferrer">
                  Apri in Google Calendar
                  <Icon name="external" />
                </a>
              </div>
              <CalendarEvents {...calendar} />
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
              <a className="button button-outline-light" href={contactLinks().whatsapp} target="_blank" rel="noreferrer">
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

        <section className="photo-band photo-band-anniversary" aria-label="La comunità LudoSport">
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
              <ContactCta label="Prenota la prova gratuita" event={calendar.nextTrial} />
              <a
                className="button button-outline-light"
                href="https://www.instagram.com/ludosport.onde/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="instagram" /> @ludosport.onde
              </a>
            </div>
            <div className="anniversary-logo">
              <AnniversaryLogo />
            </div>
          </div>
        </section>

        <section className="network section-light" id="ludosport">
          <div className="shell network-grid">
            <div className="section-heading">
              <span className="section-number">06 · Il network</span>
              <h2>
                Nato in Italia <em>Praticato in tutto il mondo</em>
              </h2>
              <p>
                Uno sport nato in Italia, con accademie in tutto il mondo.
              </p>
              <ul className="network-flags" aria-label="Paesi in cui è presente LudoSport">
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
              <span className="section-number">07 · Forme e armi</span>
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
                <article
                  className="form-card"
                  key={form.number}
                  style={{ '--form-logo': `url("${form.logo}")` } as CSSProperties}
                >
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
                <article className={`weapon-card weapon-card--${weapon.id}`} key={weapon.id}>
                  <img className="weapon-card-photo" src={weapon.photo} alt="" loading="lazy" />
                  <span className="weapon-card-logo">
                    <img src={weapon.logo} alt="" loading="lazy" />
                  </span>
                  <strong>{weapon.name}</strong>
                  <span className="weapon-card-detail">{weapon.detail}</span>
                </article>
              ))}
            </div>
            <p className="forms-note">1 sport: il Light Saber Combat Sportivo.</p>

            <div className="forms-cta">
              <p>
                <strong>Pronto a impugnare la spada?</strong> Vieni a provare il nostro sport in una lezione di prova
                gratuita!
              </p>
              <div className="forms-cta-actions">
                <ContactCta label="Scrivici" event={calendar.nextTrial} />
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

        <Questions />
      </main>

      <footer className="site-footer" id="contatti">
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
              16122 Genova · Corsi avanzati
            </address>
            <address>
              <strong>Ardita Club Genova 2</strong>
              Via Angelo Carrara, 160
              <br />
              16147 Genova · Forma 1 per principianti e Forma 3 doppie spade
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
