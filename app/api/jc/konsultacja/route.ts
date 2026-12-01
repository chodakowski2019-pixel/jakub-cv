import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase";
import { SKRZYNKA_JAKUBA } from "@/lib/bruno/mail";
import { BLOK_MINUT, KONSULTACJA_MINUT, TYTUL_KALENDARZA, ics, kiedyPL, linkGoogle, telefonCzytelnie, telefonZKrajem, terminy, trwaja } from "@/lib/jc/konsultacja";

export const dynamic = "force-dynamic";

// 1.12.2026 (USER_001): kalendarz bezpłatnej konsultacji na jakubchodakowski.com/konsultacja (Przemiana).
// Wzór: app/api/bruno/demo/route.ts (salesbruno /spotkanie).
// GET   = wolne terminy.
// POST  = rezerwacja: wiersz w jc_konsultacje (lib/jc/sql/2026-12-01-konsultacje.sql)
//         + mail z potwierdzeniem do klienta i mail ze szczegółami do Jakuba (oba z zaproszeniem .ics).
// PATCH = pole po rezerwacji: „Opisz swoje doświadczenie z AI” (id rezerwacji działa jak klucz) + mail do Jakuba.
// Wersja 4 formularza (1.12, wygląd 1:1 jak salesbruno /brunodemo): termin, potem imię, nazwa firmy, e-mail, telefon z kierunkowym (domyślnie Polska).
// Pole do zaznaczenia (USER_001 1.12): samo „Akceptuję politykę prywatności.”, wymagane. Zdanie o telefonie w sprawie
// współpracy USER_001 usunął, więc w tabeli zgoda_telefon = false (osobnej zgody na telefon z ofertą formularz nie zbiera).
// Lokalnie (poza produkcją) maile się NIE wysyłają, tylko log w konsoli.

const TABELA = "jc_konsultacje";
const ODWOLANE = "odwolane";

async function zajete(): Promise<Set<string>> {
  const { data } = await supabaseAdmin.from(TABELA).select("start").eq("status", "umowione").gte("start", new Date().toISOString());
  return new Set((data ?? []).map((r) => new Date(r.start as string).toISOString()));
}

