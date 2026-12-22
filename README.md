# Verktøykassen

Samling av frittstående HTML-verktøy for fagopplæring ved Stord Academy, publisert med GitHub Pages.
Live: `https://mtokje.github.io/verktoy/`

## Repo-struktur

```
verktoy/
├── index.html                  ← menysiden (kodesperre + TOOLS-listen)
├── sw.js                       ← service worker: offline-lagring (se under)
├── README.md
│
├── spool-kalkulator.html       ← fagverktøyene: én fil per verktøy, flatt i roten
├── kapsling-kalkulator.html
├── wps-leser.html
├── truck-veiviser.html
├── overflate.html
├── my-maler.html
│
├── app/                        ← felles filer for alle verktøy
│   ├── installer.js            ← «Installer som app»-stripen
│   ├── vk-fonts.css            ← skrifttyper (peker til app/fonts/)
│   ├── fonts/                  ← IBM Plex + Saira Condensed, lagret lokalt (woff2)
│   ├── vendor/                 ← three.js r128 og SheetJS 0.18.5, lagret lokalt
│   └── <verktøy>.webmanifest + ikoner (180/192/512 px)
│
├── utplassering/               ← utplasseringssystemet (eget system, testversjon)
├── byraet/  carina/  oppstartsuke-demo/  dashboard-demo.html   ← demoer, ikke i TOOLS-listen
```

Verktøyene er fortsatt **én HTML-fil hver**. Mappen `app/` gir skrifttyper, 3D/Excel-bibliotek og
app-installasjon. Kopieres en verktøyfil alene (uten `app/`), virker den fortsatt: skriften faller
tilbake til systemskrift, og three.js/SheetJS hentes fra CDN hvis det er nett.

## Legge til et nytt verktøy

1. Last opp html-filen til roten av repoet (små bokstaver, bindestrek, ingen æøå i filnavnet).
2. `index.html` → finn `TOOLS`-listen øverst i `<script>` og legg til én linje:
   ```js
   { file: "min-nye-fil.html", fag: "Sveis", name: "Navn på verktøyet", desc: "Én setning om hva det gjør.", cat: "Fagopplæring" },
   ```
   `fag` er merket på kortet (valgfritt, søkbart). `cat` er seksjonen på menysiden.
3. `sw.js` → legg filnavnet i `PRECACHE` og øk versjonen i `CACHE` (`verktoykassen-v2` → `-v3`).
   Da lagres verktøyet for bruk uten nett allerede ved første besøk på menysiden.
4. For «Installer som app»: lag `app/<navn>.webmanifest` + ikoner (kopier et eksisterende sett) og lim
   inn de fem linjene med `manifest` / `theme-color` / `icon` / `serviceWorker` / `installer.js` fra et
   annet verktøy i `<head>`.
5. Bruk `app/vk-fonts.css` for skrift – ikke Google Fonts (personvern, og virker ikke offline).

## Endre et eksisterende verktøy

- Etter endring: øk `CACHE`-versjonen i `sw.js`. Nettbrett med nett får uansett ny versjon ved neste
  besøk («nett først»), men versjonsbytte rydder gamle kopier.
- Faglige regler som fagansvarlig skal kunne endre, ligger som konstanter øverst i koden med
  kommentar (f.eks. `REGEL_20` i `overflate.html` og `my-maler.html`, `NYE_KLASSENAVN` i `truck-veiviser.html`).
- To faglige rettelser ligger klare, men er slått av til fagansvarlig har bekreftet dem: `REGEL_20 = false`
  (ISO 19840, «20»-kravet) og `NYE_KLASSENAVN = false` (truckklasser). Slå på ved å sette verdien til `true`.

## Offline og installasjon

- `sw.js` lagrer alle fagverktøyene og felles filer første gang noen åpner en side i Verktøykassen.
  Deretter virker alt uten nett – også 3D-visning og Excel-eksport.
- Sider hentes «nett først» med 4 sekunders tidsavbrudd; lagret kopi brukes når nettet er borte/tregt.
- `carina/` (40 MB spill) lagres ikke for offline-bruk.

## Kode på samlesiden

Forsiden (`index.html`) spør etter en kode før verktøylisten vises. Direktelenker til verktøyene
virker uten kode. Godkjenning huskes i nettleseren.

Bytte kode: lag SHA-256 av den nye koden (`printf 'NYKODE' | sha256sum`) og lim inn verdien i `HASH`
i `<script>`-delen av `index.html`.

**Dette er en dørterskel, ikke sikkerhet.** En firesifret kode kan gjettes på et øyeblikk fra hashen,
verktøylisten står i kildekoden, og filene ligger åpent i repoet. Legg aldri noe bak koden som ikke
tåler å være offentlig.

## Verdt å vite

- **Offentlig**: alt i repoet er synlig for hele verden. Ikke last opp noe internt fra Aker, ingen
  persondata, og aldri API-nøkler i koden.
- **Kvalitetssikring**: faglig innhold skal godkjennes av fagansvarlig før publisering. Verktøy under
  QA er merket «utkast» i grensesnittet.
- **QR-kode**: lag gjerne en QR-kode av adressen til bruk på slides/oppslag.
- **Eget domene**: kan pekes til GitHub Pages via Settings → Pages → Custom domain. Alle lenker i
  verktøyene er relative, så de virker uendret under f.eks. stordacademy.no/verktoy/.
- **Lisenser for tredjepartsfiler**: se `app/vendor/LISENSER.txt`.
