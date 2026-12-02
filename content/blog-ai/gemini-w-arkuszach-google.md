---
nr: 79
tytul: "Gemini w Arkuszach Google: 6 zadań i polecenia"
opis: "Co Gemini robi w Arkuszach Google: formuły, tabele, wykresy. W jakim planie działa, jak sprawdzać wyniki i jakie polecenia wkleić. Stan na 30.11.2026."
grupa: ai-w-pracy-biura
fraza: gemini w arkuszach google
data: 2026-11-30
zrodla: gemini-arkusze-funkcje-2026-11-30, gemini-arkusze-xlsx-2026-11-30, gemini-arkusze-historia-2026-11-30, gemini-abonament-2026-11-30, gemini-bledy-2026-11-30, gemini-plany-arkusze-2026-11-30, gemini-bez-treningu, chatgpt-analiza-wykresy-2026-11-30, chatgpt-pliki-limity-2026-11-30
tldr: "Gemini w Arkuszach Google pisze formuły z opisu, naprawia błędy, tworzy tabele i wykresy. Działa w panelu bocznym i wymaga odpowiedniego planu Workspace albo pakietu Google AI. Każdy wynik trzeba sprawdzić na kilku wierszach."
---

Gemini w Arkuszach Google pisze formuły z opisu, naprawia błędy i tworzy tabele oraz wykresy. Działa w panelu bocznym, w odpowiednim planie Workspace albo w pakiecie Google AI.

W arkuszu z kosztami jest formuła, której nikt nie rozumie. Suma się nie zgadza, a autor dawno odszedł z firmy.

## Co Gemini robi w Arkuszach Google

Gemini tworzy tabele i formuły na podstawie opisu słownego. Google opisuje też naprawianie błędów, analizy, wykresy i tabele przestawne.

Kilka działań można połączyć w jednym poleceniu. Przykład: posortować dane i dodać wykres.

> Gemini wykonuje to, co opisano słowami. Sprawdzenie wyniku zostaje po stronie człowieka.

## 6 zadań, które Gemini wykonuje w arkuszu

1. **Formuła z opisu.** Zdanie „policz sumę kwot dla każdego działu” zamienia się w gotową formułę.
2. **Naprawa błędu.** Po najechaniu na komórkę z błędem pojawia się przycisk Napraw.
3. **Tabela z opisu.** Gemini buduje tabelę według opisu kolumn albo zamienia zakres na tabelę.
4. **Wykres.** Podgląd wykresu widać przed wstawieniem do arkusza.
5. **Tabela przestawna.** Zestawienie opisane słowami zamiast klikania.
6. **Porządkowanie.** Formatowanie warunkowe, listy rozwijane, sortowanie i filtrowanie.

Podobne zadania w Excelu opisuje tekst [AI w Excelu: 7 zadań bez pisania formuł](/blog/ai-w-excelu).

## W jakim planie Gemini działa w Arkuszach

Według cennika Workspace z 30 listopada 2026 r. Gemini w Arkuszach jest w planach Business Standard i Business Plus. Plan Business Starter go nie obejmuje.

Business Standard kosztuje 63,00 zł za osobę miesięcznie, a Business Plus 99,00 zł. Ceny są bez podatku, przy abonamencie rocznym. Google dopuszcza też pakiet Google AI.

Szczegóły planów opisuje tekst [Gemini dla firm: cena](/blog/gemini-dla-firm-cena).

## Co z plikami Excela

Gemini działa najlepiej na plikach zapisanych w Arkuszach Google. Plik .xlsx trzeba najpierw zapisać jako Arkusze Google.

Warto zrobić kopię przed pierwszym poleceniem. Wtedy oryginał zostaje nietknięty.

## Gotowe polecenia do wklejenia

Polecenia wpisuje się w panelu bocznym Gemini. Nazwy kolumn trzeba zastąpić własnymi.

