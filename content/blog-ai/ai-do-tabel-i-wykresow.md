---
nr: 89
tytul: "AI do tabel i wykresów: z danych do obrazka"
opis: "Jak AI robi tabele i wykresy z danych: Copilot w Excelu, Gemini w Arkuszach, ChatGPT z plikiem. Układ danych i kontrola wykresu. Stan: 30.11.2026."
grupa: ai-w-pracy-biura
fraza: ai do generowania wykresów
data: 2026-11-30
zrodla: chatgpt-analiza-wykresy-2026-11-30, chatgpt-analiza-zastrzezenia-2026-11-30, chatgpt-pliki-limity-2026-11-30, gemini-arkusze-funkcje-2026-11-30, excel-co-potrafi, excel-ograniczenia, hbs-bcg-granica
tldr: "AI zamienia dane w tabele i wykresy na podstawie opisu. Robi to Copilot w Excelu, Gemini w Arkuszach Google i ChatGPT z wgranym plikiem. Dane muszą mieć nagłówki i jeden rekord w wierszu. Każdy wykres trzeba porównać z tabelą."
---

AI robi tabele i wykresy z opisu słownego. Robi to Copilot w Excelu, Gemini w Arkuszach Google i ChatGPT z plikiem. Każdy wykres trzeba porównać z tabelą.

Zarząd prosi o wykres kosztów z ostatniego kwartału. Dane są w arkuszu, ale nikt nie ma czasu na klikanie w kreatorze.

## Trzy sposoby na tabelę i wykres z AI

Firma ma trzy drogi, zależnie od tego, gdzie leżą dane:

- **Copilot w Excelu.** Pracuje w arkuszu i wymaga licencji Microsoft 365.
- **Gemini w Arkuszach Google.** Działa w panelu bocznym, w odpowiednim planie.
- **ChatGPT z plikiem.** Wgrywa się plik .xlsx lub .csv, a wykres powstaje w rozmowie.

> Narzędzie rysuje wykres. Jego sens pilnuje człowiek, który zna dane.

## Co AI potrafi zrobić z danymi

Microsoft opisuje, że Copilot w Excelu na podstawie opisu słownego tworzy formuły, wykresy i tabele przestawne. Google opisuje podobne działania w Gemini w Arkuszach, także podgląd wykresu przed wstawieniem.

ChatGPT tworzy wykresy z wgranych arkuszy. Wykresy słupkowe, liniowe, kołowe i punktowe są interaktywne. Pozostałe rodzaje mogą być obrazami.

## Jak przygotować dane

Dobre dane to połowa sukcesu. OpenAI radzi trzy rzeczy: opisowe nagłówki w pierwszym wierszu, jeden rekord w wierszu i brak pustych wierszy.

Nie warto trzymać kilku niezwiązanych tabel w jednym arkuszu. AI może wtedy pomylić zakresy.

Przykład prawidłowego układu:

| Miesiąc | Dział | Koszt |
|---|---|---|
| Styczeń | Biuro | kwota |
| Styczeń | Magazyn | kwota |

Każdy wiersz opisuje jedną rzecz. Kolumny mają jasne nazwy. Liczby w komórkach to zwykłe liczby, bez dopisków typu „zł” w tej samej komórce.

## Jaki wykres wybrać

Rodzaj wykresu zależy od pytania. To ogólna zasada, a nie przepis:

- **Porównanie.** Słupki: co jest większe, co mniejsze.
- **Zmiana w czasie.** Linia: czy koszty rosną.
- **Części całości.** Koło, ale tylko przy kilku częściach.
- **Związek dwóch wartości.** Punkty: czy jedno rośnie z drugim.

Najgorszy jest wykres, który ma zbyt wiele serii. Lepiej zrobić dwa proste wykresy niż jeden nieczytelny.

## Dwa błędy, które psują wykres

Nawet poprawne dane mogą dać mylący obraz. Najczęstsze błędy to:

