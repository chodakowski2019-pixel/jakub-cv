import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { CalendarCheck, DollarSign, GraduationCap, TrendingDown } from "lucide-react";
import "./poznaj.css";

// 1.12.2026 (USER_001): /poznaj = krótka strona „Poznaj mnie przed spotkaniem”, na którą prowadzi przycisk
// pod oknem potwierdzenia konsultacji (components/konsultacja). Jedna strona: zdjęcie z wykładu i historia w osi czasu.
// Wygląd, WERSJA 2 (1.12 wieczór, USER_001: „powinny być jakiś glass, nowocześniejsze”): zdjęcie z wykładu jako nieruchome tło,
// na nim szklane karty osi czasu, w punktach osi ikony (USER_001: logo ChatGPT przy ChatGPT, kalendarz przy naszej rozmowie).
// Opis zasad w poznaj.css. Wersja 1 (jasna, wzór formularza konsultacji): app/poznaj/_wersje/.
// Tekst: szkic USER_001 z 1.12, ułożony według Bartka Popiela (baza wiedzy Marketing, kurs Landing Pages):
//   lekcja „Historia” (M7 L03): chciałem → porażki po drodze → rozwiązanie → wynik, historia ma dawać nadzieję,
//   lekcja „BIO” (M9 L04): kim jestem, od kiedy, na czym się opieram, dowód.
// Punkty BIO bez pokrycia w faktach („uznawany za najlepszego”, liczba klientów) pominięte: brak dowodu = nie piszemy.
// Dowód przychodu: TYLKO prawdziwe zrzuty z panelu Stripe (USER_001 1.12), nigdy wykres rysowany przez nas.
// Teraz: public/poznaj-stripe-platnosci.png (karta „Payments”, Succeeded zł17,745.00) + public/poznaj-stripe.png (lista wpłat
// bez adresów e-mail klientów). Liczba w tekście („ponad 17 000 zł”) liczy się ze stałej MIESIACE i zgadza się ze zrzutem.
// Stara strona /aboutme (dwie osie czasu, 24.09) zostaje bez zmian.

const TYTUL = "Poznaj mnie przed spotkaniem | Jakub Chodakowski";
const OPIS = "Od premiery ChatGPT pracuję z AI codziennie. Buduję firmy oparte wyłącznie na agentach AI, bez pracowników. Moja historia w 5 punktach.";

export const metadata: Metadata = {
  title: { absolute: TYTUL },
  description: OPIS,
  alternates: { canonical: "/poznaj" },
  openGraph: {
    title: "Poznaj mnie przed spotkaniem",
    description: OPIS,
    url: "/poznaj",
    type: "profile",
    locale: "pl_PL",
    images: [{ url: "/talk-crash-mondays.png", width: 1614, height: 1058, alt: "Jakub Chodakowski prowadzi wykład o AI" }],
  },
  twitter: { card: "summary_large_image", title: "Poznaj mnie przed spotkaniem", description: OPIS, images: ["/talk-crash-mondays.png"] },
};

