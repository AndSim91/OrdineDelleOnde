import { useCallback, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { Header } from './components/Header'
import { Icon } from './components/Icons'
import { MemberDrawer } from './components/MemberDrawer'

const WHATSAPP_URL =
  'https://wa.me/393200809640?text=Ciao%2C%20vorrei%20avere%20informazioni%20per%20provare%20LudoSport%20a%20Genova.'

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar?cid=bHVkb3Nwb3J0LmdlQGdtYWlsLmNvbQ'

const GOOGLE_CALENDAR_EMBED_URL =
  'https://calendar.google.com/calendar/embed?src=ludosport.ge%40gmail.com&ctz=Europe%2FRome&mode=AGENDA&showPrint=0&showTabs=0&showCalendars=0&showTz=0'

const NETWORK_FACTS = [
  ['2006', 'LudoSport nasce a Milano'],
  ['7', 'forme di combattimento'],
  ['3', 'configurazioni: spada lunga, doppia e saberstaff'],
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
            <img
              src="/assets/photos/prove-ludosport-genova.jpg"
              alt="Un istruttore durante una lezione LudoSport in palestra"
              fetchPriority="high"
            />
          </div>

          <div className="shell hero-content">
            <div className="hero-copy">
              <h1>
                Light Saber Combat.
                <span>A Genova.</span>
              </h1>
              <p>
                Uno sport schermistico con tecniche codificate, combattimenti reali e una comunità aperta a tutti.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  Prenota una prova
                  <Icon name="arrow" />
                </a>
                <a className="text-link" href="#scuola">
                  Scopri la scuola
                </a>
              </div>
            </div>
          </div>
          <WaveDivider />
        </section>

        <section className="schedule section-light" id="calendario">
          <div className="shell schedule-grid">
            <div className="section-heading">
              <span className="section-number">01 · Calendario</span>
              <h2>
                Lezioni ed eventi <em>in calendario</em>
              </h2>
              <p>
                Tutti gli appuntamenti della scuola in un solo posto, aggiornati automaticamente da Google Calendar.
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
              <div className="calendar-frame">
                <iframe
                  src={GOOGLE_CALENDAR_EMBED_URL}
                  title="Calendario delle lezioni e degli eventi di Ordine delle Onde"
                  loading="lazy"
                />
              </div>
              <p className="calendar-note">
                Se non vedi appuntamenti, al momento non ci sono lezioni o eventi programmati.
              </p>
            </div>
          </div>
        </section>

        <section className="trial" id="prova">
          <WaveDivider inverted />
          <div className="shell trial-grid">
            <div className="section-heading section-heading-dark">
              <span className="section-number">02 · Prima lezione</span>
              <h2>
                Per provare serve <em>poco.</em>
              </h2>
              <p>Quando trovi una data adatta, scrivici: ti diremo se c’è posto e cosa aspettarti in palestra.</p>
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
                  <strong>Al resto pensiamo noi</strong>
                  <p>Per la prova troverai l’attrezzatura necessaria in palestra.</p>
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

        <section className="school section-light" id="scuola">
          <div className="shell school-grid">
            <div className="school-photo">
              <img
                src="/assets/photos/ludosport-official-training.jpg"
                alt="Atleti LudoSport durante un allenamento ufficiale"
                loading="lazy"
              />
              <div className="school-mark" aria-hidden="true">
                <img src="/assets/brand/logo-ordine.svg" alt="" />
              </div>
            </div>

            <div className="school-copy">
              <span className="section-number">03 · La scuola</span>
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
              <div className="values" aria-label="Valori della scuola">
                <span>Servizio</span>
                <span>Cura</span>
                <span>Rispetto</span>
              </div>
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

        <section className="equipment" id="corsi">
          <WaveDivider inverted />
          <div className="shell equipment-grid">
            <div className="equipment-copy">
              <span className="section-number">04 · Attrezzatura</span>
              <h2>
                Una spada luminosa. <em>Progettata per lo sport.</em>
              </h2>
              <p>
                In LudoSport si usa Polaris, lo strumento sportivo modulare sviluppato da LamaDiLuce insieme ai
                Maestri Fondatori per allenamento, combattimento e competizione.
              </p>
              <dl className="equipment-facts">
                <div>
                  <dt>Controllo</dt>
                  <dd>Bilanciamento regolabile e impugnatura ergonomica.</dd>
                </div>
                <div>
                  <dt>Affidabilità</dt>
                  <dd>Componenti pensati per sollecitazioni ripetute.</dd>
                </div>
                <div>
                  <dt>Standard</dt>
                  <dd>Lame da combattimento conformi alle misure LudoSport.</dd>
                </div>
              </dl>
              <a
                className="button button-outline-light"
                href="https://lamadiluce.it/prodotto/polaris-evo-basic/"
                target="_blank"
                rel="noreferrer"
              >
                Scopri Polaris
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
              <span>Le spade luminose della scuola</span>
            </div>
          </div>
        </section>

        <section className="network section-light" id="ludosport">
          <div className="shell network-grid">
            <div className="section-heading">
              <span className="section-number">05 · Il network</span>
              <h2>
                Nato in Italia. <em>Praticato nel mondo.</em>
              </h2>
              <p>
                LudoSport è una disciplina schermistica con un percorso progressivo, regole condivise e un network
                internazionale di scuole e accademie.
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

        <section className="members-band">
          <div className="shell members-band-inner">
            <div>
              <span>Sei già dei nostri?</span>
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
            PalaGym Assarotti
            <br />
            Via San Bartolomeo degli Armeni, 1
            <br />
            16122 Genova
          </address>
        </div>

        <div className="shell footer-bottom">
          <p>
            LudoSport™ e lo Sporting Light Saber Combat non sono associati a The Walt Disney Company, Lucasfilm
            Ltd., LFL Ltd. o ad altri titolari di proprietà intellettuali legate al marchio Star Wars®.
          </p>
          <span>© {new Date().getFullYear()} Ordine delle Onde</span>
        </div>
      </footer>

      <BottomNav onOpenMembers={openMembers} />
      <MemberDrawer open={membersOpen} onClose={closeMembers} />
    </>
  )
}

export default App