- **Obcięta oś.** Wykres zaczyna się od środka skali i różnice wyglądają na większe.
- **Za dużo serii.** Pięć linii na jednym wykresie nikt nie przeczyta.

Warto zapisać w poleceniu, że oś ma zaczynać się od zera, a na wykresie ma być jedna seria.

## Jak zrobić wykres do raportu

Wykres do raportu ma jedno zadanie: pokazać jedną myśl. Dobrze zrobić to w czterech krokach:

1. Zapisać pytanie, na które wykres odpowiada.
2. Wybrać dane i rodzaj wykresu.
3. Poprosić AI o tytuł mówiący wniosek, nie temat.
4. Sprawdzić liczby w tabeli pod wykresem.

Tytuł „Koszty biura rosną” mówi więcej niż „Koszty według miesięcy”. Wniosek musi jednak wynikać z danych.

## Polecenia do wklejenia

Pierwsze polecenie robi wykres. Drugie sprawdza go przed wysłaniem.

```
Z załączonej tabeli zrób wykres słupkowy kosztów według działów
dla ostatniego kwartału. Posortuj od największej wartości.
Podpisz osie i nadaj wykresowi tytuł, który mówi, co widać.
Pod wykresem podaj tabelę z liczbami użytymi na wykresie.
```

```
Sprawdź wykres i tabelę. Czy suma na wykresie zgadza się
z sumą w danych? Czy oś zaczyna się od zera?
Czy tytuł mówi to samo, co pokazują liczby?
Wypisz każdą niezgodność.
```

## Jak sprawdzić wykres

OpenAI ostrzega, że ChatGPT za pierwszym razem może wybrać metodę albo wykres niezgodny z intencją. Zalecane jest przejrzenie wyników i kodu.

Warto więc zrobić trzy kontrole:

1. Porównać dwie liczby z wykresu z tabelą.
2. Sprawdzić, czy oś zaczyna się od zera.
3. Przeczytać tytuł: czy wynika z liczb.

Microsoft zastrzega, że Copilot w Excelu może popełniać błędy, i odradza opieranie na nim decyzji finansowych.

## Czego AI nie wie o danych

AI nie wie, skąd pochodzą liczby ani co je zmieniło. Nie zauważy, że w marcu zmieniono sposób liczenia kosztów.

Takie wyjaśnienia dopisuje człowiek, najlepiej pod wykresem. Krótka notka o źródle danych i dacie ich pobrania chroni przed złą interpretacją.

## Co z danymi firmy

Do czatu nie wgrywa się arkuszy z danymi osobowymi, na przykład list płac. Zasady opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).

Zamiast prawdziwych nazwisk wystarczą oznaczenia, na przykład „osoba 1”. OpenAI ostrzega też, że ChatGPT może nie odczytać dokładnie wartości z obrazów i skanów. Dane najlepiej wgrywać jako arkusz.

Szerzej o formułach opisuje tekst [AI w Excelu](/blog/ai-w-excelu).

Gemini opisuje tekst [Gemini w Arkuszach Google](/blog/gemini-w-arkuszach-google).

## Najczęstsze pytania

### Czy AI zrobi wykres bez Excela?

Tak. ChatGPT przyjmuje pliki .xlsx i .csv i tworzy z nich wykresy. Limit dla arkuszy to około 50 MB.

### Czy wykres z AI można edytować?

Wykresy interaktywne w ChatGPT pozwalają zobaczyć wartości i tabelę. W Excelu i Arkuszach wykres jest częścią arkusza.

### Czy AI zawsze wybiera dobry rodzaj wykresu?

Nie. Za pierwszym razem może wybrać wykres niezgodny z intencją. Warto napisać w poleceniu, jaki wykres jest potrzebny.

### Czy AI zrobi tabelę z tekstu?

Tak. Wystarczy wkleić opis lub notatkę i poprosić o tabelę z podanymi kolumnami. Liczby trzeba porównać z tekstem.
