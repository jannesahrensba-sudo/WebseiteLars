import type { LucideIcon } from "lucide-react";
import {
  Axe,
  Construction,
  Forklift,
  Recycle,
  Scissors,
  Sprout,
  Wheat,
} from "lucide-react";

import type { AudienceId } from "./audiences";
import type { OfferCategory } from "./offers";

/**
 * Leistungen
 * ---------------------------------------------------------------
 * Jede Leistung bekommt automatisch:
 *  - eine Karte auf der Startseite und unter /leistungen
 *  - eine eigene Detailseite unter /leistungen/<slug>
 *  - einen Eintrag im Saisonkalender und im Anfrageformular
 *
 * Bilder: Datei nach /public/images/leistungen/ legen und den Pfad
 * bei `image` eintragen (z. B. "/images/leistungen/mais.jpg").
 * Solange kein Bild gesetzt ist, wird ein Platzhalter angezeigt.
 *
 * TODO: Texte sind Entwürfe – bitte mit Lars abstimmen.
 */

export type Service = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  description: string;
  icon: LucideIcon;
  scope: string[];
  benefits: string[];
  audiences: AudienceId[];
  /** Monate 1–12, in denen die Leistung typischerweise angeboten wird. */
  season: { months: number[]; note?: string };
  /** Zeigt passende „Aktuelle Angebote“ auf der Detailseite. */
  offerCategories?: OfferCategory[];
  image?: string;
  imageAlt?: string;
};

