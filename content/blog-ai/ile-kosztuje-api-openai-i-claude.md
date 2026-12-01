---
nr: 55
tytul: "Ile kosztuje API OpenAI i Claude dla firmy"
opis: "Ile kosztuje API OpenAI i Claude: ceny za milion tokenów, przykład kosztu na miesiąc i różnica wobec abonamentu. Stan na 30 listopada 2026."
grupa: narzedzia-ai-dla-firm
fraza: ile kosztuje api openai
data: 2026-11-30
zrodla: api-openai-2026-11-30, api-openai-batch-2026-11-30, api-claude-2026-11-30, api-claude-batch-2026-11-30, chatgpt-business-2026-11-30, claude-team-cowork-2026-11-30
tldr: "API rozlicza się za zużycie, nie za osobę. Modele średniej klasy OpenAI i Claude kosztują 2 USD za milion tokenów wejścia i 10 USD wyjścia. Przykład: 2 000 poleceń miesięcznie to około 14 USD. Najtańsze modele kosztują około 0,10 USD i 0,50 USD."
---

API to dostęp do modelu AI bez okna rozmowy. Płaci się za zużycie: za każdy milion tokenów, czyli kawałków tekstu. Przy małym zużyciu rachunek wynosi kilkanaście dolarów miesięcznie.

Ceny poniżej pochodzą ze stron producentów z 30 listopada 2026.

## Jak liczy się koszt API?

Koszt liczy się osobno za tekst wysłany do modelu (wejście) i za odpowiedź (wyjście). Odpowiedź jest kilka razy droższa od wejścia.

Cena podawana jest za milion tokenów. Oba producenci oferują też tańsze przetwarzanie wsadowe, czyli zadania wykonywane z opóźnieniem.

> Abonament płaci się za osobę. API płaci się za to, ile tekstu przeszło przez model.

Samo API nie ma okna rozmowy. Potrzebne jest narzędzie, które je wywołuje, albo programista.

## Ile kosztują modele OpenAI?

Model gpt-6.2-sol kosztuje 2 USD za milion tokenów wejścia i 10 USD wyjścia. Mocniejszy gpt-6.2-astra kosztuje 8 USD i 40 USD. Najtańszy gpt-6-luna kosztuje 0,10 USD i 0,50 USD.

Przetwarzanie wsadowe jest tańsze o około 50%. Tryb Fast, szybszy, kosztuje więcej: dla gpt-6.2-sol jest to 4 USD i 20 USD.

## Ile kosztują modele Claude?

Claude Sonnet 5.5 kosztuje 2 USD za milion tokenów wejścia i 10 USD wyjścia. Claude Opus 5.5 kosztuje 4 USD i 20 USD. Claude Haiku 5.5 kosztuje 0,10 USD i 0,50 USD przy poleceniach do 100 000 tokenów.

Batch API daje 50% zniżki. Anthropic zastrzega, że nowsze modele zamieniają ten sam tekst w około 30% więcej tokenów. Rachunek rośnie więc szybciej niż sama cena.

## Ile wyjdzie miesięcznie?

Wyliczenie własne, bez podatku, na cenach z listopada 2026. Założenie: 2 000 zadań miesięcznie, każde z 1 000 tokenów wejścia i 500 tokenów odpowiedzi. Razem 2 miliony tokenów wejścia i 1 milion wyjścia.

| Model | Koszt miesięczny |
|---|---|
| gpt-6-luna, Claude Haiku 5.5 | około 0,70 USD |
| gpt-6.2-sol, Claude Sonnet 5.5 | około 14 USD |
| Claude Opus 5.5 | około 28 USD |
| gpt-6.2-astra | około 56 USD |

Dla porównania: ChatGPT Business kosztuje 20 USD za osobę przy płatności rocznej, a miejsce Standard w Claude Team także 20 USD.

## Kiedy API, a kiedy abonament?

Abonament pasuje, gdy ludzie sami rozmawiają z AI. API pasuje, gdy tekst ma przechodzić przez model automatycznie.

