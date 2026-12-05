import type { LucideIcon } from "lucide-react";
import { Building2, House, Landmark, Tractor, Trees } from "lucide-react";

/**
 * Zielgruppen / Stakeholder
 * ---------------------------------------------------------------
 * Steuert den Bereich „Für wen wir arbeiten“ auf der Startseite und
 * die Auswahl „Ich bin …“ im Anfrageformular.
 */

export type AudienceId =
  | "landwirtschaft"
  | "privat"
  | "kommune"
  | "forst"
  | "gewerbe";

export type Audience = {
  id: AudienceId;
  label: string;
  icon: LucideIcon;
  headline: string;
  text: string;
  points: string[];
};

export const audiences: Audience[] = [
  {
    id: "landwirtschaft",
    label: "Landwirtschaft",
    icon: Tractor,
    headline: "Schlagkraft, wenn es in der Ernte darauf ankommt.",
    text: "Für landwirtschaftliche Betriebe und Biogasanlagen sind wir der verlässliche Partner in der Maisernte und bei der Pflege von Feldrändern – planbar, eingespielt und mit leistungsstarker Technik.",
    points: [
      "Abfahren & Schieben in der Maisernte",
      "Feldränder und Hecken freischneiden",
      "Hackschnitzel aus eigenem Holz",
    ],
  },
  {
    id: "privat",
    label: "Bauherren & Privat",
    icon: House,
    headline: "Vom verwilderten Grundstück zum Baufeld.",
    text: "Sie planen ein Haus? Wir räumen Ihr Grundstück frei – Bewuchs, Bäume, Wurzelstöcke – und kümmern uns um Abtransport und Verwertung. Auf Wunsch pflanzen wir später neu.",
    points: [
      "Grundstücksräumung für den Hausbau",
      "Baumfällung und Rodung",
      "Neupflanzung von Bäumen und Hecken",
    ],
  },
  {
    id: "kommune",
    label: "Kommunen & Verbände",
    icon: Landmark,
    headline: "Pflege für Wege, Ränder und öffentliche Flächen.",
    text: "Für Gemeinden, Verbände und Realgemeinden übernehmen wir die Pflege von Wege- und Straßenrändern, Gehölzrückschnitt, Ausgleichspflanzungen und die Verwertung des Schnittguts.",
    points: [
      "Rand- und Heckenpflege",
      "Ausgleichs- und Ersatzpflanzungen",
      "Schnittgut-Verwertung zu Hackschnitzeln",
    ],
  },
  {
    id: "forst",
    label: "Forst & Waldbesitz",
    icon: Trees,
    headline: "Holzernte und Aufforstung aus einer Hand.",
    text: "Private Waldbesitzer und Forstbetriebe unterstützen wir mit Harvester-Einsätzen, der Aufarbeitung von Schadholz und der anschließenden Wiederaufforstung.",
    points: [
      "Holzernte mit Harvester",
      "Schadholz-Aufarbeitung",
      "Aufforstung und Pflanzung",
    ],
  },
  {
    id: "gewerbe",
    label: "Bau & Gewerbe",
    icon: Building2,
    headline: "Maschinen und Baufeldfreimachung für Profis.",
    text: "Bauunternehmen und Gewerbekunden finden bei uns geprüfte Land- und Baumaschinen sowie einen zuverlässigen Partner für Räum- und Vorarbeiten.",
    points: [
      "An- und Verkauf von Baumaschinen",
      "Baufeldfreimachung",
      "Kurzfristige Unterstützung nach Absprache",
    ],
  },
];
