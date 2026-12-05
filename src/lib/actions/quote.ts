"use server";

import { z } from "zod";

import { customerTypes, inquiryTopicLabels } from "@/content/inquiry";
import { site } from "@/content/site";
import { escapeHtml, isMailConfigured, sendMail } from "@/lib/mail";

const optionalText = (max: number) => z.string().trim().max(max).optional();

const quoteSchema = z.object({
  kundentyp: optionalText(60),
  themen: z.array(z.string().max(80)).max(30),
  name: z
    .string()
    .trim()
    .min(2, "Bitte geben Sie Ihren Namen an.")
    .max(120),
  firma: optionalText(160),
  email: z
    .string()
    .trim()
    .pipe(z.email("Bitte geben Sie eine gültige E-Mail-Adresse an.")),
  telefon: optionalText(60),
  ort: z
    .string()
    .trim()
    .min(2, "Bitte geben Sie den Einsatz- bzw. Lieferort an.")
    .max(160),
  zeitraum: optionalText(120),
  umfang: optionalText(200),
  nachricht: z
    .string()
    .trim()
    .min(10, "Bitte beschreiben Sie Ihr Anliegen kurz (mind. 10 Zeichen).")
    .max(5000),
  datenschutz: z.literal("on", {
    error: "Bitte stimmen Sie der Verarbeitung Ihrer Angaben zu.",
  }),
});

export type QuoteField = keyof z.infer<typeof quoteSchema>;

export type QuoteState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<QuoteField, string[]>>;
  /** true, wenn kein SMTP konfiguriert ist (Mockup-/Demo-Betrieb). */
  demo?: boolean;
};

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : undefined;
}

export async function submitQuote(
  _prev: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  // Spam-Schutz: verstecktes Feld, das nur Bots ausfüllen.
  if (text(formData, "website")) {
    return { status: "success" };
  }

  const parsed = quoteSchema.safeParse({
    kundentyp: text(formData, "kundentyp"),
    themen: formData.getAll("themen").filter((v) => typeof v === "string"),
    name: text(formData, "name") ?? "",
    firma: text(formData, "firma"),
    email: text(formData, "email") ?? "",
    telefon: text(formData, "telefon"),
    ort: text(formData, "ort") ?? "",
    zeitraum: text(formData, "zeitraum"),
    umfang: text(formData, "umfang"),
    nachricht: text(formData, "nachricht") ?? "",
    datenschutz: text(formData, "datenschutz"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Bitte prüfen Sie die markierten Felder.",
      errors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const data = parsed.data;
  const topics = data.themen
    .map((t) => inquiryTopicLabels[t])
    .filter(Boolean);
  const customerType = customerTypes.find((c) => c.value === data.kundentyp)?.label;

  const rows: [string, string | undefined][] = [
    ["Name", data.name],
    ["Firma / Betrieb", data.firma],
    ["E-Mail", data.email],
    ["Telefon", data.telefon],
    ["Kundengruppe", customerType],
    ["Interesse an", topics.join(", ") || undefined],
    ["Einsatz- / Lieferort", data.ort],
    ["Wunschzeitraum", data.zeitraum],
    ["Umfang / Menge", data.umfang],
  ];

  const subject = `Angebotsanfrage: ${topics[0] ?? "Allgemein"}${
    topics.length > 1 ? ` (+${topics.length - 1})` : ""
  } – ${data.name}`;

  const textBody = [
    `Neue Angebotsanfrage über die Website`,
    "",
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    "Nachricht:",
    data.nachricht,
  ].join("\n");

  const htmlBody = `
    <div style="font-family:system-ui,sans-serif;font-size:14px;color:#0f2a1d">
      <h2 style="margin:0 0 12px">Neue Angebotsanfrage</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .filter(([, v]) => v)
          .map(
            ([k, v]) =>
              `<tr><td style="color:#557063;padding-right:16px">${escapeHtml(k)}</td><td><strong>${escapeHtml(v!)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:16px 0 6px">Nachricht</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.nachricht)}</p>
    </div>`;

  if (!isMailConfigured()) {
    // Mockup-Betrieb: Anfrage wird nur im Server-Log ausgegeben.
    console.info("[Angebotsanfrage – Demo, kein SMTP konfiguriert]\n" + textBody);
    return {
      status: "success",
      demo: true,
      message:
        "Demo-Modus: Die Anfrage wurde geprüft, aber nicht versendet, weil noch kein E-Mail-Versand eingerichtet ist.",
    };
  }

  try {
    await sendMail({
      to: process.env.MAIL_TO!,
      subject,
      text: textBody,
      html: htmlBody,
      replyTo: data.email,
    });

    if (process.env.MAIL_SEND_CONFIRMATION === "true") {
      await sendMail({
        to: data.email,
        subject: `Ihre Anfrage bei ${site.name}`,
        text: `Guten Tag ${data.name},\n\nvielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich mit einem Angebot per E-Mail.\n\nIhre Angaben:\n\n${textBody}\n\nMit freundlichen Grüßen\n${site.name}\n${site.contact.phone}`,
        html: `<div style="font-family:system-ui,sans-serif;font-size:14px;color:#0f2a1d"><p>Guten Tag ${escapeHtml(data.name)},</p><p>vielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich mit einem Angebot per E-Mail.</p>${htmlBody}<p>Mit freundlichen Grüßen<br/>${escapeHtml(site.name)}<br/>${escapeHtml(site.contact.phone)}</p></div>`,
      });
    }
  } catch (error) {
    console.error("Versand der Angebotsanfrage fehlgeschlagen", error);
    return {
      status: "error",
      message: `Die Anfrage konnte gerade nicht versendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an: ${site.contact.phone}.`,
    };
  }

  return {
    status: "success",
    message: "Vielen Dank! Ihre Anfrage ist bei uns eingegangen.",
  };
}