- **Abonament.** Pisanie maili, streszczenia, praca na plikach, każdy we własnym oknie.
- **API.** Automatyczne opisywanie dokumentów, sortowanie zgłoszeń, własne narzędzie firmy.

Szczegóły abonamentu Claude opisuje tekst [Claude dla firm: cennik](/blog/claude-dla-firm-cennik).

## Co jeszcze podnosi rachunek?

Cena za token to nie wszystko. Rachunek zmienia kilka rzeczy, które łatwo pominąć.

- **Dłuższe teksty.** Długi dokument wysłany do modelu liczy się jako wejście przy każdym poleceniu.
- **Szukanie w sieci.** W API Claude każde 1000 wyszukiwań kosztuje 10 USD, poza tokenami.
- **Szybszy tryb.** Tryb Fast w OpenAI kosztuje więcej: dla gpt-6.2-sol dwa razy.
- **Nowszy model.** Tokenizer nowszych modeli Claude daje około 30% więcej tokenów z tego samego tekstu.

Dlatego pierwszy test warto zrobić na 20 prawdziwych przykładach i odczytać zużycie z panelu dostawcy.

## Jak obniżyć koszt?

Najtańsze sposoby wynikają wprost z cenników.

1. **Tańszy model do prostych zadań.** Różnica między gpt-6-luna a gpt-6.2-astra to 80 razy w cenie za milion tokenów wejścia (8 USD wobec 0,10 USD).
2. **Przetwarzanie wsadowe.** Zadania bez pośpiechu, na przykład nocne opisywanie dokumentów, kosztują o połowę mniej.
3. **Krótsze polecenia.** Mniej tekstu na wejściu to niższy rachunek przy każdym zadaniu.
4. **Kontrola zużycia.** Anthropic pokazuje zużycie w konsoli Claude, więc warto zaglądać do niej co tydzień.

## Jak oszacować koszt przed startem?

Wystarczy policzyć zadania, długość tekstów i wybrać najtańszy model, który daje dobry wynik. Pierwsze polecenie liczy koszt.

```
Oszacuj miesięczny koszt użycia API. Dane: [liczba] zadań miesięcznie,
każde z tekstem wejściowym około [liczba] słów i odpowiedzią około
[liczba] słów. Ceny za milion tokenów: wejście [cena], wyjście [cena].
Podaj założenia, wzór i wynik w USD.
```

Drugie polecenie pomaga wybrać model.

```
Oto 5 zadań, które firma chce zautomatyzować: [lista]. Dla każdego
oceń, czy wystarczy najtańszy model, czy potrzebny jest mocniejszy.
Uzasadnij jednym zdaniem i wskaż, co sprawdzić na próbce 20 przykładów.
```

Wynik trzeba zawsze sprawdzić na prawdziwych przykładach firmy. Do testu nie wolno wklejać danych osobowych bez zgody inspektora ochrony danych albo prawnika. Zasady opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).

Wybór między dwoma dostawcami ułatwia porównanie [ChatGPT czy Claude dla firmy](/blog/chatgpt-czy-claude-dla-firmy).

Plany ChatGPT dla zespołu opisuje [ChatGPT dla firm: cena](/blog/chatgpt-dla-firm-cena).

## Najczęstsze pytania

### Czy API jest tańsze od abonamentu?

Zależy od zużycia. Przy kilku tysiącach zadań miesięcznie API wychodzi poniżej 20 USD, ale wymaga narzędzia, które je wywołuje.

### Czy API zawiera podatek?

Strony producentów podają ceny w USD. Rozliczenie podatku warto sprawdzić z księgową przed zakupem.

### Który model wybrać na start?

Średnia klasa, czyli gpt-6.2-sol albo Claude Sonnet 5.5, kosztuje tyle samo. Najtańsze modele warto sprawdzić na prostych zadaniach.

### Czy ceny się zmieniają?

Tak. OpenAI zmieniło nazwę trybu Priority na Fast w lipcu 2026. Przed decyzją warto otworzyć strony cenników producentów.
