// 1.12.2026 (USER_001): jakubchodakowski.com/konsultacja = kalendarz bezpłatnej konsultacji (Przemiana).
// Wzór: kreator demo salesbruno (lib/bruno/demo-terminy.ts, components/podglad/bruno-lp/rezerwacja.tsx).
// Ustalenia (Projekty/przemiana/KALENDARZ.md, decyzje USER_001 30.11):
// - konsultacja 15 min przez telefon, blok w kalendarzu 30 min (reszta = sprzedaż),
// - pon-pt 13:00-15:00 i 19:00-20:00, niedziela 8:00-10:00, sobota zamknięta,
// - konsultacje tylko do 20.12.2026 (edycja raz w roku, przed świętami),
// - min. 2 h od zapisu do rozmowy, terminy widoczne aż do 20.12 włącznie (od 1.12 wieczorem, wcześniej 3 dni w przód).
// Bez zależności od bazy i maili: plik działa po stronie serwera i w przeglądarce.

export const KONSULTACJA_MINUT = 15;
export const BLOK_MINUT = 30;
export const STREFA = "Europe/Warsaw";
export const GODZINY_ROBOCZE = ["13:00", "13:30", "14:00", "14:30", "19:00", "19:30"];
export const GODZINY_NIEDZIELA = ["08:00", "08:30", "09:00", "09:30"];
/** Ostatni dzień konsultacji (włącznie), czas polski. */
export const OSTATNI_DZIEN = "2026-12-20";
export const MIN_GODZIN_WCZESNIEJ = 2;

export const PAKIETY = [
  { id: "5000", cena: "5 000 zł", opis: "jedno spotkanie 1:1, 3 godziny" },
  { id: "10000", cena: "10 000 zł", opis: "wdrażasz sam, z moją pomocą przez 8 tygodni" },
  { id: "20000", cena: "20 000 zł", opis: "wdrażamy razem, 8 spotkań w 8 tygodni" },
  { id: "nie-wiem", cena: "Jeszcze nie wiem", opis: "ustalimy na rozmowie" },
] as const;
export type PakietId = (typeof PAKIETY)[number]["id"];

/** Polski numer w dowolnym zapisie → „+48600100200”. Zwraca null, gdy po oczyszczeniu nie ma 9 cyfr. */
export function telefonPL(v: string): string | null {
  let c = v.replace(/\D/g, "");
  if (c.length === 13 && c.startsWith("0048")) c = c.slice(4);
  else if (c.length === 11 && c.startsWith("48")) c = c.slice(2);
  return c.length === 9 ? `+48${c}` : null;
}

/** Numer z formularza („+48 600100200”, „+1 2015550123”) → „+48600100200”. Polska: dokładnie 9 cyfr; inne kraje: 7-15 cyfr z kierunkowym.
 *  Bez plusa na początku traktowany jak numer polski. Zwraca null, gdy numer nie pasuje. */
export function telefonZKrajem(v: string): string | null {
  const c = v.replace(/[^\d+]/g, "");
  if (!c.startsWith("+") || c.startsWith("+48")) return telefonPL(c);
  const cyfry = c.slice(1).replace(/\D/g, "");
  return cyfry.length >= 7 && cyfry.length <= 15 ? `+${cyfry}` : null;
}