```
W kolumnie A są daty, w B nazwy działów, w C kwoty.
Dane zaczynają się w drugim wierszu.
W komórce F2 policz sumę kwot dla działu wpisanego w E1.
Wyjaśnij jednym zdaniem, jak działa ta formuła.
```

```
Przejrzyj kolumnę C. Wskaż puste komórki, duplikaty
i wartości, które mocno odbiegają od reszty.
Nie zmieniaj danych. Podaj tylko listę wierszy do sprawdzenia.
```

```
Zrób z zakresu A do C tabelę z nagłówkami.
Dodaj wykres słupkowy sum kwot według działów.
Pokaż podgląd wykresu, zanim go wstawisz do arkusza.
```

## Jak sprawdzić wynik

Google ostrzega, że funkcje Gemini mogą przedstawiać nieprawidłowe informacje. Wynik trzeba więc sprawdzić samodzielnie.

Wystarczy prosty test:

- **Trzy wiersze policzone ręcznie.** Wynik formuły musi się zgadzać.
- **Zakres formuły.** Czy obejmuje wszystkie wiersze, także nowe.
- **Suma kontrolna.** Suma z formuły porównana z sumą z innej metody.

Historia rozmowy z Gemini znika po odświeżeniu strony albo zamknięciu arkusza. Wyniki warto wstawiać do arkusza na bieżąco.

## Co zrobić, gdy firma nie ma Gemini w planie

Arkusz można też opisać zwykłemu czatowi. ChatGPT przyjmuje pliki .xlsx i .csv. Tworzy z nich wykresy, a słupkowe, liniowe, kołowe i punktowe są interaktywne.

OpenAI podaje limit około 50 MB dla arkuszy i plików CSV. Radzi też opisowe nagłówki w pierwszym wierszu i jeden rekord w jednym wierszu.

| Sprawa | Gemini w Arkuszach | ChatGPT z plikiem |
|---|---|---|
| Gdzie działa | Panel boczny w arkuszu | Okno rozmowy |
| Plik | Arkusz Google | .xlsx lub .csv |
| Zmiany w arkuszu | Gemini wprowadza je sam | Wynik trzeba wkleić |

Oba sposoby wymagają sprawdzenia wyniku. OpenAI ostrzega, że zbyt duży albo skomplikowany plik może zostać wgrany, ale nie w pełni przeanalizowany.

## Jak zacząć w 10 minut

Najlepiej wziąć arkusz, który firma zna na pamięć. Wtedy błąd widać od razu.

1. Zapisać kopię arkusza.
2. Otworzyć panel Gemini i wkleić pierwsze polecenie.
3. Porównać wynik z trzema wierszami policzonymi ręcznie.
4. Dopiero potem prosić o wykres albo tabelę przestawną.

## Co dzieje się z danymi firmy

Google deklaruje, że Workspace nie używa danych klientów, w tym poleceń, do trenowania modeli bez ich zgody. To dotyczy kont firmowych.

W arkuszu bywają dane osobowe klientów i pracowników. Co wolno wklejać do narzędzi AI, opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow). W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik.

Ogólny przegląd zadań biurowych z AI jest w tekście [AI w pracy biurowej](/blog/ai-w-pracy-biurowej).

## Najczęstsze pytania

### Czy Gemini w Arkuszach jest w darmowym koncie Google?

Google wymaga odpowiedniego abonamentu Workspace albo pakietu Google AI. Dostępność zależy od planu, więc warto ją sprawdzić w ofercie.

### Czy Gemini zastąpi znajomość formuł?

Nie. Pomaga pisać i wyjaśniać formuły, ale wynik trzeba umieć ocenić. Ostrzeżenie Google mówi o błędnych informacjach.

### Czy Gemini poprawi cudzy arkusz bez ryzyka?

Najpierw kopia pliku, potem polecenia. Zmiany Gemini wykonuje w arkuszu, więc kopia pozwala wrócić do oryginału.

### Czy Gemini sięga do internetu?

Informacji z sieci szuka tylko wtedy, gdy polecenie wprost o to prosi.
