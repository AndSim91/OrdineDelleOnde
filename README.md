# Ordine delle Onde

Portale mobile-first della scuola LudoSport di Genova.

## Avvio locale

```powershell
npm.cmd install
npm.cmd run dev
```

Per i controlli locali usa Node.js 24.

```powershell
npm.cmd test
npm.cmd run typecheck
npm.cmd run build
```

## Pagina per gli eventi

Per il QR code usa [ordine-delle-onde.vercel.app/prova](https://ordine-delle-onde.vercel.app/prova).
La pagina mostra la prossima prova e i contatti della scuola. Il collegamento
`/#prova` continua a portare alla sezione della homepage.

In tutti i menu di prenotazione, «eMail» apre una bozza per `genova@ludosport.net`
nell’app di posta del visitatore, senza chiedere nome o telefono. Il visitatore
deve inviarla dall’app. Il sito non registra le richieste.

## Eventi da Google Calendar

La homepage, le due sedi e il calendario condividono gli eventi pubblici di
`ludosport.ge@gmail.com`. Il sito mostra i primi cinque appuntamenti e permette di
espandere l’elenco. Cerca la prossima prova anche tra quelli successivi, entro 60 giorni.

1. Usa un calendario dedicato agli eventi pubblici e verifica in Google Calendar che sia visibile a tutti.
2. Abilita **Google Calendar API** in un progetto Google Cloud.
3. Crea una chiave API per applicazioni web, limitata alla sola Google Calendar API.
4. Limita i referrer HTTP al dominio di produzione e a `http://localhost:*/*` per lo sviluppo locale.
5. Copia `.env.example` in `.env.local` e valorizza `VITE_GOOGLE_CALENDAR_API_KEY`.

La chiave viene usata nel browser e richiede restrizioni sull’origine delle richieste e sull’API.
Se manca, Google non risponde o non ci sono prove in programma, il visitatore può comunque
scrivere alla scuola senza una data preselezionata.

## Come indicare una prova gratuita

- I corsi del venerdì con `F1` o `Forma 1` nel titolo continuano a proporre una prova.
- Per una prova speciale, anche in un altro giorno, aggiungi `[prova]` al titolo o alla descrizione.
- Quando non si accettano prove, inserisci `[no prova]`. Questa indicazione ha la precedenza.
- Indica l’ora di inizio e il luogo. Gli eventi già iniziati e quelli di un’intera giornata non sono proposti come prove.

Il sito prepara la stessa richiesta per WhatsApp, Telegram ed eMail. Dal calendario
usa la data e l’ora italiana della prova scelta, dagli altri pulsanti quelle della
prossima prova. Se non c’è una data, il messaggio chiede quando si può partecipare.
Per confermare un posto serve la risposta della scuola. I collegamenti da condividere sono
[`#prova`](https://ordine-delle-onde.vercel.app/#prova),
[`#corsi`](https://ordine-delle-onde.vercel.app/#corsi) e
[`#calendario`](https://ordine-delle-onde.vercel.app/#calendario).

## Contenuti e identità

- Font locale Neo Sans Std.
- Logo e fotografie ufficiali della scuola, di LudoSport e di LamaDiLuce.
- Informazioni pratiche derivate dai materiali della scuola e dal profilo LudoSport+.
- Palette nero, bianco e arancio con divisori fluidi ispirati al mare di Genova.

Il video iniziale è un estratto alleggerito del filmato completo che rimane nella galleria.
Se cambia il dominio, aggiorna anche i riferimenti in `index.html`, `prova.html`, `public/robots.txt` e `public/sitemap.xml`.