const esc = (v: unknown) => String(v ?? "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]!);
const wysylamyMaile = () => process.env.NODE_ENV === "production" && !!process.env.RESEND_API_KEY;

export async function GET() {
  if (!trwaja()) return NextResponse.json({ sloty: [], koniec: true });
  try {
    const z = await zajete();
    return NextResponse.json({ sloty: terminy().filter((s) => !z.has(s)) });
  } catch (e) {
    console.error("[jc konsultacja] terminy", e);
    return NextResponse.json({ blad: "terminy" }, { status: 503 });
  }
}

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (String(b.www ?? "")) return NextResponse.json({ ok: true });

  const imie = String(b.imie ?? "").trim().slice(0, 80);
  const firma = String(b.firma ?? "").trim().slice(0, 200);
  const email = String(b.email ?? "").trim().toLowerCase().slice(0, 120);
  const telefon = telefonZKrajem(String(b.telefon ?? ""));
  const zrodlo = String(b.zrodlo ?? "").replace(/[^a-z0-9_:-]/gi, "").slice(0, 60) || null;
  const start = new Date(String(b.start ?? ""));

  if (!trwaja()) return NextResponse.json({ blad: "Konsultacje w tym roku są zamknięte." }, { status: 400 });
  if (imie.length < 2) return NextResponse.json({ blad: "Podaj imię." }, { status: 400 });
  if (firma.length < 2) return NextResponse.json({ blad: "Podaj nazwę firmy." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ blad: "Podaj poprawny e-mail." }, { status: 400 });
  if (!telefon) return NextResponse.json({ blad: "Podaj poprawny numer telefonu." }, { status: 400 });
  if (b.zgoda !== true) return NextResponse.json({ blad: "Zaznacz akceptację polityki prywatności." }, { status: 400 });

  // Jedna osoba = jedna konsultacja.
  const [poMailu, poTelefonie] = await Promise.all([
    supabaseAdmin.from(TABELA).select("id").eq("email", email).neq("status", ODWOLANE).limit(1),
    supabaseAdmin.from(TABELA).select("id").eq("telefon", telefon).neq("status", ODWOLANE).limit(1),
  ]);
  if (poMailu.error || poTelefonie.error) {
    console.error("[jc konsultacja] kontrola powtórki", poMailu.error ?? poTelefonie.error);
    return NextResponse.json({ blad: "Nie udało się zapisać. Spróbuj ponownie." }, { status: 500 });
  }
  if ((poMailu.data?.length ?? 0) > 0 || (poTelefonie.data?.length ?? 0) > 0)
    return NextResponse.json(
      { kod: "juz", blad: "Na ten e-mail albo numer telefonu jest już umówiona konsultacja.\n\nZmiana terminu: odpisz na maila z potwierdzeniem." },
      { status: 409 },
    );

  if (Number.isNaN(start.getTime()) || !terminy().includes(start.toISOString()))
    return NextResponse.json({ kod: "termin", blad: "Ten termin jest niedostępny. Wybierz inny." }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from(TABELA)
    .insert({ start: start.toISOString(), status: "umowione", imie, telefon, email, firma, czas: "", pakiet: "", zgoda_telefon: false, zrodlo })
    .select("*")
    .single();
  if (error || !data) {
    if (error?.code === "23505") return NextResponse.json({ kod: "termin", blad: "Ten termin właśnie się zajął. Wybierz inny." }, { status: 409 });
    console.error("[jc konsultacja] zapis", error);
    return NextResponse.json({ blad: "Nie udało się zapisać. Spróbuj ponownie." }, { status: 500 });
  }

  const kiedy = kiedyPL(data.start);
  const numer = telefonCzytelnie(data.telefon);
  const opisKal = `Dzwonię na numer ${numer}. 15 minut: czy i na czym Twoja firma może zaoszczędzić z agentami AI. Przed rozmową opisz swoje doświadczenie z AI. Zmiana terminu: odpisz na maila. Jakub Chodakowski`;

  // Błąd wysyłki nie cofa rezerwacji.
  try {
    if (!wysylamyMaile()) {
      console.log("[jc konsultacja] lokalnie: maile pominięte", data.id, kiedy);
    } else {
      const r = new Resend(process.env.RESEND_API_KEY);
      const zalKlient = [{ filename: "konsultacja.ics", content: Buffer.from(ics({ start: data.start, minut: KONSULTACJA_MINUT, tytul: TYTUL_KALENDARZA, opis: opisKal, uid: data.id, uczestnik: data.email, miejsce: "Telefon" })).toString("base64") }];
      const google = linkGoogle(data.start, opisKal);
      const tekst = [
        `Cześć ${data.imie},`,
        "",
        `konsultacja potwierdzona: ${kiedy}.`,
        `Dzwonię na numer ${numer}. Odbierz, nawet jeśli nie znasz numeru. Rozmowa trwa 15 minut.`,
        "Termin przestał pasować? Odpisz na tego maila przed rozmową.",
        "",
        "Po zakończeniu konsultacji będzie możliwość omówienia współpracy ze mną. Ceny wahają się od 5 000 zł do 20 000 zł.",
        "Z racji dużego zainteresowania decyzję o współpracy ze mną można podjąć tylko podczas tej rozmowy.",
        "",
        "Przed rozmową opisz swoje doświadczenie z AI. Możesz odpisać na tego maila.",
        "",
        `Dodaj do Kalendarza Google: ${google}`,
        "",
        "Jakub Chodakowski",
      ].join("\n");
      const html = `<!doctype html><html lang="pl"><body style="margin:0;background:#f6f6f5;font-family:Helvetica,Arial,sans-serif;color:#0b0b0b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f6f5"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:22px;padding:32px">
<tr><td style="font-size:12px;letter-spacing:0.18em;color:#6b6b6b;text-transform:uppercase">Jakub Chodakowski</td></tr>
<tr><td style="padding-top:18px;font-size:26px;line-height:1.2;font-weight:500">Konsultacja potwierdzona</td></tr>
<tr><td style="padding-top:14px;font-size:16px;line-height:1.6">Cześć ${esc(data.imie)},<br>dzwonię <b>${esc(kiedy)}</b> na numer <b>${esc(numer)}</b>. Odbierz, nawet jeśli nie znasz numeru. Rozmowa trwa 15 minut.</td></tr>
<tr><td style="padding-top:14px;font-size:16px;line-height:1.6">Termin przestał pasować? Odpisz na tego maila przed rozmową.</td></tr>
<tr><td style="padding-top:14px;font-size:16px;line-height:1.6">Po zakończeniu konsultacji będzie możliwość omówienia współpracy ze mną. Ceny wahają się od 5 000 zł do 20 000 zł.</td></tr>
<tr><td style="padding-top:14px;font-size:16px;line-height:1.6">Z racji dużego zainteresowania decyzję o współpracy ze mną można podjąć tylko podczas tej rozmowy.</td></tr>
<tr><td style="padding-top:18px;font-size:16px;line-height:1.6">Przed rozmową opisz swoje doświadczenie z AI. Możesz odpisać na tego maila.</td></tr>
<tr><td style="padding-top:24px"><a href="${esc(google)}" style="display:inline-block;background:#0b0b0b;color:#ffffff;text-decoration:none;border-radius:999px;padding:12px 22px;font-size:15px">Dodaj do Kalendarza Google</a></td></tr>
<tr><td style="padding-top:18px;font-size:14px;line-height:1.6;color:#6b6b6b">Outlook albo Kalendarz Apple: otwórz zaproszenie w załączniku.</td></tr>
<tr><td style="padding-top:24px;font-size:16px">Jakub Chodakowski</td></tr>
</table></td></tr></table></body></html>`;
      await r.emails.send({
        from: "Jakub Chodakowski <hello@jakubchodakowski.com>",
        to: data.email,
        replyTo: "hello@jakubchodakowski.com",
        subject: `Konsultacja potwierdzona: ${kiedy}`,
        html,
        text: tekst,
        attachments: zalKlient,
      });
      const zalJakub = [{ filename: "konsultacja.ics", content: Buffer.from(ics({ start: data.start, minut: BLOK_MINUT, tytul: `KONSULTACJA: ${data.imie}, ${data.firma}`, opis: `Tel. ${numer}. Firma: ${data.firma}. Doświadczenie z AI: przyjdzie osobnym mailem, gdy wypełni.`, uid: `${data.id}-jakub` })).toString("base64") }];
      await r.emails.send({
        from: "Konsultacja <hello@jakubchodakowski.com>",
        to: SKRZYNKA_JAKUBA,
        replyTo: data.email,
        subject: `KONSULTACJA: ${data.imie}, ${data.firma.slice(0, 60)}, ${kiedy}`,
        html: `<h2>Konsultacja umówiona: dzwonisz ${esc(kiedy)}</h2><p><b>Imię:</b> ${esc(data.imie)}<br/><b>Nazwa firmy:</b> ${esc(data.firma)}<br/><b>Telefon:</b> ${esc(numer)}<br/><b>E-mail:</b> ${esc(data.email)}<br/><b>Źródło:</b> ${esc(data.zrodlo ?? "brak")}</p><p>Doświadczenie z AI: przyjdzie osobnym mailem, gdy klient wypełni pole po zapisie.</p><p>Przed rozmową: skrypt (Projekty/przemiana/SKRYPT-ROZMOWY.md), włącz nagrywanie, otwórz linki Stripe. Rano w dniu rozmowy SMS: „Dziś o [godzina] dzwonię z tego numeru”.</p>`,
        attachments: zalJakub,
      });
    }
  } catch (e) {
    console.error("[jc konsultacja] mail", e);
  }
  return NextResponse.json({ ok: true, id: data.id, start: data.start });
}

export async function PATCH(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const id = String(b.id ?? "");
  const doswiadczenie = String(b.doswiadczenie ?? "").trim().slice(0, 1500);

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return NextResponse.json({ blad: "Nie znalazłem tej rezerwacji." }, { status: 400 });
  if (doswiadczenie.length < 2) return NextResponse.json({ blad: "Opisz swoje doświadczenie z AI." }, { status: 400 });

  // Tabela bez zmian: pakiet = doświadczenie z AI.
  const { data, error } = await supabaseAdmin.from(TABELA).update({ pakiet: doswiadczenie }).eq("id", id).eq("status", "umowione").select("*").maybeSingle();
  if (error) {
    console.error("[jc konsultacja] przygotowanie", error);
    return NextResponse.json({ blad: "Nie udało się zapisać. Spróbuj ponownie." }, { status: 500 });
  }
  if (!data) return NextResponse.json({ blad: "Nie znalazłem tej rezerwacji." }, { status: 404 });

  try {
    if (!wysylamyMaile()) {
      console.log("[jc konsultacja] lokalnie: mail o przygotowaniu pominięty", data.id);
    } else {
      const kiedy = kiedyPL(data.start);
      await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: "Konsultacja <hello@jakubchodakowski.com>",
        to: SKRZYNKA_JAKUBA,
        replyTo: data.email,
        subject: `DOŚWIADCZENIE Z AI: ${data.imie}, ${String(data.firma).slice(0, 60)}, ${kiedy}`,
        html: `<h2>Doświadczenie z AI: ${esc(data.imie)}</h2><p><b>Rozmowa:</b> ${esc(kiedy)}<br/><b>Nazwa firmy:</b> ${esc(data.firma)}<br/><b>Telefon:</b> ${esc(telefonCzytelnie(data.telefon))}</p><p style="white-space:pre-wrap"><b>Doświadczenie z AI:</b><br/>${esc(doswiadczenie)}</p>`,
      });
    }
  } catch (e) {
    console.error("[jc konsultacja] mail o przygotowaniu", e);
  }
  return NextResponse.json({ ok: true });
}
