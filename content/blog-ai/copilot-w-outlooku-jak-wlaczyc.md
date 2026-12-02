---
nr: 76
tytul: "Copilot w Outlooku: jak włączyć i co potrafi"
opis: "Copilot w Outlooku: gdzie jest przycisk, czemu go nie widać, jak pisać i streszczać maile, trzy polecenia. Stan na 1 grudnia 2026."
grupa: ai-w-pracy-biura
fraza: copilot w outlooku
data: 2026-12-01
zrodla: copilot-outlook-faq-2026-12-01, copilot-outlook-szkic-2026-12-01, copilot-outlook-podsumowanie-2026-12-01, copilot-outlook-coaching-2026-12-01, copilot-outlook-klasyczny-2026-12-01
tldr: "Copilota w Outlooku włącza administrator, przypisując licencję Microsoft 365 Copilot. Przycisk pojawia się na pasku nowej wiadomości i nad wątkiem. Copilot pisze wersje robocze, streszcza wątki i ocenia ton maila. Skrzynki spoza Exchange Online go nie dostaną."
---

Copilota w Outlooku włącza administrator: przypisuje licencję Microsoft 365 Copilot do konta służbowego. Potem przycisk Copilota pojawia się na pasku nowej wiadomości i nad każdym wątkiem.

Poniżej kroki dla nowego i klasycznego Outlooka, przyczyny braku przycisku, funkcje i trzy polecenia do wklejenia. Stan na 1 grudnia 2026 roku.

## Jak włączyć Copilota w Outlooku?

Pełny Copilot w Outlooku wymaga planu Microsoft 365 dla firm i licencji Microsoft 365 Copilot przypisanej przez administratora. Bez licencji zostaje Copilot Chat. Microsoft opisuje go jako wersję z mniejszym zakresem funkcji.

Po przypisaniu licencji Copilot jest w czterech miejscach:

- **Nowa wiadomość.** Ikona Copilota na pasku nad treścią maila.
- **Wątek.** Przycisk podsumowania na górze rozmowy.
- **Czat.** Ikona Copilota w górnym pasku Outlooka.
- **Kalendarz.** Przygotowanie do spotkania z poziomu wydarzenia.

Copilot działa w nowym i klasycznym Outlooku dla Windows, na Macu, w przeglądarce oraz na Androidzie i iOS. Cenę licencji opisuje tekst [Copilot dla firm: cena](/blog/copilot-dla-firm-cena).

## Jak włączyć Copilota w klasycznym Outlooku?

Klasyczny Outlook potrzebuje licencji, włączonych usług połączonych i aktualnej wersji Office. Microsoft podaje, że funkcje Copilota trafiają do kanałów aktualizacji Current Channel i Monthly Enterprise Channel.

1. **Licencja.** Sprawdzić ją u osoby, która zarządza kontami.
2. **Usługi połączone.** Włączyć je w menu Plik, Opcje, Centrum zaufania, ustawienia prywatności.
3. **Wersja.** Sprawdzić kanał aktualizacji w danych konta Office.
4. **Skrót.** Alt+C otwiera menu Copilota.

> Gdy firma blokuje usługi połączone, Copilot po prostu się nie pojawia, bez komunikatu o błędzie.

## Dlaczego w Outlooku nie widać Copilota?

Zwykle przyczyną jest brak licencji albo skrzynka poza Exchange Online. Exchange Online to poczta w chmurze Microsoft 365, a tylko na niej Microsoft obsługuje Copilota.

| Objaw | Możliwa przyczyna | Co sprawdzić |
|---|---|---|
| Brak ikony na koncie służbowym | brak licencji Copilot | centrum administracyjne Microsoft 365 |
| Brak Copilota na poczcie z hostingu | konto IMAP, nie Exchange Online | gdzie stoi poczta firmy |
| Brak Copilota na koncie Gmail | Gmail, Yahoo i iCloud nie mają Copilota | konto służbowe Microsoft 365 |
| Klasyczny Outlook bez Copilota | wyłączone usługi połączone, stary kanał | ustawienia prywatności, wersja Office |
| Wersja robocza nie działa | wiadomość w zwykłym tekście | format HTML w opcjach poczty |

Przykład: biuro ma pocztę na hostingu i podpina ją do Outlooka przez IMAP. Sama licencja Copilot tego nie zmieni.

## Co potrafi Copilot w Outlooku?

Copilot w Outlooku pisze wersje robocze, streszcza wątki, ocenia ton maila i pomaga w kalendarzu. Lista według pomocy Microsoft, stan na październik 2026:

- **Wersja robocza.** Cały mail z polecenia, z kontekstem wątku.
- **Ocena maila.** Uwagi do tonu, jasności i odbioru przez adresata.
- **Podsumowanie.** Główne punkty długiego wątku.
- **Priorytety.** Oznaczenie maila jako ważny, zwykły lub mniej ważny, z powodem.
- **Porządki.** Przypięcie, flaga, archiwum i usuwanie maili z czatu.
- **Reguły.** Tworzenie reguł Outlooka opisem słownym.
- **Spotkania.** Umawianie spotkania z najwyżej dwiema innymi osobami.

Polecenie do czatu, które tworzy regułę:

```
Utwórz regułę: maile od [adres], które mają w temacie
słowo „faktura", przenoś do folderu [nazwa folderu].
Najpierw pokaż mi regułę do sprawdzenia.
```

## Jak napisać maila z Copilotem w Outlooku?

Wersję roboczą otwiera ikona Copilota na pasku nowej wiadomości. W nowym Outlooku kroki wyglądają tak:

1. Utworzyć nową wiadomość albo odpowiedź.
2. Kliknąć ikonę Copilota i wybrać tworzenie wersji roboczej.
3. Wpisać polecenie i kliknąć strzałkę.
4. Zmienić długość albo ton, jeśli wynik nie pasuje.
5. Przyjąć wersję, poprawić ją i wysłać.

Polecenie do wersji roboczej:

```
Napisz odpowiedź na ten wątek. Potwierdź termin [data]
i poproś o brakujące dokumenty: [lista]. Ton uprzejmy
i rzeczowy, najwyżej 5 zdań. Nie dodawaj faktów spoza wątku.
```

Gotowy mail ocenia opcja coachingu w tym samym menu. Więcej poleceń jest w tekście [AI do pisania maili](/blog/ai-do-pisania-maili).

## Jak podsumować długi wątek w Outlooku?

Podsumowanie uruchamia przycisk na górze wątku. Copilot wypisuje główne punkty. Może też dodać numerowane odnośniki do źródłowych maili.

W nowym Outlooku Copilot streszcza też załączniki PDF, Word i PowerPoint. Na Androidzie, iOS i Macu podsumowanie domyślnie powstaje w języku maila.

Na szkoleniu zaczynam od podsumowania wątku. Wynik łatwo porównać z oryginałem, bo odnośniki prowadzą do maili. Polecenie do czatu:

```
Podsumuj ten wątek w 5 punktach. Potem wypisz ustalenia
i otwarte sprawy: co, kto, do kiedy. Jeśli w wątku nie ma
osoby albo terminu, wpisz „do ustalenia".
```

Listę języków Copilota omawia tekst [Copilot w Wordzie](/blog/copilot-w-wordzie-jak-wlaczyc).

## Czego Copilot w Outlooku nie zrobi?

Copilot nie czyta maili z szyfrem S/MIME ani metodą Double Key Encryption. Nie działa też na skrzynkach grupowych.

- **Maile podpisane i szyfrowane.** Funkcje Copilota ich nie obsługują, podobnie jak maili z ochroną IRM.
- **Spotkania bez materiałów.** Przygotowanie do spotkania może dać ogólnikowy skrót.
- **Wynik bez sprawdzenia.** Microsoft zaleca, by każdy wynik przeczytać i poprawić.

Zasady wklejania danych do AI opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow). W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik.

Kroki wyłączenia są w tekście [Jak wyłączyć Copilota w firmie](/blog/jak-wylaczyc-copilota-w-firmie).

## Najczęstsze pytania

### Czy Copilot w Outlooku jest darmowy?

Pełne funkcje wymagają licencji Microsoft 365 Copilot przypisanej przez administratora. Bez niej zostaje Copilot Chat, który Microsoft opisuje jako wersję z mniejszym zakresem funkcji.

### Czy Copilot działa na koncie Gmail w Outlooku?

Nie. Konta Gmail, Yahoo, iCloud i inne konta IMAP dodane do Outlooka nie dostają funkcji Copilota.

### Czy Copilot wysyła maile sam?

W krokach opisanych przez Microsoft wersję roboczą zatwierdza, poprawia i wysyła użytkownik.

### Dlaczego wersja robocza nie działa w nowym Outlooku?

Najczęściej wiadomość jest w formacie zwykłego tekstu. Microsoft podaje, że wystarczy przełączyć format na HTML w opcjach poczty, w części o tworzeniu wiadomości.
