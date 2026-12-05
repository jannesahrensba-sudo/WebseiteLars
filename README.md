# Lars Ahrens Lohnunternehmen – Website (Mockup)

Website für das landwirtschaftliche Lohnunternehmen **Lars Ahrens**,
Middefeitz 2, 29499 Zernien. Dunkelgrünes Design im shadcn/ui-Stil.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 ·
shadcn/ui-Komponenten (Radix UI) · Zod · Nodemailer

## Starten

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # Produktions-Build
npm run start      # Produktions-Server
```

## Seiten

| Pfad                   | Inhalt                                                                 |
| ---------------------- | ---------------------------------------------------------------------- |
| `/`                    | Startseite: Hero, Zielgruppen, Leistungen, Angebote, Saisonkalender, Ablauf, Über uns, FAQ, Anfrage |
| `/leistungen`          | Alle Leistungen + Saisonkalender                                       |
| `/leistungen/[slug]`   | Detailseite je Leistung (automatisch aus den Inhalten erzeugt)         |
| `/angebote`            | Aktuelle Maschinen & Produkte mit Kategorie-Filter                     |
| `/anfrage`             | Anfrageformular (Vorauswahl per `?thema=<slug>` oder `?kundentyp=<id>`) |
| `/impressum`, `/datenschutz` | Platzhalter – müssen noch vervollständigt und geprüft werden     |

## Inhalte pflegen

Alle Texte und Daten liegen zentral in `src/content/` – für Änderungen muss
keine Komponente angefasst werden. Platzhalter sind mit `TODO` markiert.

| Datei                       | Was steht drin                                              |
| --------------------------- | ----------------------------------------------------------- |
| `src/content/site.ts`       | Firmendaten, Kontakt, Einsatzgebiet, Navigation, Ablauf     |
| `src/content/services.ts`   | Leistungen (Texte, Icon, Saison-Monate, Zielgruppen, Bild)  |
| `src/content/offers.ts`     | Aktuelle Angebote (Maschinen/Produkte, Status, Daten, Bild) |
| `src/content/audiences.ts`  | Zielgruppen / Stakeholder („Für wen wir arbeiten“)          |
| `src/content/faq.ts`        | Häufige Fragen                                              |

- **Neue Leistung / neues Angebot:** Eintrag in der Liste kopieren und anpassen.
  Karten, Detailseite, Saisonkalender, Navigation und Formular-Auswahl
  aktualisieren sich automatisch.
- **Angebot verkauft:** `status: "verkauft"` setzen oder Eintrag löschen.
- **Beispiel-Angebote:** Einträge mit `example: true` werden auf der Seite als
  „Beispiel“ markiert. Nach dem Ersetzen durch echte Daten entfernen.

### Bilder

Solange kein Bild hinterlegt ist, erscheint ein gestalteter Platzhalter mit
„Foto folgt“. Bilder ablegen unter `public/images/leistungen/` bzw.
`public/images/angebote/` und den Pfad beim Eintrag setzen:

```ts
image: "/images/leistungen/maisernte.jpg",
imageAlt: "Häckselgut wird an der Maismiete verdichtet",
```

Weitere Platzhalterbilder: Hero (`src/components/sections/hero.tsx`) und
Über uns (`src/components/sections/about-section.tsx`) – dort `src` an der
`<Media>`-Komponente setzen.

### Logo & Farben

- **Logo:** `src/components/site/logo.tsx` (Anleitung im Kommentar) und
  Favicon `src/app/icon.svg` ersetzen.
- **Farben:** zentral in `src/app/globals.css` (`--primary` = Akzentfarbe,
  `--background` = Grundton).

## Anfrageformular & E-Mail-Versand

Das Formular sendet per Server Action (`src/lib/actions/quote.ts`) eine
E-Mail an `MAIL_TO`. Antwort-Adresse ist automatisch die des Anfragenden.
Validierung serverseitig mit Zod, Spam-Schutz per Honeypot-Feld.

1. `.env.example` nach `.env.local` kopieren
2. SMTP-Daten und Empfänger eintragen
3. Server neu starten

Ohne SMTP-Konfiguration läuft das Formular im **Demo-Modus**: Anfragen werden
geprüft, im Server-Log ausgegeben und dem Nutzer wird ein Demo-Hinweis angezeigt.

## Mockup als einzelne HTML-Datei (zum Verschicken)

`mockup/Lars-Ahrens-Website-Mockup.html` ist eine eigenständige Datei mit
allen Seiten: per Doppelklick im Browser öffnen, keine Installation, kein
Internet nötig. Navigation, Menüs, Reiter, FAQ, Filter und Formular
funktionieren; das Formular verschickt in dieser Datei nichts.

Neu erzeugen nach Änderungen (benötigt Playwright mit Chromium):

```bash
npm run build && PORT=3100 npm run start
npm run mockup:html            # in einem zweiten Terminal
```

## Offene Punkte vor dem Livegang

- [ ] Logo, Fotos und echte Angebote einpflegen
- [ ] E-Mail-Adresse, Domain (`NEXT_PUBLIC_SITE_URL`), Einsatzgebiet bestätigen
- [ ] Texte der Leistungen, „Über uns“ und FAQ mit Lars abstimmen
- [ ] Impressum (USt-IdNr. etc.) und Datenschutzerklärung vervollständigen und rechtlich prüfen
- [ ] SMTP-Versand einrichten und testen
