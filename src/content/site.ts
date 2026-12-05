/**
 * Stammdaten – Lars Ahrens Lohnunternehmen
 * ---------------------------------------------------------------
 * Zentrale Stelle für Firmendaten, Kontakt und Navigation.
 * Alles mit "TODO" ist ein Platzhalter und muss noch bestätigt
 * bzw. ersetzt werden.
 */

export const site = {
  name: "Lars Ahrens Lohnunternehmen",
  shortName: "Lars Ahrens",
  legalForm: "Lohnunternehmen",
  owner: "Lars Ahrens",
  claim: "Lohnarbeit mit Schlagkraft",
  description:
    "Landwirtschaftliches Lohnunternehmen aus Zernien: Maisfahren & Maisschieben, Grundstücksräumung, Holzernte mit Harvester, Hackschnitzel, Rand- und Heckenpflege, Baumpflanzung sowie Handel mit Land- und Baumaschinen.",
  // Wird für Metadaten, Sitemap und strukturierte Daten genutzt.
  // TODO: echte Domain eintragen (oder NEXT_PUBLIC_SITE_URL setzen).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  copyrightYear: 2026,

  contact: {
    phone: "+49 5863 987878",
    phoneHref: "tel:+495863987878",
    // TODO: echte E-Mail-Adresse eintragen
    email: "info@ihre-domain.de",
    street: "Middefeitz 2",
    zip: "29499",
    city: "Zernien",
    region: "Wendland · Landkreis Lüchow-Dannenberg",
    country: "DE",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Middefeitz+2%2C+29499+Zernien",
  },

  // TODO: Einsatzgebiet mit Lars abstimmen
  serviceArea: "Zernien, Wendland & Umgebung",

  // TODO: Erreichbarkeit / Bürozeiten ergänzen
  availability: "Telefonisch oder jederzeit über das Anfrageformular",
} as const;

export type NavItem = { title: string; href: string };

export const mainNav: NavItem[] = [
  { title: "Leistungen", href: "/leistungen" },
  { title: "Aktuelle Angebote", href: "/angebote" },
  { title: "Saisonkalender", href: "/#saison" },
  { title: "Über uns", href: "/#ueber-uns" },
  { title: "Kontakt", href: "/anfrage" },
];

export const legalNav: NavItem[] = [
  { title: "Impressum", href: "/impressum" },
  { title: "Datenschutz", href: "/datenschutz" },
];

/** Kurze Vertrauensargumente (Hero, Über uns). */
export const trustPoints = [
  "Persönlicher Ansprechpartner – direkt vom Inhaber",
  "Leistungsstarke Technik für Feld, Wald & Baustelle",
  "Unverbindliches Angebot per E-Mail",
];

/** Ablauf einer Anfrage. */
export const processSteps = [
  {
    title: "Anfrage senden",
    text: "Über das Formular Leistung, Einsatzort und Wunschzeitraum angeben – dauert keine zwei Minuten.",
  },
  {
    title: "Rückmeldung & Abstimmung",
    text: "Wir melden uns, klären Details und schauen uns die Fläche bei Bedarf vor Ort an.",
  },
  {
    title: "Angebot per E-Mail",
    text: "Sie erhalten ein transparentes, unverbindliches Angebot schriftlich per E-Mail.",
  },
  {
    title: "Umsetzung",
    text: "Termingerecht, sauber und mit der passenden Maschine – inklusive Abstimmung vor Ort.",
  },
];
