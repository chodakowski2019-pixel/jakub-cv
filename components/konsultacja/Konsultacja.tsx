"use client";

import { useEffect, useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import s from "@/components/podglad/bruno-lp/bruno-lp.module.css";
import TelefonFlaga, { KRAJE } from "@/components/podglad/bruno-lp/telefon-flaga";
import { OSTATNI_DZIEN, PAKIETY, STREFA, kiedyPL } from "@/lib/jc/konsultacja";
import "./konsultacja.css";

// 1.12.2026 (USER_001), wersja 4: formularz bezpłatnej konsultacji (Przemiana) 1:1 jak kalendarz salesbruno
// (/brunodemo = components/podglad/bruno-lp/rezerwacja.tsx): TE SAME klasy arkusza bruno-lp.module.css,
// te same ekrany i kolejność: 1 dzień → 2 godzina → 3 kontakt → okno z potwierdzeniem.
// USER_001: „bierzemy ten 1:1, tylko po polsku i Jakub Chodakowski na górze zamiast Bruno”,
// „jak ktoś uzupełni formularz, to wszystkie informacje podamy w tym oknie”, „phone default jako Polska”.
// Nasze treści z 1.12: nagłówek z licznikiem wolnych terminów (tylko na pierwszym ekranie), imię i nazwa firmy
// (w kroku Kontakt), blok „Bardzo ważne”, jedno pole „Opisz swoje doświadczenie z AI”.
// Jedna osoba = jedna konsultacja: pilnuje tego serwer (e-mail i telefon), przeglądarka pamięta potwierdzenie.
// Poprzednie wersje wyglądu: components/konsultacja/_wersje/. Godziny zawsze w czasie polskim.

const KROKI = ["Dzień", "Godzina", "Kontakt"] as const;
const DNI_TYG = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];
const PAMIEC = "jc_konsultacja";
const BLAD_OGOLNY = "Coś poszło nie tak. Napisz na hello@jakubchodakowski.com";
const NBSP = String.fromCharCode(160);

const twarde = (t: string) => t.replace(/ /g, NBSP);
const kluczSlotu = (iso: string) => new Date(iso).toLocaleDateString("sv-SE", { timeZone: STREFA });
const klucz = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dataZKlucza = (k: string) => new Date(`${k}T12:00:00`);
const godz = (iso: string) => new Date(iso).toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit", timeZone: STREFA });
const dzienTxt = (k: string) => dataZKlucza(k).toLocaleDateString("pl-PL", { weekday: "long", day: "numeric", month: "long" });
const DO_KIEDY = twarde(dataZKlucza(OSTATNI_DZIEN).toLocaleDateString("pl-PL", { day: "numeric", month: "long" }));
const ROK = OSTATNI_DZIEN.slice(0, 4);
const CENY = PAKIETY.filter((p) => p.id !== "nie-wiem").map((p) => twarde(p.cena));

/** Odmiana: „Pozostał 1 termin”, „Pozostały 3 terminy”, „Pozostało 91 terminów”. */
const formy = (n: number) => {
  const j = n % 10;
  const d = n % 100;
  if (n === 1) return { czasownik: "Pozostał", rzeczownik: "termin" };
  if (j >= 2 && j <= 4 && !(d >= 12 && d <= 14)) return { czasownik: "Pozostały", rzeczownik: "terminy" };
  return { czasownik: "Pozostało", rzeczownik: "terminów" };
};

type Pola = { imie: string; firma: string; email: string; telefon: string; kraj: string; zgoda: boolean; www: string };
type Klucz = "kn-imie" | "kn-firma" | "kn-email" | "kn-tel" | "kn-zgoda";
type Gotowe = { id: string; start: string; telefon: string; email: string; doswiadczenie?: string };
type StanZapisu = "edycja" | "zapisuje" | "zapisane" | "blad";

const Strzalka = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

/** Licznik wolnych terminów (USER_001: „to musi być jakiś licznik”). Liczba na żywo z kalendarza; cyfra, która się zmienia, wjeżdża od dołu.
 *  Same płytki: podpis („Pozostało terminów”) stoi obok w wierszu tabelki na pierwszym ekranie. */
