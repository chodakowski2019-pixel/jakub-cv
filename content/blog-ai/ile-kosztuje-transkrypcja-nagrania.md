---
nr: 57
tytul: "Ile kosztuje transkrypcja nagrania i czy AI wystarczy"
opis: "Ile kosztuje transkrypcja nagrania: stawki za minutę u osoby i w AI, wyliczenie dla godziny nagrania i narzędzia z polskim. Stan: 30.11.2026."
grupa: ai-w-pracy-biura
fraza: ile kosztuje transkrypcja nagrania
data: 2026-11-30
zrodla: transkrypcja-allegro-2026-11-30, api-openai-transkrypcja-2026-11-30, fireflies-pro, fireflies-polski, fireflies-darmowy, notta-polski, notta-cena-pro, notta-plan-darmowy, otter-jezyki
tldr: "Człowiek przepisuje nagranie od 2 zł za minutę (jedno ogłoszenie, nie cennik). AI robi to za grosze: transkrypcja przez API OpenAI kosztuje około 0,006 USD za minutę. Narzędzia z abonamentem zaczynają się od kilku dolarów. Przy ważnych nagraniach wynik sprawdza człowiek."
---

Godzina nagrania ze spotkania to dużo tekstu do przepisania. Ręcznie zajmuje to kilka godzin, więc firmy pytają o cenę usługi i o to, czy AI wystarczy.

Poniżej stawki z 30 listopada 2026 oraz wyliczenie dla godziny nagrania.

## Ile kosztuje przepisanie nagrania przez człowieka?

Polskich cenników firmowych w sieci jest niewiele. Jedno sprawdzone ogłoszenie na Allegro Lokalnie podaje stawki od 2 zł za minutę dla transkrypcji standardowej i od 3 zł dla pełnej. To pojedyncza oferta, nie cennik firmy, więc służy tylko jako punkt odniesienia.

Standardowa wersja pomija przejęzyczenia i powtórzenia. Pełna je zachowuje.

- **Znaczniki czasu.** Dodają 20% do ceny.
- **Tryb ekspresowy.** Do 24 godzin, dodaje 50%.
- **Termin zwykły.** Do 3 dni roboczych.

Cena zakłada jednego mówcę i dobrą jakość nagrania. Słaby dźwięk, kilka osób albo fachowe słownictwo mogą ją podnieść.

> Godzina nagrania u człowieka to od 120 zł (standard) do 180 zł (pełna), bez dodatków.

Wyliczenie własne: 60 minut razy 2 zł albo 3 zł.

## Ile kosztuje transkrypcja przez AI?

Najtaniej wychodzi bezpośrednie API. OpenAI podaje szacunkowe ceny za minutę nagrania:

| Model | Cena za minutę | Godzina nagrania |
|---|---|---|
| gpt-4o-mini-transcribe | 0,003 USD | 0,18 USD |
| gpt-transcribe | 0,0045 USD | 0,27 USD |
| gpt-4o-transcribe, Whisper | 0,006 USD | 0,36 USD |
| gpt-4o-transcribe-diarize | 0,006 USD | 0,36 USD |

Ostatni model rozpoznaje osoby mówiące. Godzina to własne wyliczenie: 60 minut razy cena minuty.

Samo API nie ma okna rozmowy, więc potrzebne jest narzędzie albo programista. Koszty API opisuje tekst [ile kosztuje API OpenAI i Claude](/blog/ile-kosztuje-api-openai-i-claude).

## Jakie gotowe narzędzia znają polski?

Dla osób bez programisty są aplikacje z abonamentem. Różnią się wsparciem polskiego.

- **Fireflies.** Polski jest na liście języków transkrypcji. Plan Pro kosztuje 10 USD za miejsce miesięcznie przy płatności rocznej i 18 USD przy miesięcznej.
- **Notta.** Zamienia polską mowę na tekst. Plan darmowy ma 120 minut miesięcznie, a Pro kosztuje 8,17 USD miesięcznie przy płatności rocznej i daje 1800 minut.
- **Otter.** Transkrypcja AI działa w 6 językach i polski nie jest wśród nich.

