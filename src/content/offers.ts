/**
 * Aktuelle Angebote (Maschinen & Produkte)
 * ---------------------------------------------------------------
 * Hier pflegt Lars, was er gerade verkauft bzw. anbietet.
 * Preise werden bewusst NICHT angezeigt – jede Karte führt über
 * „Anfragen“ zum Formular, das Angebot geht dann per E-Mail raus.
 *
 * Neues Angebot = neuen Eintrag in die Liste kopieren.
 * Verkauft? → status: "verkauft" (bleibt sichtbar) oder Eintrag löschen.
 * Bilder nach /public/images/angebote/ legen und Pfad bei `image` eintragen.
 *
 * TODO: Die Einträge unten sind BEISPIELE (example: true) und werden
 * auf der Website als „Beispiel“ markiert.
 */

export type OfferCategory = "baumaschinen" | "landmaschinen" | "holz-energie";
export type OfferStatus = "verfuegbar" | "neu" | "reserviert" | "verkauft";

export type Offer = {
  slug: string;
  title: string;
  category: OfferCategory;
  status: OfferStatus;
  summary: string;
  specs: { label: string; value: string }[];
  priceNote: string;
  image?: string;
  imageAlt?: string;
  /** Markiert Platzhalter-Einträge sichtbar als „Beispiel“. */
  example?: boolean;
};

export const offerCategories: Record<OfferCategory, string> = {
  baumaschinen: "Baumaschinen",
  landmaschinen: "Landmaschinen",
  "holz-energie": "Holz & Energie",
};

export const offerStatus: Record<OfferStatus, string> = {
  verfuegbar: "Verfügbar",
  neu: "Neu eingetroffen",
  reserviert: "Reserviert",
  verkauft: "Verkauft",
};

export const offers: Offer[] = [
  {
    slug: "minibagger-1-8-t",
    title: "Minibagger, ca. 1,8 t",
    category: "baumaschinen",
    status: "neu",
    summary:
      "Kompakter Minibagger für Garten-, Landschafts- und Erdarbeiten. Gepflegter Zustand, sofort einsatzbereit.",
    specs: [
      { label: "Baujahr", value: "2019" },
      { label: "Betriebsstunden", value: "ca. 2.400 h" },
      { label: "Einsatzgewicht", value: "ca. 1,8 t" },
    ],
    priceNote: "Preis auf Anfrage",
    example: true,
  },
  {
    slug: "kompaktradlader",
    title: "Kompaktradlader",
    category: "baumaschinen",
    status: "verfuegbar",
    summary:
      "Wendiger Radlader für Hof, Lager und Baustelle – mit Schaufel und Palettengabel.",
    specs: [
      { label: "Baujahr", value: "2017" },
      { label: "Betriebsstunden", value: "ca. 4.100 h" },
      { label: "Ausstattung", value: "Schaufel, Gabel" },
    ],
    priceNote: "Preis auf Anfrage",
    example: true,
  },
  {
    slug: "tandem-kipper",
    title: "Tandem-Dreiseitenkipper",
    category: "landmaschinen",
    status: "verfuegbar",
    summary:
      "Robuster Tandem-Kipper für Landwirtschaft und Transport, gebraucht in gutem Zustand.",
    specs: [
      { label: "Baujahr", value: "2015" },
      { label: "Nutzlast", value: "ca. 14 t" },
      { label: "Bremse", value: "Druckluft" },
    ],
    priceNote: "Preis auf Anfrage",
    example: true,
  },
  {
    slug: "holzhackschnitzel-lose",
    title: "Holzhackschnitzel, lose",
    category: "holz-energie",
    status: "verfuegbar",
    summary:
      "Regionale Hackschnitzel aus eigener Aufbereitung – für Hackschnitzelheizungen. Abholung oder Lieferung.",
    specs: [
      { label: "Abgabe", value: "ab 10 SRM" },
      { label: "Lieferung", value: "nach Absprache" },
      { label: "Herkunft", value: "Region Wendland" },
    ],
    priceNote: "Preis auf Anfrage",
    example: true,
  },
  {
    slug: "scheibenegge-3-m",
    title: "Kurzscheibenegge, 3 m",
    category: "landmaschinen",
    status: "reserviert",
    summary:
      "Kurzscheibenegge mit 3 m Arbeitsbreite und Nachläufer-Walze, für Stoppel- und Saatbettbearbeitung.",
    specs: [
      { label: "Baujahr", value: "2018" },
      { label: "Arbeitsbreite", value: "3,0 m" },
      { label: "Nachläufer", value: "Walze" },
    ],
    priceNote: "Preis auf Anfrage",
    example: true,
  },
];

export function getOffer(slug: string) {
  return offers.find((o) => o.slug === slug);
}