export const services: Service[] = [
  {
    slug: "maisfahren-maisschieben",
    title: "Maisfahren & Maisschieben",
    kicker: "Ernte & Silage",
    summary:
      "Abfahren des Häckselguts und fachgerechtes Schieben und Verdichten auf der Maismiete – für eine stabile, hochwertige Silage.",
    description:
      "In der Maisernte zählt jede Stunde. Wir sorgen für einen reibungslosen Fluss vom Häcksler bis zur Miete: Mit leistungsstarken Gespannen fahren wir das Häckselgut zügig ab und schieben und verdichten es anschließend sauber auf der Maismiete bzw. im Fahrsilo. Gute Verdichtung ist die Basis für eine stabile Silage mit geringen Verlusten.",
    icon: Wheat,
    scope: [
      "Abfahren des Häckselguts mit Transportgespannen",
      "Schieben und Verdichten auf der Maismiete / im Fahrsilo",
      "Abstimmung der Kette mit Häcksler und Betriebsleitung",
      "Einsatz für landwirtschaftliche Betriebe und Biogasanlagen",
    ],
    benefits: [
      "Eingespielte Erntekette ohne Standzeiten",
      "Gleichmäßige Verdichtung für bessere Silagequalität",
      "Flexible Einsatzplanung in der Saison",
    ],
    audiences: ["landwirtschaft"],
    season: { months: [8, 9, 10], note: "Hauptsaison zur Maisernte" },
  },
  {
    slug: "grundstuecksraeumung",
    title: "Grundstücksräumung",
    kicker: "Bau & Privat",
    summary:
      "Alle Arbeiten rund um die Grundstückssäuberung – wir räumen Ihr Grundstück frei und machen es bereit für den Hausbau.",
    description:
      "Bevor gebaut werden kann, muss das Grundstück frei sein. Wir übernehmen das komplett: vom Entfernen von Bewuchs, Sträuchern und Bäumen über das Roden von Wurzelstöcken bis zum Abtransport und der Verwertung des Materials. So erhalten Sie ein sauberes Baufeld – aus einer Hand und mit einem Ansprechpartner.",
    icon: Construction,
    scope: [
      "Entfernen von Bewuchs, Sträuchern und Bäumen",
      "Rodung und Entfernen von Wurzelstöcken",
      "Abtransport und Verwertung des Materials",
      "Freiräumen und Vorbereiten des Baufelds für den Hausbau",
    ],
    benefits: [
      "Alles aus einer Hand – vom Rückschnitt bis zur Abfuhr",
      "Schwere Technik für schnelles Arbeiten",
      "Holz wird bei Bedarf direkt zu Hackschnitzeln verarbeitet",
    ],
    audiences: ["privat", "gewerbe", "kommune"],
    season: {
      months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      note: "Ganzjährig – Gehölzfällungen vorzugsweise Oktober bis Februar",
    },
  },
  {
    slug: "baumaschinen-handel",
    title: "Land- & Baumaschinen-Handel",
    kicker: "Handel",
    summary:
      "An- und Verkauf von Land- und Baumaschinen – mit ehrlicher Beratung aus der Praxis.",
    description:
      "Wir arbeiten selbst jeden Tag mit schwerer Technik und wissen, worauf es ankommt. Deshalb bieten wir ausgewählte Land- und Baumaschinen zum Kauf an und kaufen Maschinen auch an. Die aktuell verfügbaren Maschinen finden Sie unter „Aktuelle Angebote“ – Preise und Details erhalten Sie auf Anfrage per E-Mail.",
    icon: Forklift,
    scope: [
      "Verkauf gebrauchter Land- und Baumaschinen",
      "Ankauf und Inzahlungnahme Ihrer Maschine",
      "Beratung zur passenden Maschine für Ihren Einsatz",
      "Besichtigung nach Terminabsprache",
    ],
    benefits: [
      "Beratung von Praktikern",
      "Maschinen aus dem eigenen Umfeld – mit bekannter Historie",
      "Schnelle, unkomplizierte Abwicklung",
    ],
    audiences: ["gewerbe", "landwirtschaft", "privat"],
    season: { months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], note: "Ganzjährig" },
    offerCategories: ["baumaschinen", "landmaschinen"],
  },
  {
    slug: "holzhackschnitzel",
    title: "Holzhackschnitzel-Aufbereitung",
    kicker: "Holz & Energie",
    summary:
      "Wir hacken und bereiten Holz zu Hackschnitzeln auf – als Brennstoff für Heizanlagen oder zur Verwertung von Schnittgut.",
    description:
      "Aus Stamm-, Ast- und Restholz werden bei uns hochwertige Holzhackschnitzel. Ob für Ihre Hackschnitzelheizung oder zur sinnvollen Verwertung von Material aus Pflege- und Räumungsarbeiten: Wir übernehmen das Hacken vor Ort und die Aufbereitung – auf Wunsch inklusive Lieferung.",
    icon: Recycle,
    scope: [
      "Hacken von Stamm-, Ast- und Restholz",
      "Aufbereitung von Hackschnitzeln für Heizanlagen",
      "Hacken vor Ort, z. B. nach Räum- oder Pflegearbeiten",
      "Lieferung lose nach Absprache",
    ],
    benefits: [
      "Regionaler Brennstoff mit kurzen Wegen",
      "Sinnvolle Verwertung von Grün- und Restholz",
      "Mengen und Qualität nach Bedarf",
    ],
    audiences: ["landwirtschaft", "kommune", "forst", "privat"],
    season: { months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], note: "Ganzjährig" },
    offerCategories: ["holz-energie"],
  },
  {
    slug: "rand-und-heckenpflege",
    title: "Rand- & Heckenpflege",
    kicker: "Pflege",
    summary:
      "Ränder beschneiden, Busch und Gehölz zurückschneiden – für freie Wege, Feldränder und Straßenränder.",
    description:
      "Zuwachsende Feld-, Wege- und Straßenränder kosten Fläche und behindern Maschinen und Verkehr. Wir schneiden Ränder, Hecken und Buschwerk fachgerecht zurück, stellen das Lichtraumprofil wieder her und kümmern uns auf Wunsch um das Schnittgut – das sich direkt zu Hackschnitzeln verarbeiten lässt.",
    icon: Scissors,
    scope: [
      "Seitenschnitt an Feld-, Wege- und Straßenrändern",
      "Rückschnitt von Hecken und Buschwerk",
      "Freischneiden des Lichtraumprofils",
      "Aufnehmen und Häckseln des Schnittguts",
    ],
    benefits: [
      "Freie Durchfahrt für Landtechnik und Verkehr",
      "Saubere Schnittbilder für gesunden Wiederaustrieb",
      "Schnittgut-Verwertung direkt mit erledigt",
    ],
    audiences: ["kommune", "landwirtschaft", "forst"],
    season: {
      months: [1, 2, 10, 11, 12],
      note: "Stärkere Rückschnitte nur 1. Oktober bis Ende Februar (§ 39 BNatSchG)",
    },
  },
  {
    slug: "holzernte-harvester",
    title: "Holzarbeiten mit Harvester",
    kicker: "Forst",
    summary:
      "Effiziente, bestandsschonende Holzernte mit dem Harvester – von der Durchforstung bis zur Schadholz-Aufarbeitung.",
    description:
      "Mit dem Harvester fällen, entasten und schneiden wir Holz in einem Arbeitsgang auf die gewünschten Sortimente ein. Das ist schnell, sicher und schont den Bestand. Wir unterstützen private Waldbesitzer ebenso wie Forstbetriebe – bei der regulären Durchforstung genauso wie bei Kalamitäten.",
    icon: Axe,
    scope: [
      "Fällen, Entasten und Einschneiden mit dem Harvester",
      "Durchforstung und Pflegeeingriffe",
      "Aufarbeitung von Schadholz (Sturm, Käfer)",
      "Bereitstellen der Sortimente am Weg nach Absprache",
    ],
    benefits: [
      "Hohe Leistung bei geringem Personaleinsatz",
      "Bestandsschonendes Arbeiten auf Rückegassen",
      "Sortimente exakt nach Vorgabe",
    ],
    audiences: ["forst", "kommune"],
    season: {
      months: [1, 2, 3, 10, 11, 12],
      note: "Schwerpunkt im Winterhalbjahr – Schadholz ganzjährig",
    },
  },
  {
    slug: "baumpflanzung",
    title: "Baumpflanzung",
    kicker: "Pflanzung",
    summary:
      "Pflanzung von Bäumen, Hecken und Alleen sowie Aufforstung – für Ausgleichsflächen, Grundstücke und Wald.",
    description:
      "Wir bringen neues Grün in die Fläche: von Einzelbäumen und Alleen über Heckenpflanzungen bis zur Aufforstung ganzer Flächen. Auch Ausgleichs- und Ersatzpflanzungen setzen wir um – inklusive Pflanzvorbereitung und auf Wunsch Pflege in den ersten Jahren.",
    icon: Sprout,
    scope: [
      "Pflanzung von Einzelbäumen, Alleen und Hecken",
      "Aufforstung von Flächen",
      "Ausgleichs- und Ersatzpflanzungen",
      "Pflanzvorbereitung und Pflege nach Absprache",
    ],
    benefits: [
      "Fachgerechte Pflanzung für gutes Anwachsen",
      "Ein Partner von der Räumung bis zur Neupflanzung",
      "Für Kommunen, Landwirte und Privat",
    ],
    audiences: ["kommune", "forst", "privat", "landwirtschaft"],
    season: { months: [3, 4, 10, 11, 12], note: "Pflanzzeit Herbst und Frühjahr (frostfrei)" },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
