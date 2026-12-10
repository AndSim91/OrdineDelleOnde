import { useCallback, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { CalendarEvents } from './components/CalendarEvents'
import { Header } from './components/Header'
import { Icon } from './components/Icons'
import { MemberDrawer } from './components/MemberDrawer'

const WHATSAPP_URL =
  'https://wa.me/393200809640?text=Ciao%21%20Ho%20visto%20il%20sito%20di%20Ludosport%20Genova%20e%20vorrei%20chiedervi%20informazioni%20riguardanti%20i%20corsi.'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar?cid=bHVkb3Nwb3J0LmdlQGdtYWlsLmNvbQ'

const GOOGLE_CALENDAR_ID = 'ludosport.ge@gmail.com'

const NETWORK_FACTS = [
  ['2006', 'Anno di nascita di Ludosport a Milano'],
  ['7', 'Forme di combattimento'],
  ['3', 'Tipi di arma: spada lunga, doppia spada corta e saberstaff'],
] as const

const FORMS = [
  { number: '1', name: 'Forma 1', trait: 'Equilibrata', desc: 'La base di tutto: equilibrio, controllo e precisione nel gesto.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form1.png' },
  { number: '2', name: 'Forma 2', trait: 'Esplosiva', desc: 'Attacchi rapidi e diretti, con potenza esplosiva.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form2.png' },
  { number: '3', name: 'Forma 3', trait: 'Ingannevole', desc: 'Finte e inganni: colpisci dove l’avversario non ti aspetta.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form3.png' },
  { number: '4', name: 'Forma 4', trait: 'Imprevedibile', desc: 'Cambi di ritmo e traiettorie che non si possono prevedere.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form4.png' },
  { number: '5', name: 'Forma 5', trait: 'Minacciosa', desc: 'Pressione costante che costringe l’avversario in difesa.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form5.png' },
  { number: '6', name: 'Forma 6', trait: 'Sofisticata', desc: 'Tecnica raffinata: colpi eleganti, misurati e precisi.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form6.png' },
  { number: '7', name: 'Forma 7', trait: 'Aggressiva', desc: 'Offensiva totale, senza mai lasciare respiro all’avversario.', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Form7.png' },
] as const

const WEAPONS = [
  { name: 'Spada lunga', detail: 'La classica, a una mano', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Long.png' },
  { name: 'Doppia spada corta', detail: 'Due lame, una per mano', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Dual.png' },
  { name: 'Saberstaff', detail: 'Spada a due lame', logo: 'https://www.italia.ludosport.net/wp-content/uploads/2026/09/Staff.png' },
] as const

const VALUES = [
  { name: 'Servizio', detail: 'Crescere insieme agli altri' },
  { name: 'Cura', detail: 'Controllare il proprio gesto' },
  { name: 'Rispetto', detail: 'Compagni, avversari e regole' },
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

function App() {
  const [membersOpen, setMembersOpen] = useState(false)
  const openMembers = useCallback(() => setMembersOpen(true), [])
  const closeMembers = useCallback(() => setMembersOpen(false), [])

  return (
    <>
      <Header onOpenMembers={openMembers} />

      <main>
        <section className="hero" id="top">
          <div className="hero-media" aria-label="Lezione della scuola LudoSport di Genova">
            <iframe
              className="hero-video"
              src="https://www.youtube-nocookie.com/embed/fmhDb_SwKU0?autoplay=1&mute=1&loop=1&playlist=fmhDb_SwKU0&controls=0&modestbranding=1&rel=0&playsinline=1"
              title="Video LudoSport: combattimenti con spada laser"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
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
                Uno sport schermistico con tecniche codificate, veri combattimenti e una comunità inclusiva e accogliente!
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  Prenota una prova
                  <Icon name="arrow" />
                </a>
              </div>
              <p className="hero-micro">Prima lezione gratuita · Nessuna esperienza richiesta · La spada te la prestiamo noi</p>
              <p className="hero-facts">
                <span>
                  <strong>7</strong> Forme
                </span>
                <span>
                  <strong>3</strong> Armi
                </span>
                <span>
                  <strong>Dal 2006</strong> in Italia
                </span>
              </p>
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
                Il nome viene dal mare della città. Lo ritrovi nel nostro modo di muoverci: continuità, controllo e
                capacità di cambiare ritmo senza perdere la misura.
              </p>
              <p>
                In palestra si lavora insieme. Il confronto è reale, ma la qualità del gesto e la crescita di chi hai
                davanti contano più del risultato.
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

        <section className="sport section-light" id="sport">
          <div className="shell sport-grid">
            <div className="sport-copy">
              <span className="section-number">02 · Lo sport</span>
              <h2>
                Cos’è il <em>Light Saber Combat</em>
              </h2>
              <p className="school-lead">
                Uno sport schermistico vero e proprio: duelli reali con spade luminose sportive, tecniche codificate
                e un percorso di crescita uguale in tutto il mondo.
              </p>
              <p>
                Non è una coreografia e non è un gioco di ruolo: si combatte davvero, con regole precise, arbitri e
                classifiche. Le sette Forme si ispirano alle discipline schermistiche reali e le adattano alla spada
                luminosa, in un sistema creato dai Maestri Fondatori di LudoSport.
              </p>
              <p>
                Si può praticare per divertirsi e restare in forma, oppure competere nel circuito LudoSport, con
                tornei e classifiche nazionali e internazionali. La divisa e il metodo sono gli stessi in ogni
                accademia del network: One Name, One Sky, un solo nome sotto un solo cielo.
              </p>
              <div className="sport-cta">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" /> Prenota la prova gratuita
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
                    A Milano i Maestri Fondatori creano lo Sporting Light Saber Combat: la prima accademia al mondo
                    dedicata a questo sport.
                  </p>
                </div>
              </li>
              <li>
                <strong>Il metodo</strong>
                <div>
                  <h3>7 Forme, 3 Armi</h3>
                  <p>
                    Un percorso didattico codificato, con istruttori formati e certificati dalla Scuola
                    Internazionale Superiore di LudoSport.
                  </p>
                </div>
              </li>
              <li>
                <strong>Oggi</strong>
                <div>
                  <h3>Un network mondiale</h3>
                  <p>
                    Accademie in tutto il mondo, tornei, classifiche e una comunità che si ritrova anche fuori dalla
                    palestra.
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

        <section className="trial" id="corsi">
          <WaveDivider inverted />
          <div className="shell trial-grid">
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
                  <p>WhatsApp, Instagram o email: scegli il canale più comodo.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Porta l’essenziale</strong>
                  <p>Maglietta, pantaloni comodi e scarpe da palestra.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Divertiti!</strong>
                  <p>Non serve portare nulla di particolare, ti forniremo noi l'attrezzatura necessaria.</p>
                </div>
              </li>
            </ol>

            <div className="trial-cta">
              <p>Vuoi provare con noi?</p>
              <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" />
                Scrivici su WhatsApp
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
                Seguici in tutti i nostri appuntamenti futuri!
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
              <CalendarEvents calendarId={GOOGLE_CALENDAR_ID} calendarUrl={GOOGLE_CALENDAR_URL} maxEvents={5} />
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
            <p>La comunità internazionale di LudoSport ti aspetta anche a Genova.</p>
            <div className="photo-band-cta">
              <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> Prenota la prova gratuita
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
                Una disciplina schermistica con un network
                internazionale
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
            <p className="forms-note">1 sport: lo Sporting Light Saber Combat.</p>

            <div className="forms-cta">
              <p>
                <strong>Pronto a impugnare la spada?</strong> La prima lezione è gratuita: vieni a provare la Forma 1.
              </p>
              <div className="forms-cta-actions">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" /> Scrivici su WhatsApp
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
                LudoSport utilizza spade da combattimento sportivo sviluppate assieme ai
                Maestri Fondatori per allenarsi e competere in sicurezza!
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
              <h2>Guarda come ci alleniamo.</h2>
              <p>Foto, video e duelli della scuola, ogni settimana.</p>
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
            </div>
          </div>
          <div className="shell social-gallery">
            <a href="https://www.instagram.com/ludosport.onde/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/lineup-nazionale-2026.jpg" alt="La line-up nazionale LudoSport 2026: decine di atleti in fila con le spade accese" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/p/DTOSVUZCiQX/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/ig-atleti-muro.jpg" alt="Tre atleti dell'Ordine delle Onde in divisa con le spade accese" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/ludosport.onde/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/atleta-primopiano.jpg" alt="Primo piano di un atleta con la spada luminosa alzata" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/p/C_yewRsKR1T/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/ig-atleti-tramonto.jpg" alt="Quattro atleti con spade luminose al tramonto a Genova" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/ludosport.onde/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/lezione-allaperto.jpg" alt="Lezione all'aperto: l'istruttore guida gli allievi sul campo" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/p/DNdxzGEKDcf/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/ig-gruppo-palestra.jpg" alt="Il gruppo della scuola in palestra con le spade colorate" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/ludosport.onde/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/atleti-schiena-schiena.jpg" alt="Due atleti schiena contro schiena con spade rossa e blu" loading="lazy" />
            </a>
            <a href="https://www.instagram.com/p/DLazXrkqNRP/" target="_blank" rel="noreferrer">
              <img src="/assets/photos/ig-atleti-campo.jpg" alt="Tre atleti in posa sul campo con spade verde, bianca e rossa" loading="lazy" />
            </a>
          </div>
        </section>

        <section className="members-band">
          <div className="shell members-band-inner">
            <div>
              <span>Sei già iscritto?</span>
              <h2>Avvisi, documenti e collegamenti utili.</h2>
            </div>
            <button className="button button-black" type="button" onClick={openMembers}>
              Apri l’area iscritti
              <Icon name="arrow" />
            </button>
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

        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Ordine delle Onde</span>
        </div>
      </footer>

      <BottomNav onOpenMembers={openMembers} />
      <MemberDrawer open={membersOpen} onClose={closeMembers} />
    </>
  )
}

export default App
