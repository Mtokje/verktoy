# Endringslogg – Verktøykassen

Nyeste øverst. Versjonsdato står også i `<meta name="vk-versjon">` i hver fil og i bunnteksten.

## 2026-12-22 – Audit og oppgradering (Claude)

Grunnlag: repo `Mtokje/verktoy`, commit `fcf22fa` (9. des. 2026). Fullstendig rapport: `AUDIT-RAPPORT.md`.

### Felles (alle verktøy)
- **Rettet:** `installer.js` lå i roten, men alle sider lastet `app/installer.js` → 404, «Installer som app» virket aldri. Flyttet til `app/`.
- **Nytt:** three.js r128 og SheetJS 0.18.5 ligger lokalt i `app/vendor/` (CDN bare som reserve). 3D og Excel-eksport virker nå uten nett.
- **Nytt:** skrifttyper lokalt i `app/fonts/` via `app/vk-fonts.css`. Ingen kall til Google Fonts lenger.
- **Nytt:** `sw.js` v2 – forhåndslagrer alle fagverktøy ved første besøk, 4 s tidsavbrudd på tregt nett, rydder gamle lagre, hopper over `carina/`.
- **Nytt:** «‹ Verktøykassen»-lenke øverst til venstre i alle verktøy (WPS-leseren hadde egen variant, nå lik).
- **Nytt:** synlig tastaturfokus, større treffflate på info-knapper, litt større småtekst, `prefers-reduced-motion`, `lang="nb"`, meta-beskrivelse, versjonsmerke.
- **Fjernet:** `truck-veiviser-TIL-GITHUB.html` (gammel kopi), `app/Open Notebook.onetoc2` (OneNote-fil), `installer.js` i roten.

### index.html
- Fag-merke på hvert kort (søkbart), `/` fokuserer søk, «virker uten nett»-status i bunnteksten.

### spool-kalkulator.html
- **Rettet:** øvingsmodus røpet fasiten (kuttlengder i ISO-tegning, deleliste og kontrollmål).
- **Rettet:** 3D kunne ikke roteres/zoomes med berøring; høye spooler ble kuttet i bildet; 3D tegnet kontinuerlig også når fanen var skjult.
- **Rettet:** L1/L2 = 0 ga NaN i SVG; vinkelfelt utenfor 10–90° ble stille overstyrt; «Flens–TE» var redigerbart uten TE.
- **Nytt:** resultatlinje nederst på mobil, lesbare etiketter i ISO-tegningen (halo + flyttet), fokus inn/ut av ordlisten.

### kapsling-kalkulator.html
- **Rettet:** «3D krever internett»-meldingen ble lagt inn på nytt for hvert klikk; modusvelgeren ble klemt på mobil.
- **Nytt:** resultatlinje nederst på mobil (emne, areal, pris).

### wps-leser.html
- **Anonymisert:** firma, logo, kunde, prosjekt, sted, person, dato og alle dokumentnumre (WPS, WPQR, produksjonshåndbok, indeksnr.) er byttet med oppdiktede. Eksempelet heter nå «WPS 21-07» fra «Skarvholmen Verft AS». Teknisk innhold er uendret.
- **Nytt:** rutene i arket og område-brikkene kan nås og åpnes med tastatur.

### truck-veiviser.html
- **Klart, men slått av (faglig – må bekreftes):** nye klassenavn for T1–T8/C1 etter Arbeidstilsynets opplæringsplaner (T3, T5 og T8 ser ut til å være feil i dag). Bryter: `NYE_KLASSENAVN = false`. Den publiserte siden viser navnene som har stått til nå.
- **Rettet:** siden sprengte bredden på mobil når en deltaker var valgt; dato ble gårsdagens mellom midnatt og kl. 01–02 (UTC).
- **Nytt:** varsel om ulagrede endringer (banner + ved lukking), innlest fil vaskes før bruk, vern mot formel-injeksjon i CSV.
- **Nytt:** samme formspråk som resten av Verktøykassen (skrift, farger, uten emoji), tastaturtilgang.

### overflate.html
- **Klart, men slått av (faglig – må bekreftes):** «20»-kravet i 80/20-regelen (ISO 19840) i platen, øvingsoppgaver, eksamenscase, ordliste, simulert plate «Mange litt under NDFT» og teorispørsmål om «20». Bryter: `REGEL_20 = false`. Den publiserte siden bruker de tre kravene som har stått til nå.
- **Nytt:** aria-ledetekster på 110 felt som manglet det.

### my-maler.html
- **Rettet:** skjult «tilstand» stemte ikke alltid med fasitteksten (ca. hver tredje «ujevn» flate); måling ved uhell når man rullet på mobil; uleselige tall på mobil; steg 1 lå nederst på mobil; folieavlesning tatt før nullstilling ble brukt.
- **Klart, men slått av (faglig – må bekreftes):** samme 80/20-tillegg som i Overflate og ny tilstand «flekk». Bryter: `REGEL_20 = false`.
- **Nytt:** folie velges etter NDFT, tastaturbetjening, lenke til Overflate-verktøyet, samme formspråk som menysiden.
