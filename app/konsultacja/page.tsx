import type { Metadata } from "next";
import Konsultacja from "@/components/konsultacja/Konsultacja";

// 1.12.2026 (USER_001): jakubchodakowski.com/konsultacja = kalendarz bezpłatnej konsultacji Przemiany.
// Wersja 4 (1.12, USER_001: „bierzemy ten 1:1”): wygląd i kolejność ekranów jak kalendarz salesbruno (/brunodemo):
// 1 dzień → 2 godzina → 3 kontakt → okno z potwierdzeniem i wszystkimi informacjami. Krój pisma strony (Geist), jak we wzorze.
// Źródło zapisu: ?utm_source=... albo ?src=... (np. ig_bio, ig_rolka, fb_grupa, meta_ads, mail).

const TYTUL = "Bezpłatna konsultacja telefoniczna, 15 minut | Jakub Chodakowski";
const OPIS = "Konsultacje prowadzę 1 raz w roku, od 1 do 20 grudnia 2026 r. Bezpłatna rozmowa telefoniczna, 15 minut. Wybierz termin.";

export const metadata: Metadata = {
  title: { absolute: TYTUL },
  description: OPIS,
  alternates: { canonical: "/konsultacja" },
  openGraph: {
    title: "Bezpłatna konsultacja telefoniczna, 15 minut",
    description: OPIS,
    url: "/konsultacja",
    type: "website",
    locale: "pl_PL",
    images: [{ url: "/talk-crash-mondays.png", width: 1614, height: 1058, alt: "Jakub Chodakowski" }],
  },
  twitter: { card: "summary_large_image", title: "Bezpłatna konsultacja telefoniczna, 15 minut", description: OPIS, images: ["/talk-crash-mondays.png"] },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const q = await searchParams;
  const pierwszy = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  const src = (pierwszy(q.utm_source) || pierwszy(q.src)).replace(/[^a-z0-9_-]/gi, "").slice(0, 40);
  return <Konsultacja zrodlo={src ? `konsultacja:${src}` : "konsultacja"} />;
}
