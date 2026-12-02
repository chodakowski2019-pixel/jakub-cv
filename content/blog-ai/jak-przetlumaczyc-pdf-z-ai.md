---
nr: 68
tytul: "Jak przetłumaczyć PDF z angielskiego na polski z AI"
opis: "Jak przetłumaczyć PDF z angielskiego na polski: DeepL i ChatGPT, limity plików, kontrola wyniku i gotowe polecenia. Stan na 30 listopada 2026."
grupa: ai-w-pracy-biura
fraza: jak przetłumaczyć pdf
data: 2026-11-30
zrodla: deepl-limity-pliku, deepl-formaty-api, deepl-darmowy, deepl-polski, deepl-dane, openai-pliki-limity, openai-pdf-tekst-obrazy
tldr: "Plik PDF da się przetłumaczyć w DeepL albo w ChatGPT. DeepL tłumaczy cały plik, a darmowa wersja ma limit 1 pliku miesięcznie do 5 MB. ChatGPT przyjmuje PDF do 512 MB. Wynik zawsze wymaga sprawdzenia liczb i nazw."
---

Plik PDF można tłumaczyć w DeepL albo w ChatGPT. DeepL bierze cały plik i oddaje gotowy dokument. ChatGPT odpowiada tekstem w rozmowie.

Przychodzi specyfikacja od zagranicznego dostawcy, 30 stron po angielsku. Nikt nie ma czasu na czytanie jej słowo po słowie. Poniżej dwa sposoby i lista rzeczy do sprawdzenia.

## Który sposób wybrać

Wybór zależy od tego, czy potrzebny jest nowy plik, czy samo zrozumienie treści.

| Sprawa | DeepL | ChatGPT |
|---|---|---|
| Wynik | przetłumaczony plik | tekst w rozmowie |
| Limit pliku, wersja darmowa | 5 MB, 1 plik miesięcznie | 3 przesłania plików dziennie |
| Limit pliku, plany płatne | 30 MB, w Business 100 MB | 512 MB na plik |
| Polski | jest na liście języków | działa w rozmowie |
| Wykresy i obrazy w PDF | brak opisu w sprawdzonych źródłach | analizuje tekst i obrazy |

Dokumentacja DeepL wymienia wśród formatów pliki docx, pptx, xlsx i pdf.

## Jak przetłumaczyć PDF w DeepL

Wystarczy wgrać plik i wybrać polski jako język docelowy. Nazwy przycisków mogą się różnić w zależności od wersji strony.

1. Otworzyć DeepL i wybrać tłumaczenie plików.
2. Wskazać plik PDF. Rozmiar musi mieścić się w limicie planu.
3. Wybrać język docelowy: polski.
4. Pobrać wynik i obejrzeć go obok oryginału.

Wersja darmowa tłumaczy 1 plik miesięcznie. Dla biura to za mało, więc przy regularnej pracy potrzebny jest plan płatny. Plan Team daje 20 plików, a Business 100.

## Jak przetłumaczyć PDF w ChatGPT

Plik trzeba załączyć bezpośrednio do rozmowy. ChatGPT czyta wtedy tekst i obrazy, także wykresy i diagramy.

W projektach i własnych asystentach GPT obrazy mogą nie być uwzględniane automatycznie. Do jednorazowego tłumaczenia lepszy jest zwykły załącznik.

Pierwsze polecenie dobrze nadaje się do dokumentu technicznego.

```
Przetłumacz załączony dokument z angielskiego na polski.
Zachowaj numerację punktów, tabele i nazwy własne.
Liczby, daty i jednostki przepisz bez zmian.
Jeśli fragment jest niejasny, zostaw go po angielsku i oznacz [?].
```

Przy długim dokumencie warto prosić o tłumaczenie po rozdziałach. Łatwiej wtedy znaleźć błąd.

## Co sprawdzić po tłumaczeniu

Tłumaczenie AI bywa płynne, a mimo to błędne. Najczęściej zmieniają się szczegóły.