function Licznik({ n }: { n: number | null }) {
  const cyfry = n === null ? ["", ""] : String(n).padStart(2, "0").split("");
  return (
    <span className="kn-licznik-cyfry" role="status" aria-label={n === null ? "Wczytuję liczbę wolnych terminów" : String(n)}>
      {cyfry.map((c, i) => (
        <span key={`${cyfry.length - i}-${c}`} className="kn-cyfra" aria-hidden>
          <b>{c}</b>
        </span>
      ))}
    </span>
  );
}

export default function Konsultacja({ zrodlo }: { zrodlo: string }) {
  // 0 = pierwszy ekran z licznikiem i przyciskiem „Chcę wybrać termin” (USER_001 1.12), 1-3 = kroki jak we wzorze.
  const [krok, setKrok] = useState<0 | 1 | 2 | 3>(0);
  const [sloty, setSloty] = useState<string[] | null>(null);
  const [koniec, setKoniec] = useState(false);
  const [dzien, setDzien] = useState<string | null>(null);
  const [start, setStart] = useState<string | null>(null);
  const [gotowe, setGotowe] = useState<Gotowe | null>(null);
  // USER_001 1.12: telefon domyślnie Polska.
  const [f, setF] = useState<Pola>({ imie: "", firma: "", email: "", telefon: "", kraj: "PL", zgoda: false, www: "" });
  const [probowal, setProbowal] = useState(false);
  const [wysylam, setWysylam] = useState(false);
  const [blad, setBlad] = useState<string | null>(null);
  const [doswiadczenie, setDoswiadczenie] = useState("");
  const [zapis, setZapis] = useState<StanZapisu>("edycja");

  const wczytaj = async () => {
    try {
      const r = await fetch("/api/jc/konsultacja", { cache: "no-store" });
      const d = await r.json();
      const lista: string[] = Array.isArray(d.sloty) ? d.sloty : [];
      setKoniec(!!d.koniec);
      setSloty(lista);
      // Wybrana godzina zajęła się w międzyczasie: zdejmujemy wybór, formularz każe wybrać inną.
      setStart((v) => (v && !lista.includes(v) ? null : v));
    } catch {
      setSloty((v) => v ?? []);
    }
  };

  // Licznik i kalendarz na żywo: co 30 s, tylko gdy karta jest widoczna i formularz jeszcze nie wysłany.
  useEffect(() => {
    if (gotowe) return;
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible") void wczytaj();
    }, 30000);
    return () => window.clearInterval(t);
  }, [gotowe]);

  useEffect(() => {
    // Ta sama przeglądarka wraca po zapisie: pokazujemy potwierdzenie, nie pusty formularz.
    // Tylko na localhost: adres z ?test=1 zawsze pokazuje formularz (do oglądania po własnej próbnej rezerwacji).
    const podglad = window.location.hostname === "localhost" && new URLSearchParams(window.location.search).has("test");
    try {
      const z = podglad ? null : (JSON.parse(window.localStorage.getItem(PAMIEC) ?? "null") as Gotowe | null);
      if (z?.id && z.start && new Date(z.start).getTime() > Date.now() - 30 * 60000) {
        setGotowe(z);
        if (z.doswiadczenie) {
          setDoswiadczenie(z.doswiadczenie);
          setZapis("zapisane");
        }
      }
    } catch {
      /* brak dostępu do pamięci przeglądarki: zwykły formularz */
    }
    void wczytaj();
    // Zdjęcie z okna potwierdzenia ładujemy z góry, żeby po „Umawiam” pokazało się od razu (jak na salesbruno).
    const img = new Image();
    img.src = "/jakub-224.jpg";
  }, []);

  const poDniach = useMemo(() => {
    const m = new Map<string, string[]>();
    for (const t of sloty ?? []) m.set(kluczSlotu(t), [...(m.get(kluczSlotu(t)) ?? []), t]);
    return m;
  }, [sloty]);

  const krajTel = KRAJE.find((k) => k.kod === f.kraj) ?? KRAJE[0];
  const telPelny = `${krajTel.prefiks} ${f.telefon}`.trim();
  const braki: Record<Klucz, boolean> = {
    "kn-imie": f.imie.trim().length < 2,
    "kn-firma": f.firma.trim().length < 2,
    "kn-email": !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()),
    "kn-tel": f.kraj === "PL" ? f.telefon.length !== 9 : f.telefon.length < 6,
    "kn-zgoda": !f.zgoda,
  };
  const brak = (k: Klucz) => probowal && braki[k];
  const etykieta = (k: Klucz) => `${s.fLabel} ${brak(k) ? s.fLabelBrak : ""}`;
  const pole = (k: "imie" | "firma" | "email" | "www") => (e: React.ChangeEvent<HTMLInputElement>) => setF((v) => ({ ...v, [k]: e.target.value }));

  const zarezerwuj = async (e: React.FormEvent) => {
    e.preventDefault();
    setBlad(null);
    const pierwszy = (Object.keys(braki) as Klucz[]).find((k) => braki[k]);
    if (pierwszy) {
      setProbowal(true);
      const el = document.getElementById(pierwszy);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (el instanceof HTMLInputElement) el.focus({ preventScroll: true });
      return;
    }
    if (!start || wysylam) return;
    setWysylam(true);
    const email = f.email.trim().toLowerCase();
    try {
      const r = await fetch("/api/jc/konsultacja", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imie: f.imie, firma: f.firma, email, telefon: telPelny, zgoda: f.zgoda, www: f.www, start, zrodlo }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) {
        const g: Gotowe = { id: String(d.id ?? ""), start: String(d.start ?? start), telefon: telPelny, email };
        setGotowe(g);
        try {
          window.localStorage.setItem(PAMIEC, JSON.stringify(g));
        } catch {
          /* bez pamięci przeglądarki potwierdzenie i tak jest na ekranie i w mailu */
        }
        track("jc_konsultacja", { zrodlo });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setBlad(d.blad ?? BLAD_OGOLNY);
        if (d.kod === "termin") {
          // Termin właśnie się zajął: odśwież terminy i wróć do godzin.
          setStart(null);
          setKrok(2);
          void wczytaj();
        }
      }
    } catch {
      setBlad(BLAD_OGOLNY);
    } finally {
      setWysylam(false);
    }
  };

  const zapiszDoswiadczenie = async () => {
    if (!gotowe || doswiadczenie.trim().length < 2 || zapis === "zapisuje") return;
    setZapis("zapisuje");
    try {
      const r = await fetch("/api/jc/konsultacja", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: gotowe.id, doswiadczenie }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) {
        setZapis("zapisane");
        try {
          window.localStorage.setItem(PAMIEC, JSON.stringify({ ...gotowe, doswiadczenie: doswiadczenie.trim() }));
        } catch {
          /* nic */
        }
      } else setZapis("blad");
    } catch {
      setZapis("blad");
    }
  };

  const pasek = (
    <nav className={`${s.nav} ${s.navFormularz}`}>
      <div className={s.navL}>
        <a className={`${s.logo} kn-logo`} href="/">
          Jakub Chodakowski
        </a>
      </div>
    </nav>
  );

  // Okno po zapisie: wszystkie informacje w jednym oknie (USER_001 1.12).
  if (gotowe) {
    return (
      <div className={`${s.root} bruno-lp-jasne`}>
        {pasek}
        <section className={s.formView}>
          <div className={s.formCard} style={{ marginTop: 40 }}>
            <div className={s.okZdjecie}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/jakub-224.jpg" alt="Jakub Chodakowski" width={112} height={112} />
            </div>
            <div className={s.formHead} style={{ marginBottom: 14 }}>
              <h1 className="kn-ok-h1">Konsultacja potwierdzona</h1>
            </div>
            <p className={`${s.okText} kn-ok-kiedy`}>
              <b>{kiedyPL(gotowe.start)}</b>
            </p>

            {/* Treść i układ podane przez USER_001 1.12: nagłówek czerwony i na środku, ponumerowane punkty (punkt „To Twoja jedyna bezpłatna konsultacja.” usunięty). */}
            <div className="kn-wazne">
              <h2>Bardzo ważne</h2>
              {/* USER_001 1.12: punkty 1 i 2 w czarnych kółkach, najważniejsze słowa pogrubione i podkreślone. */}
              <ol>
                <li>
                  <span className="kn-wazne-nr" aria-hidden>
                    1
                  </span>
                  <div>
                    <p>
                      Po zakończeniu konsultacji będzie możliwość omówienia <b className="kn-bez-podkreslenia">współpracy ze mną</b>.
                    </p>
                    <p className="kn-wazne-ceny">
                      <u>
                        Ceny wahają się od {CENY[0]} do {CENY[2]}.
                      </u>
                    </p>
                  </div>
                </li>
                <li>
                  <span className="kn-wazne-nr" aria-hidden>
                    2
                  </span>
                  <p>
                    Z racji dużego zainteresowania <u>decyzję o współpracy ze mną</u> można <b className="kn-bez-podkreslenia">podjąć tylko podczas tej rozmowy</b>.
                  </p>
                </li>
              </ol>
            </div>

            {/* USER_001 1.12: po wysłaniu pole i przycisk znikają, zostaje ptaszek i napis „Wysłane”. */}
            {zapis === "zapisane" ? (
              <p className="kn-wyslane" role="status">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                Wysłane
              </p>
            ) : (
              <div className="kn-ai">
                <label className={s.fLabel} htmlFor="kn-doswiadczenie">
                  1. Opisz swoje doświadczenie z AI
                </label>
                <textarea
                  id="kn-doswiadczenie"
                  className={`${s.input} kn-textarea`}
                  rows={4}
                  maxLength={1500}
                  placeholder="np. używam ChatGPT do maili, nic więcej"
                  value={doswiadczenie}
                  onChange={(e) => {
                    setDoswiadczenie(e.target.value);
                    if (zapis !== "zapisuje") setZapis("edycja");
                  }}
                />
                <div className={s.kalAkcje}>
                  <button type="button" className={`${s.btnDark} ${s.btnBig} ${s.kalBook}`} disabled={doswiadczenie.trim().length < 2 || zapis === "zapisuje"} onClick={zapiszDoswiadczenie}>
                    {zapis === "zapisuje" ? "Wysyłam..." : "Wyślij"}
                  </button>
                </div>
                {zapis === "blad" && (
                  <p className={`${s.err} kn-stan`} role="alert">
                    Nie udało się wysłać. Spróbuj jeszcze raz.
                  </p>
                )}
              </div>
            )}
          </div>
          {/* Pod oknem, w miejscu przycisku LinkedIn ze wzoru (USER_001 1.12): „Poznaj mnie przed spotkaniem” → strona /poznaj (app/poznaj); wcześniej
              (/aboutme: oś czasu pracy, nauki i AI, certyfikaty, wystąpienia). Nowa karta, żeby potwierdzenie zostało otwarte. */}
          <a className={`${s.linkedin} kn-poznaj`} href="/poznaj" target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jakub-224.jpg" alt="" width={34} height={34} className="kn-poznaj-foto" />
            Poznaj mnie przed spotkaniem
          </a>
        </section>
      </div>
    );
  }

  // Pierwszy ekran (USER_001 1.12): nagłówek NAD oknem („1 raz w roku” podkreślone), w oknie tabelka z faktami
  // i przycisk „Chcę wybrać termin”. Kalendarz jest dopiero po kliknięciu.
  if (krok === 0) {
    const ile = sloty === null ? null : sloty.length;
    const odmiana = formy(ile ?? 5);
    return (
      <div className={`${s.root} bruno-lp-jasne`}>
        {pasek}
        <section className={s.formView}>
          <h1 className="kn-start-tytul">
            Konsultacje prowadzę <span className="kn-podkreslone">1{NBSP}raz w{NBSP}roku</span>
            <br />
            od{NBSP}1 do{NBSP}{DO_KIEDY}{NBSP}{ROK}{NBSP}r.
          </h1>
          <div className={s.formCard}>
            {koniec ? (
              <p className={s.okText}>Konsultacje w tym roku są zamknięte. Następna edycja przed świętami.</p>
            ) : (
              <>
                {/* Tabelka zamiast zdania „Pozostało 88 terminów po 15 minut”. Liczba terminów na żywo, co 30 s. */}
                <dl className="kn-fakty">
                  <div>
                    <dt>
                      {odmiana.czasownik} {odmiana.rzeczownik}
                    </dt>
                    <dd>
                      <Licznik n={ile} />
                    </dd>
                  </div>
                  <div>
                    <dt>Czas rozmowy</dt>
                    <dd>15 minut</dd>
                  </div>
                  <div>
                    <dt>Forma</dt>
                    <dd>rozmowa telefoniczna</dd>
                  </div>
                  <div>
                    <dt>Cena</dt>
                    <dd>bezpłatnie</dd>
                  </div>
                </dl>
                <div className={s.kalAkcje}>
                  <button type="button" className={`${s.btnDark} ${s.btnBig} ${s.kalBook}`} onClick={() => setKrok(1)}>
                    Chcę wybrać termin
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    );
  }

  // Siatka miesiąca od poniedziałku (miesiąc pierwszego wolnego terminu).
  const dzis = new Date();
  const bazowy = sloty && sloty.length ? dataZKlucza(kluczSlotu(sloty[0])) : dzis;
  const pierwszy = new Date(bazowy.getFullYear(), bazowy.getMonth(), 1);
  const poczatek = new Date(pierwszy);
  poczatek.setDate(1 - ((pierwszy.getDay() + 6) % 7));
  const polaKal = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(poczatek);
    d.setDate(poczatek.getDate() + i);
    return d;
  });
  const ostatniaKolumna = polaKal.findLastIndex((d) => d.getMonth() === pierwszy.getMonth());
  const widocznePola = polaKal.slice(0, Math.ceil((ostatniaKolumna + 1) / 7) * 7);
  const nazwaMiesiaca = pierwszy.toLocaleDateString("pl-PL", { month: "long", year: "numeric" });
  const godzinyDnia = dzien ? (poDniach.get(dzien) ?? []) : [];

  return (
    <div className={`${s.root} bruno-lp-jasne`}>
      {pasek}
      <section className={s.formView}>
        <div className={s.formHead} />

        {/* Pasek kroków: zrobione klikalne (cofanie), bieżący wyróżniony. */}
        <ol className={s.kroki3} aria-label="Kroki">
          {KROKI.map((tytul, i) => {
            const n = (i + 1) as 1 | 2 | 3;
            const zrobiony = n < krok;
            const biezacy = n === krok;
            return (
              <li key={tytul} className={`${s.krok3} ${i === 0 || (i === 1 && krok >= 2) ? s.krok3Rozciagniety : ""}`}>
                <button type="button" disabled={!zrobiony} onClick={() => setKrok(n)} className={s.krok3Btn} aria-label={`Krok ${n} z 3: ${tytul}`} aria-current={biezacy ? "step" : undefined}>
                  <span className={`${s.krok3Nr} ${biezacy ? s.krok3Teraz : zrobiony ? s.krok3Zrob : ""}`}>{zrobiony ? "✓" : n}</span>
                  {biezacy && (
                    <span className={s.krok3Txt}>
                      <span className={s.krok3TytulTeraz}>{tytul}</span>
                    </span>
                  )}
                </button>
                {i < 2 && <span className={s.krok3Linia} aria-hidden />}
              </li>
            );
          })}
        </ol>

        <div className={s.formCard}>
          {krok === 1 && (
            <div className={s.form}>
              {koniec ? (
                <p className={s.okText}>Konsultacje w tym roku są zamknięte. Następna edycja przed świętami.</p>
              ) : sloty === null ? (
                <p className={s.okText}>Wczytuję wolne terminy...</p>
              ) : poDniach.size === 0 ? (
                <p className={s.warn}>Wszystkie terminy są zajęte. Napisz na hello@jakubchodakowski.com, dam znać, gdy któryś się zwolni.</p>
              ) : (
                <div className={s.kal}>
                  <div className={s.kalNaglowek}>
                    <p className={s.kalMiesiac}>{nazwaMiesiaca}</p>
                  </div>
                  <div className={s.kalSiatka}>
                    {DNI_TYG.map((d) => (
                      <span key={d} className={s.kalTyg}>
                        {d}
                      </span>
                    ))}
                    {widocznePola.map((d) => {
                      const k = klucz(d);
                      const wolny = poDniach.has(k);
                      const wMiesiacu = d.getMonth() === pierwszy.getMonth();
                      const toDzis = k === klucz(dzis);
                      return (
                        <button
                          key={k}
                          type="button"
                          disabled={!wolny}
                          onClick={() => {
                            setDzien(k);
                            setStart(null);
                            setBlad(null);
                            setKrok(2);
                          }}
                          className={`${s.kalDzien} ${wolny ? s.kalWolny : ""} ${dzien === k ? s.kalWybrany : ""} ${toDzis ? s.kalDzis : ""} ${wMiesiacu ? "" : s.kalPoza}`}
                          aria-label={dzienTxt(k)}
                        >
                          <span>{d.getDate()}</span>
                          {wolny && <i className={s.kalKropka} aria-hidden />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {krok === 2 && (
            <div className={s.form}>
              <div className={`${s.kalNaglowek} ${s.kalNaglowekKolumna}`}>
                <p className={`${s.kalMiesiac} kn-dzien-tytul`}>{dzien ? dzienTxt(dzien) : "Wybierz dzień"}</p>
              </div>
              {godzinyDnia.length === 0 ? (
                <p className={s.warn}>Ten dzień już się zapełnił. Wybierz inny.</p>
              ) : (
                <div className={s.kalGodziny}>
                  {godzinyDnia.map((t) => (
                    <button key={t} type="button" disabled={wysylam} onClick={() => setStart(t)} aria-pressed={start === t} className={`${s.kalGodzina} ${start === t ? s.kalGodzinaOn : ""}`}>
                      {godz(t)}
                    </button>
                  ))}
                </div>
              )}
              {blad && (
                <p className={`${s.err} kn-err`} role="alert">
                  {blad}
                </p>
              )}
              <div className={s.kalAkcje}>
                <button
                  type="button"
                  className={s.kalWstecz}
                  onClick={() => {
                    setStart(null);
                    setKrok(1);
                  }}
                  aria-label="Wróć do wyboru dnia"
                >
                  <Strzalka />
                </button>
                <button
                  type="button"
                  className={`${s.btnDark} ${s.btnBig} ${s.kalBook}`}
                  disabled={!start}
                  onClick={() => {
                    setBlad(null);
                    if (start) setKrok(3);
                  }}
                >
                  Dalej
                </button>
              </div>
            </div>
          )}

          {krok === 3 && (
            <form onSubmit={zarezerwuj} noValidate className={s.form}>
              <div>
                <label className={etykieta("kn-imie")} htmlFor="kn-imie">
                  Imię *
                </label>
                <input id="kn-imie" required autoComplete="given-name" className={s.input} value={f.imie} onChange={pole("imie")} />
              </div>
              <div>
                <label className={etykieta("kn-firma")} htmlFor="kn-firma">
                  Nazwa firmy *
                </label>
                <input id="kn-firma" required autoComplete="organization" className={s.input} value={f.firma} onChange={pole("firma")} />
              </div>
              <div>
                <label className={etykieta("kn-email")} htmlFor="kn-email">
                  E-mail *
                </label>
                <input id="kn-email" required type="email" autoComplete="email" className={s.input} placeholder="adam@twojafirma.pl" value={f.email} onChange={pole("email")} />
              </div>
              <div>
                <label className={etykieta("kn-tel")} htmlFor="kn-tel">
                  Telefon *
                </label>
                <TelefonFlaga id="kn-tel" kraj={f.kraj} numer={f.telefon} onKraj={(k) => setF((v) => ({ ...v, kraj: k }))} onNumer={(n) => setF((v) => ({ ...v, telefon: n }))} placeholder={f.kraj === "PL" ? "600 100 200" : f.kraj === "US" || f.kraj === "CA" ? "(201) 555-0123" : f.kraj === "GB" ? "7700 900000" : "123 456 789"} />
              </div>
              <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.www} onChange={pole("www")} style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />
              {/* USER_001 1.12: samo „Akceptuję politykę prywatności”, jak we wzorze (bez zdania o telefonie w sprawie współpracy). */}
              <label className={`${s.consent} ${brak("kn-zgoda") ? s.consentBrak : ""}`}>
                <input id="kn-zgoda" type="checkbox" required checked={f.zgoda} onChange={(e) => setF((v) => ({ ...v, zgoda: e.target.checked }))} />
                <span>
                  Akceptuję{" "}
                  <a href="/polityka-prywatnosci" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
                    politykę prywatności
                  </a>
                  .
                </span>
              </label>
              {blad && (
                <p className={`${s.err} kn-err`} role="alert">
                  {blad}
                </p>
              )}
              {probowal && Object.values(braki).some(Boolean) && (
                <p className={s.err} role="alert">
                  Uzupełnij pola zaznaczone na czerwono.
                </p>
              )}
              {!start && <p className={s.err}>Ten termin właśnie się zajął. Wróć i wybierz inny.</p>}
              <div className={s.kalAkcje}>
                <button type="button" className={s.kalWstecz} onClick={() => setKrok(2)} aria-label="Wróć do wyboru godziny">
                  <Strzalka />
                </button>
                <button type="submit" disabled={wysylam || !start} className={`${s.btnDark} ${s.btnBig} ${s.kalBook}`}>
                  {wysylam ? "Zapisuję..." : "Umawiam"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
