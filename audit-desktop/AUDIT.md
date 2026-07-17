# Audit desktop — Ordine delle Onde

Data: 17 luglio 2026

Ambito: home page a 1440×900 e controllo compatto a 1024×768, navigazione ad ancore e pannello “Area iscritti”.

## Verdetto

La base desktop è già valida: la hero usa bene il formato orizzontale, le sezioni diventano griglie leggibili e il pannello iscritti funziona bene come drawer laterale. Il limite principale non è grafico, ma di architettura e conversione: la navigazione “Corsi” porta all’attrezzatura, mentre il percorso più importante — provare una lezione — non compare nel menu desktop.

## Evidenze

### 1. Ingresso e hero — buono

![Home desktop](01-home-desktop.png)

- Gerarchia forte e immediata; immagine e testo hanno pesi equilibrati.
- La CTA “Prenota una prova” è chiara, ma scompare dal contesto appena si scorre.
- Nel desktop compatto il titolo e i pulsanti diventano più densi; restano usabili, ma serve una regolazione dedicata tra 980 e 1150 px.

### 2. Calendario — buono con margini di miglioramento

![Calendario desktop](02-calendario-desktop.png)

- Giorno, orario e luogo si leggono in pochi secondi.
- La nota “orario di settembre in aggiornamento” riduce la sensazione di affidabilità se resta visibile vicino alla conversione.
- Il passaggio alla sezione scura successiva ha molto spazio verticale vuoto su desktop.

### 3. Navigazione “Corsi” — critico

![Destinazione del link Corsi](03-corsi-destinazione-desktop.png)

- Il link “Corsi” porta a “Attrezzatura / Una spada luminosa”. L’etichetta crea un’aspettativa diversa dal contenuto.
- La sezione “Prima lezione / Per provare serve poco” non ha una voce nel menu desktop, pur essendo il percorso principale per un nuovo visitatore.

### 4. Area iscritti — buona

![Area iscritti desktop](04-area-iscritti-desktop.png)

- Il drawer laterale è appropriato al desktop e mantiene il contesto della pagina.
- Gerarchia e chiusura sono chiare; lo stato di focus è visibile.
- Nota finale e testi secondari sono piccoli e poco contrastati rispetto al resto dell’interfaccia.

### 5. Desktop compatto — discreto

![Home a 1024 px](05-small-desktop.png)

- Non emergono sovrapposizioni o overflow visibili.
- La hero diventa però molto densa: titolo su tre righe, CTA su due righe e navigazione con poco respiro.

## Priorità consigliate

1. Correggere l’architettura del menu: sostituire “Corsi” con “Prova” → `#prova`; se si vuole mantenere l’attrezzatura, chiamarla esplicitamente “Attrezzatura”.
2. Portare “Prenota una prova” nell’header desktop come azione primaria persistente; “Area iscritti” può diventare un’azione secondaria.
3. Aggiungere uno stato attivo alla voce della sezione corrente, visibile anche da tastiera e indicato con `aria-current="location"`.
4. Introdurre un affinamento 980–1150 px: titolo leggermente più piccolo, gap del menu ridotti e CTA senza ritorni a capo.
5. Ridurre del 15–20% gli spazi verticali nelle sezioni desktop scure e aumentare i testi di servizio più piccoli ad almeno 14 px, verificandone il contrasto.

## Limiti della verifica

Le schermate permettono di valutare gerarchia, densità e responsive reflow. Non dimostrano conformità completa alle WCAG: navigazione completa da tastiera, lettura con screen reader, contrasto numerico, zoom al 200% e comportamento dei link esterni richiedono test separati.
