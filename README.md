# Ordine delle Onde

Portale mobile-first della scuola LudoSport di Genova.

## Avvio locale

```powershell
npm.cmd install
npm.cmd run dev
```

Controlli di produzione:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

## Eventi da Google Calendar

La sezione calendario mostra automaticamente i prossimi 5 eventi pubblici del calendario
`ludosport.ge@gmail.com` tramite Google Calendar API.

1. Usa un calendario dedicato agli eventi pubblici e verifica in Google Calendar che sia visibile a tutti.
2. Abilita **Google Calendar API** in un progetto Google Cloud.
3. Crea una chiave API per applicazioni web, limitata alla sola Google Calendar API.
4. Limita i referrer HTTP al dominio di produzione e a `http://localhost:*/*` per lo sviluppo locale.
5. Copia `.env.example` in `.env.local` e valorizza `VITE_GOOGLE_CALENDAR_API_KEY`.

La chiave viene usata nel browser: deve quindi avere restrizioni HTTP referrer e API. Se la configurazione manca
o Google non risponde, il sito mostra un collegamento diretto al calendario invece di lasciare uno spazio vuoto.

## Contenuti e identità

- Font locale Neo Sans Std.
- Logo e fotografie ufficiali della scuola, di LudoSport e di LamaDiLuce.
- Informazioni pratiche derivate dai materiali della scuola e dal profilo LudoSport+.
- Palette nero, bianco e arancio con divisori fluidi ispirati al mare di Genova.

Gli orari e i collegamenti dell'area iscritti sono centralizzati nei componenti React e vanno verificati prima della pubblicazione di ogni nuova stagione.