// Przychód projektu (lovemyself) ze Stripe: sprzedaż brutto w miesiącu, zł. Źródło: raport Stripe
// „money_movement.monthly_summary_and_balance”, konto Love My Self, odczyt 1.12.2026 15:00 (grudzień = 1 dzień).
// Zwrot 200 zł z października nie jest odjęty (to sprzedaż, nie saldo). Liczby zmieniać tylko z nowego odczytu Stripe.
const MIESIACE = [
  { skrot: "sie", nazwa: "sierpień 2026", wMiesiacu: 1100 },
  { skrot: "wrz", nazwa: "wrzesień 2026", wMiesiacu: 6615 },
  { skrot: "paź", nazwa: "październik 2026", wMiesiacu: 5665 },
  { skrot: "lis", nazwa: "listopad 2026", wMiesiacu: 3615 },
  { skrot: "gru", nazwa: "grudzień 2026 (do 1.12)", wMiesiacu: 250 },
];
const NARASTAJACO = MIESIACE.map((m, i) => ({ ...m, razem: MIESIACE.slice(0, i + 1).reduce((a, x) => a + x.wMiesiacu, 0) }));
const RAZEM = NARASTAJACO[NARASTAJACO.length - 1].razem;
const SPACJA = String.fromCharCode(160);
/** 17245 → „17 245 zł” (twarde spacje). */
const zl = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, SPACJA)}${SPACJA}zł`;

/** Logo ChatGPT (znak OpenAI) w punkcie osi przy premierze ChatGPT. Ścieżka z paczki simple-icons 13.21 (plik openai.svg), bez zmian kształtu. */
function LogoChatGPT() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false">
      <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
    </svg>
  );
}

/** Odcinek osi między punktami: szary tor + jasne wypełnienie, które rośnie z przewijaniem (poznaj.css). */
function Odcinek() {
  return (
    <span className="pz-odcinek" aria-hidden>
      <i />
    </span>
  );
}

const IKONA = { strokeWidth: 1.9, "aria-hidden": true } as const;

// ---------- Teksty osi czasu: dwie wersje ----------
// "moj"  = teksty USER_001 z 1.12 (jego słowa, jego poprawki).
// "nowy" = te same fakty ułożone skillem brand-story (historia założyciela): początek od chwili, nie od daty; krótsze zdania;
//          na końcu czytelnik, nie autor. Zero nowych faktów, liczb i obietnic.
// USER_001 1.12: „spróbujmy, jak mi się nie spodoba, to wrócimy do mojego”. POWRÓT DO JEGO TEKSTÓW: zmień "nowy" na "moj".
const WERSJA_TEKSTU = "nowy" as "moj" | "nowy";

const KWOTA = zl(Math.floor(RAZEM / 1000) * 1000); // „17 000 zł”, liczone z odczytu Stripe

type Wpis = { tytul: string; akapity: ReactNode[] };
const TEKSTY: Record<"moj" | "nowy", { chatgpt: Wpis; bledy: Wpis; szkolenie: Wpis; firmy: Wpis; rozmowa: Wpis }> = {
  moj: {
    chatgpt: {
      tytul: "Premiera ChatGPT",
      akapity: ["Technologia fascynowała mnie od zawsze. Kiedy wyszedł ChatGPT, zrozumiałem, że czekałem na to całe życie.", "Od tamtego dnia pracuję z AI codziennie. Od rana do wieczora, oprócz sobót :)"],
    },
    bledy: {
      tytul: "80% moich pomysłów upadło",
      akapity: ["Popełniłem masę błędów. Ale tylko to dało mi podstawy, żeby dziś budować firmy oparte wyłącznie na AI. Bez pracowników i bez pomocy innych ludzi."],
    },
    szkolenie: {
      tytul: "Jedyne szkolenie z AI, z którego skorzystałem",
      akapity: ["Prowadziła je Maria Parysz, która wdrażała AI w firmach takich jak Sephora i Rolls-Royce."],
    },
    firmy: {
      tytul: "Buduję firmy oparte o AI",
      akapity: [
        <>
          Jeden z moich projektów, stworzony w sierpniu, przyniósł już <strong>ponad {KWOTA}</strong> przychodu i cały czas się rozwija.
        </>,
        <>
          Koszt? Ja i moja armia pracowników za <strong>500 zł miesięcznie</strong>.
        </>,
      ],
    },
    rozmowa: {
      tytul: "Nasza rozmowa",
      akapity: [
        "Jeżeli masz dość wysokich kosztów prowadzenia firmy, chaosu, zatrudniania ludzi i zlecania pracy innym, a przy tym chcesz zarabiać więcej, to dobrze trafiłeś.",
        "Od naszej najbliższej rozmowy Twoje życie może się dosłownie zmienić.",
      ],
    },
  },
  nowy: {
    chatgpt: {
      tytul: "Na to czekałem całe życie",
      akapity: ["Tego dnia wyszedł ChatGPT. Technologia fascynowała mnie od zawsze, ale dopiero wtedy poczułem: to jest to.", "Od tamtej pory pracuję z AI codziennie. Od rana do wieczora, oprócz sobót :)"],
    },
    bledy: {
      tytul: "80% moich pomysłów upadło",
      akapity: ["Popełniłem masę błędów. To na nich nauczyłem się budować firmy oparte wyłącznie na AI.", "Bez pracowników. Bez pomocy innych ludzi."],
    },
    szkolenie: {
      tytul: "Jedyne szkolenie z AI, z którego skorzystałem",
      akapity: ["Prowadziła je Maria Parysz. Wdrażała AI w firmach takich jak Sephora i Rolls-Royce."],
    },
    firmy: {
      tytul: "Buduję firmy oparte o AI",
      akapity: [
        <>
          Jeden z wielu projektów. W pierwsze 4 miesiące przyniósł już <strong>ponad {KWOTA}</strong> przychodu. I cały czas się rozwija.
        </>,
        <>
          Koszt? Ja i moja armia pracowników AI za <strong>500 zł miesięcznie</strong>.
        </>,
      ],
    },
    rozmowa: {
      tytul: "Nasza rozmowa",
      akapity: [
        "Masz dość wysokich kosztów prowadzenia firmy, chaosu, zatrudniania ludzi i zlecania pracy innym? Chcesz przy tym zarabiać więcej?",
        "To dobrze trafiłeś. Od naszej najbliższej rozmowy Twoje życie może się dosłownie zmienić.",
      ],
    },
  },
};
const T = TEKSTY[WERSJA_TEKSTU];

/** Tytuł i akapity jednego wpisu osi. */
function Tresc({ wpis }: { wpis: Wpis }) {
  return (
    <>
      <h2 className="pz-tytul">{wpis.tytul}</h2>
      {wpis.akapity.map((a, i) => (
        <p className="pz-tekst" key={i}>
          {a}
        </p>
      ))}
    </>
  );
}

export default function Page() {
  return (
    <div className="pz-root">
      {/* Tło: zdjęcie z wykładu, stoi w miejscu, karty przewijają się po nim */}
      <div className="pz-tlo">
        {/* 1.12: tło z własnego pliku (public/poznaj-tlo.webp = talk-crash-mondays.png w pełnych 1614 px, lekko wyostrzone, WebP 90),
            bez pomniejszania przez Next. Wcześniej telefon dostawał 1200 px przy obrazie rozciągniętym na ok. 3900 px ekranu = rozmycie. */}
        <Image src="/poznaj-tlo.webp" alt="Jakub Chodakowski prowadzi wykład o AI, na ekranach slajd z przykładem Żabki" fill priority unoptimized sizes="100vw" />
        <span className="pz-tlo-cien" aria-hidden />
      </div>

      <nav className="pz-nav" aria-label="Strona główna">
        <a className="pz-nav-logo pz-szklo" href="/">
          Jakub Chodakowski
        </a>
      </nav>

      <main className="pz">
        <header className="pz-glowa">
          <h1 className="pz-h1">Buduję firmy oparte o AI</h1>
        </header>

        <ol className="pz-os">
          <li className="pz-wpis">
            <Odcinek />
            <span className="pz-wezel" aria-hidden>
              <LogoChatGPT />
            </span>
            <article className="pz-karta pz-szklo">
              <p className="pz-data">30 listopada 2022</p>
              <Tresc wpis={T.chatgpt} />
            </article>
          </li>

          <li className="pz-wpis">
            <Odcinek />
            <span className="pz-wezel" aria-hidden>
              <TrendingDown {...IKONA} />
            </span>
            <article className="pz-karta pz-szklo">
              <p className="pz-data">Po drodze</p>
              <Tresc wpis={T.bledy} />
            </article>
          </li>

          <li className="pz-wpis">
            <Odcinek />
            <span className="pz-wezel" aria-hidden>
              <GraduationCap {...IKONA} />
            </span>
            <article className="pz-karta pz-szklo">
              <p className="pz-data">Czerwiec 2024</p>
              <Tresc wpis={T.szkolenie} />
              <figure className="pz-obraz">
                <Image src="/cert-ai-managers.png" alt="Certyfikat AI for Managers, Elephant AI, Jakub Chodakowski, 20 czerwca 2024" width={1798} height={1274} sizes="(max-width: 720px) 80vw, 560px" quality={90} />
              </figure>
            </article>
          </li>

          <li className="pz-wpis">
            <Odcinek />
            <span className="pz-wezel" aria-hidden>
              <DollarSign {...IKONA} />
            </span>
            <article className="pz-karta pz-szklo">
              <p className="pz-data">Teraz</p>
              <Tresc wpis={T.firmy} />

              {/* USER_001 1.12: „to musi być prawdziwe zestawienie ze Stripe (screen)”. Żadnych wykresów rysowanych przez nas.
                  1) public/poznaj-stripe-platnosci.png = karta „Payments” z panelu Stripe (zrzut USER_001 z 1.12: Succeeded zł17,745.00),
                     wycięta bez zmian z jego zrzutu. Brak danych klientów. USER_001 1.12: „zamiast Gross volume dawaj ten”
                     (karta „Gross volume” z wykresem miesięcznym zdjęta ze strony, plik public/poznaj-stripe-miesiace.png został na dysku).
                  2) public/poznaj-stripe.png = lista wpłat (bez adresów e-mail klientów). */}
              <figure className="pz-obraz">
                <Image src="/poznaj-stripe-platnosci.png" alt="Zrzut z panelu Stripe, karta Payments: Succeeded zł17,745.00, Refunded zł200.00, Failed zł250.00" width={697} height={719} sizes="(max-width: 720px) 80vw, 560px" quality={90} />
              </figure>
              <figure className="pz-obraz">
                <Image src="/poznaj-stripe.png" alt="Zrzut z panelu Stripe: lista wpłat od 4 sierpnia do 4 września, kwoty od 50 zł do 950 zł, prawie wszystkie ze statusem Succeeded" width={910} height={908} sizes="(max-width: 720px) 80vw, 560px" quality={90} />
              </figure>
            </article>
          </li>

          <li className="pz-wpis">
            <Odcinek />
            <span className="pz-wezel" aria-hidden>
              <CalendarCheck {...IKONA} />
            </span>
            <article className="pz-karta pz-szklo">
              <p className="pz-data">Grudzień 2026</p>
              <Tresc wpis={T.rozmowa} />
            </article>
          </li>
        </ol>
      </main>
    </div>
  );
}