Fireflies ma plan darmowy, z ograniczoną liczbą podsumowań i 400 minutami miejsca na nagrania na zespół. Pełniejsze zestawienie narzędzi do notatek daje tekst [AI do notatek ze spotkań](/blog/ai-do-notatek-ze-spotkan).

## Ile wyjdzie przy 10 godzinach nagrań miesięcznie?

Wyliczenie własne, bez podatku, na cenach z tekstu powyżej.

| Droga | Koszt miesięczny |
|---|---|
| człowiek, transkrypcja standardowa | 1200 zł |
| API OpenAI, gpt-4o-transcribe | 3,60 USD |
| Fireflies Pro, jedno miejsce, płatność roczna | 10 USD |
| Notta Pro, 1800 minut, czyli 30 godzin | 8,17 USD |

Różnica jest duża, ale nie jest jedynym kryterium. Przy ważnych nagraniach koszt sprawdzenia przez człowieka dochodzi do ceny AI.

## Kiedy człowiek, a kiedy AI?

Wybór zależy od tego, do czego służy tekst.

| Cel tekstu | Wystarczy |
|---|---|
| notatka robocza dla zespołu | AI |
| podsumowanie spotkania do maila | AI i szybkie sprawdzenie |
| cytaty do publikacji | AI i dokładne sprawdzenie osoby |
| dokument formalny | człowiek albo AI z pełnym sprawdzeniem |

Im ważniejszy tekst, tym więcej czasu zajmuje sprawdzenie, a nie samo przepisanie.

## Jak przygotować nagranie?

Cena i jakość zależą od nagrania, co potwierdza wprost ogłoszenie z Allegro. Jeden mówca i dobry dźwięk są tańsze niż rozmowa grupowa z szumem.

- **Mikrofon blisko.** Najlepiej przy mówiącym.
- **Jedna osoba naraz.** Przerywanie utrudnia przepisanie.
- **Imiona na początku.** Każdy przedstawia się, zanim zacznie mówić.
- **Cisza w tle.** Zamknięte drzwi i wyłączone powiadomienia.

## Czy AI wystarczy?

Do notatek roboczych tak. Do dokumentu, który ma moc dowodu, lepiej sprawdzić tekst ręcznie. AI myli nazwiska, liczby i fachowe słowa.

Najlepiej zrobić próbę na jednym nagraniu. Pierwsze polecenie porządkuje surowy tekst.

```
Poniżej surowa transkrypcja spotkania. Zrób z niej notatkę: 1) temat,
2) ustalenia w punktach, 3) zadania: osoba, termin, 4) pytania bez
odpowiedzi. Nie dodawaj niczego, czego nie ma w tekście. Miejsca
niepewne oznacz słowem [sprawdzić].
Transkrypcja: [wkleić tekst]
```

Drugie polecenie sprawdza wynik.

```
Porównaj notatkę z transkrypcją. Wypisz liczby, daty i nazwiska,
które w notatce różnią się od transkrypcji. Nie poprawiaj, tylko
wskaż różnice.
```

Do transkrypcji ważnej rozmowy warto porównać 10 minut z nagraniem. Wynik porównania pokazuje, ile poprawek zostaje.

## O czym pamiętać przy nagraniach?

Nagranie rozmowy zwykle zawiera dane osobowe. Warto ustalić, kto wyraża zgodę i gdzie plik jest przechowywany.

Zasady wklejania danych do narzędzi AI opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow). W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik.

## Najczęstsze pytania

### Ile kosztuje godzina transkrypcji?

U człowieka od 120 zł według jednego ogłoszenia. Przez API OpenAI około 0,36 USD. Aplikacje liczą abonament miesięczny.

### Czy AI przepisze polskie nagranie?

Tak, jeśli narzędzie obsługuje polski. Fireflies i Notta go obsługują, Otter nie.

### Czy transkrypcja AI jest dokładna?

Zależy od jakości dźwięku. Przed ważnym użyciem warto porównać próbkę z nagraniem.

### Czy można transkrybować za darmo?

Są plany darmowe z limitem minut, na przykład 120 minut miesięcznie w Notta.