- **Liczby i daty.** Każda kwota i termin mają się zgadzać z oryginałem.
- **Nazwy własne.** Firmy, produkty i osoby nie powinny być tłumaczone.
- **Terminy fachowe.** Ten sam termin ma być tłumaczony tak samo w całym dokumencie.
- **Tabele.** Wiersze i kolumny mogą się przesunąć.

Drugie polecenie sprawdza przekład.

```
Porównaj oryginał i tłumaczenie poniżej. Wypisz miejsca, w których
zmieniła się liczba, data, nazwa albo znaczenie zdania.
Zrób tabelę: fragment oryginału, fragment tłumaczenia, uwaga.
Oryginał: [wkleić]
Tłumaczenie: [wkleić]
```

Taka lista skraca sprawdzanie. Nie zastępuje ono czytania ważnych fragmentów.

> Tłumaczenie AI służy do zrozumienia dokumentu. Do podpisania służy dopiero sprawdzona wersja.

## Test na jednej stronie

Przed pracą nad całym plikiem warto sprawdzić jedną stronę. Test trwa kilka minut i oszczędza poprawek.

1. Wybrać stronę z tabelą albo listą liczb.
2. Przełożyć ją wybranym sposobem.
3. Porównać liczby, daty i nazwy z oryginałem.
4. Obejrzeć układ: tabele, numerację, nagłówki.

Jeśli ta strona wychodzi dobrze, można tłumaczyć resztę. Jeśli nie, pomaga zmiana narzędzia albo polecenia.

## Jak ustalić stałe nazwy w całym dokumencie

Ten sam termin bywa tłumaczony raz tak, raz inaczej. Pomaga krótka lista nazw podana na początku.

```
Przetłumacz dokument na polski. Używaj stałych nazw z listy:
[angielska nazwa] = [polska nazwa]
[angielska nazwa] = [polska nazwa]
Nazw spoza listy nie tłumacz, tylko zostaw w oryginale.
```

Listę firma może zapisać raz i używać przy kolejnych dokumentach.

## Skany

Skan to zdjęcie strony, a nie tekst. Dokumentacja DeepL nie opisuje skanów. Pomoc OpenAI też nie mówi, jak ChatGPT traktuje skanowane pliki PDF.

Przed większą partią warto przetestować jedną stronę. Test trwa kilka minut i pokazuje, czy narzędzie czyta skan.

## Dokumenty poufne

Umowy i pisma z danymi osobowymi wymagają ostrożności. DeepL deklaruje, że treści subskrybentów Pro nigdy nie służą do trenowania modeli.

Ta deklaracja dotyczy planów płatnych, nie wersji darmowej. Co wolno wkleić do narzędzia AI, opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).

Szczegóły planów DeepL są w katalogu: [DeepL w katalogu narzędzi](/ai/deepl).

Inne zadania biurowe z AI zebrano w tekście [AI w pracy biurowej](/blog/ai-w-pracy-biurowej).

Plany ChatGPT dla zespołów opisuje tekst [ChatGPT dla firm: cena](/blog/chatgpt-dla-firm-cena).

## Najczęstsze pytania

### Czy da się przetłumaczyć PDF za darmo?

Tak, w ograniczonym zakresie. DeepL w wersji darmowej tłumaczy 1 plik miesięcznie do 5 MB. Konta darmowe ChatGPT mają 3 przesłania plików dziennie.

### Czy układ strony zostanie zachowany?

Sprawdzone źródła tego nie opisują. Najlepiej obejrzeć wynik dla jednej strony przed tłumaczeniem całości.

### Czy AI przetłumaczy umowę?

Do zrozumienia treści tak. Przed podpisaniem tekst powinna przeczytać osoba znająca język. Tam, gdzie urząd lub sąd żąda tłumaczenia przysięgłego, AI go nie zastępuje.

### Czy ChatGPT poradzi sobie z długim plikiem?

Pomoc OpenAI podaje limit 2 milionów tokenów na plik tekstowy. Przy długim dokumencie lepiej tłumaczyć rozdziałami.