/** „+48600100200” → „+48 600 100 200”. */
export const telefonCzytelnie = (t: string) => t.replace(/^(\+48)(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4");

/** Przesunięcie strefy (minuty) w danej chwili. */
function przesuniecie(strefa: string, chwila: Date): number {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: strefa, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const c = Object.fromEntries(f.formatToParts(chwila).map((p) => [p.type, p.value]));
  const jakoUtc = Date.UTC(Number(c.year), Number(c.month) - 1, Number(c.day), Number(c.hour), Number(c.minute), Number(c.second));
  return Math.round((jakoUtc - chwila.getTime()) / 60000);
}

/** Godzina h:m danego dnia w strefie → chwila UTC. */
function wStrefie(rok: number, miesiac: number, dzien: number, h: number, m: number): Date {
  const zgrubnie = new Date(Date.UTC(rok, miesiac, dzien, h, m));
  const off = przesuniecie(STREFA, zgrubnie);
  const wynik = new Date(zgrubnie.getTime() - off * 60000);
  const off2 = przesuniecie(STREFA, wynik);
  return off2 === off ? wynik : new Date(zgrubnie.getTime() - off2 * 60000);
}

/** Dzisiejsza data w Polsce jako [rok, miesiąc 0-11, dzień]. */
function dzisPL(teraz: Date): [number, number, number] {
  const c = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: STREFA, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(teraz).map((p) => [p.type, p.value]));
  return [Number(c.year), Number(c.month) - 1, Number(c.day)];
}

/** Wszystkie terminy (ISO UTC) od teraz do OSTATNI_DZIEN włącznie, także niedziele. Bez filtra zajętości.
 *  1.12.2026 (USER_001): pokazujemy wszystkie daty do 20.12, wcześniej było okno 3 dni w przód. */
export function terminy(teraz = new Date()): string[] {
  const [rok, miesiac, dzien] = dzisPL(teraz);
  const granica = teraz.getTime() + MIN_GODZIN_WCZESNIEJ * 3600_000;
  const wynik: string[] = [];
  for (let i = 0; ; i++) {
    const d = new Date(Date.UTC(rok, miesiac, dzien + i));
    const klucz = d.toISOString().slice(0, 10);
    if (klucz > OSTATNI_DZIEN) break;
    const dzienTyg = d.getUTCDay();
    const godziny = dzienTyg === 0 ? GODZINY_NIEDZIELA : dzienTyg === 6 ? [] : GODZINY_ROBOCZE;
    for (const hm of godziny) {
      const [h, m] = hm.split(":").map(Number);
      const t = wStrefie(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), h, m);
      if (t.getTime() >= granica) wynik.push(t.toISOString());
    }
  }
  return wynik;
}

/** Czy konsultacje jeszcze trwają (do końca OSTATNI_DZIEN, czas polski). */
export function trwaja(teraz = new Date()): boolean {
  const [r, m, d] = dzisPL(teraz);
  return new Date(Date.UTC(r, m, d)).toISOString().slice(0, 10) <= OSTATNI_DZIEN;
}

export const kiedyPL = (iso: string) =>
  new Intl.DateTimeFormat("pl-PL", { timeZone: STREFA, weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

export const TYTUL_KALENDARZA = "Konsultacja Twojego biznesu z Jakubem Chodakowskim (telefon, 15 min)";

/** Link „Dodaj do Kalendarza Google”. */
export function linkGoogle(start: string, opis: string): string {
  const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const s = new Date(start);
  const e = new Date(s.getTime() + KONSULTACJA_MINUT * 60000);
  const q = new URLSearchParams({ action: "TEMPLATE", text: TYTUL_KALENDARZA, dates: `${f(s)}/${f(e)}`, details: opis });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

/** Zaproszenie .ics (załącznik maila). `minut` = długość wpisu. */
export function ics(a: { start: string; minut: number; tytul: string; opis: string; uid: string; uczestnik?: string | null; miejsce?: string | null }): string {
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (t: string) => t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const s = new Date(a.start);
  const e = new Date(s.getTime() + a.minut * 60000);
  const linie = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jakub Chodakowski//Konsultacja//PL",
    `METHOD:${a.uczestnik ? "REQUEST" : "PUBLISH"}`,
    "BEGIN:VEVENT",
    `UID:${a.uid}@jakubchodakowski.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(s)}`,
    `DTEND:${fmt(e)}`,
    `SUMMARY:${esc(a.tytul)}`,
    `DESCRIPTION:${esc(a.opis)}`,
    ...(a.miejsce ? [`LOCATION:${esc(a.miejsce)}`] : []),
    "STATUS:CONFIRMED",
    "ORGANIZER;CN=Jakub Chodakowski:mailto:hello@jakubchodakowski.com",
    ...(a.uczestnik ? [`ATTENDEE;CN=${esc(a.uczestnik)};RSVP=TRUE:mailto:${a.uczestnik}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return linie
    .map((l) => {
      const c: string[] = [];
      for (let i = 0; i < l.length; i += 70) c.push((i === 0 ? "" : " ") + l.slice(i, i + 70));
      return c.join("\r\n");
    })
    .join("\r\n");
}
