import { audiences } from "./audiences";
import { offers } from "./offers";
import { services } from "./services";

/**
 * Auswahlmöglichkeiten im Anfrageformular – werden automatisch aus
 * Leistungen, Angeboten und Zielgruppen erzeugt.
 */

export type Option = { value: string; label: string };

export const inquiryTopicGroups: { group: string; options: Option[] }[] = [
  {
    group: "Leistungen",
    options: services.map((s) => ({ value: s.slug, label: s.title })),
  },
  {
    group: "Aktuelle Angebote",
    options: offers
      .filter((o) => o.status !== "verkauft")
      .map((o) => ({ value: o.slug, label: o.title })),
  },
  {
    group: "Sonstiges",
    options: [
      { value: "maschine-verkaufen", label: "Ich möchte eine Maschine verkaufen" },
      { value: "sonstiges", label: "Sonstiges Anliegen" },
    ],
  },
];

export const inquiryTopicLabels: Record<string, string> = Object.fromEntries(
  inquiryTopicGroups.flatMap((g) => g.options.map((o) => [o.value, o.label])),
);

export const customerTypes: Option[] = audiences.map((a) => ({
  value: a.id,
  label: a.label,
}));
