---
nr: 102
tytul: "AI do odczytywania skanów i pisma ręcznego"
opis: "Jak zamienić skan, zdjęcie dokumentu i pismo ręczne na tekst: Dokumenty Google, Acrobat AI i program do faktur. Limity, język i dane firmy."
grupa: ai-w-pracy-biura
fraza: ai do odczytywania pisma ręcznego
data: 2026-11-30
zrodla: google-ocr-dysk-2026-11-30, acrobat-ai-jezyki, acrobat-ai-trening, fakturownia-ocr, chatpdf-prywatnosc
tldr: "Skan lub zdjęcie zamienia na tekst Dysk Google: pliki JPEG, PNG, GIF i PDF do 2 MB, polski jest na liście języków. Tabele i listy mogą się nie zachować. Pismo ręczne wymaga próby na własnych dokumentach i ręcznego sprawdzenia."
---

W szufladzie leżą skany umów, protokoły i notatki odręczne. Przepisywanie ich zajmuje godziny. Odczyt tekstu z obrazu, czyli OCR, robi to w kilka sekund, ale nie bezbłędnie.

## Czym jest OCR i co dodaje AI?

OCR to odczyt liter z obrazu. Nowsze narzędzia dokładają do tego AI, która porządkuje tekst i odpowiada na pytania o dokument.

Dla firmy wynik jest ten sam: plik z obrazem zamienia się w tekst do edycji. Różni się jakość przy trudnym piśmie i zniszczonych skanach.

Warto zacząć od próby na jednym dokumencie. Dwie minuty testu pokazują, czy narzędzie daje wynik, który da się poprawić szybciej niż przepisać.

> Odczyt z obrazu wymaga sprawdzenia. Każda liczba i nazwisko mogą być błędne, dlatego ostatnie słowo należy do człowieka.

## Jak za darmo zamienić skan na tekst?

Dysk Google robi to bez dodatkowych narzędzi. Wystarczy otworzyć plik w Dokumentach Google.

1. Wgrać skan albo zdjęcie na Dysk Google.
2. Kliknąć plik prawym przyciskiem myszy.
3. Wybrać Otwórz w, potem Dokumenty Google.
4. Przeczytać wynik i poprawić błędy.

Pomoc Google podaje limity: pliki JPEG, PNG, GIF i wielostronicowe PDF, rozmiar do 2 MB, tekst co najmniej 10 pikseli wysokości. Polski jest na liście języków.

## Co może się nie udać przy odczycie?

Google wymienia rzeczy, które mogą nie zostać wykryte: listy, tabele, kolumny i przypisy. Zachowuje zwykle pogrubienie, kursywę i podziały wierszy.

- **Tabele.** Wynik trzeba przepisać albo poprosić AI o odtworzenie tabeli.
- **Słabe światło.** Pomoc Google zaleca równomierne oświetlenie i dobry kontrast.
- **Małe czcionki.** Tekst ma mieć co najmniej 10 pikseli wysokości.
- **Obrócony dokument.** Przed wgraniem trzeba go obrócić we właściwą stronę.

Radzę robić zdjęcia prosto z góry, przy dobrym świetle, w jak najlepszej rozdzielczości.

## Czy AI przeczyta pismo ręczne?

To zależy od pisma. Sprawdzona strona pomocy Google nie obiecuje odczytu pisma odręcznego. Mówi o popularnych czcionkach i wyraźnych obrazach.

Dlatego pismo ręczne wymaga próby na kilku własnych dokumentach. Jeśli większość tekstu wychodzi dobrze, narzędzie może pomóc. Jeśli wychodzi gorzej, szybciej będzie przepisać ręcznie.

## Jak poprawić odczytany tekst z AI?

Surowy tekst z OCR ma błędy: sklejone słowa, pomylone litery, pomieszane linie. AI pomaga je uporządkować.

```
Poniżej jest tekst odczytany ze skanu. Popraw oczywiste błędy
odczytu i podziel na akapity. Niczego nie dopisuj. Jeśli słowo
jest niepewne, zostaw je w nawiasie kwadratowym.
Liczby i nazwiska przepisz bez zmian.
Tekst: [wkleić tekst bez danych osobowych]
```

Nawiasy kwadratowe pokazują miejsca do sprawdzenia w oryginale. Liczby i nazwiska człowiek zawsze sprawdza ręcznie.

Szczególnie ważne są kwoty, daty i numery kont. Pomyłka w jednej cyfrze zmienia sens dokumentu, a odczyt z obrazu może mylić podobne znaki, na przykład zero i literę O.

## Które narzędzia sprawdzić poza Dyskiem Google?

Do dokumentów PDF i zestawień można użyć asystenta, który pracuje na pliku.

| Narzędzie | Co sprawdzono |
|---|---|
| Acrobat AI Assistant | producent wymienia 13 języków asystenta, polski nie jest wśród nich. Adobe deklaruje, że treść dokumentów klientów nie służy do trenowania modelu |
| ChatPDF | producent deklaruje, że dokumenty są domyślnie prywatne |
| Program do faktur | Fakturownia odczytuje dane z wgranych faktur kosztowych funkcją OCR, aktywowaną osobno |

Opis pierwszego narzędzia: [Acrobat AI Assistant w katalogu](/ai/acrobat-ai-assistant).

Opis drugiego narzędzia: [ChatPDF w katalogu](/ai/chatpdf).

Faktury opisuje tekst [AI do faktur](/blog/ai-do-faktur).

## Jak uporządkować archiwum zeskanowanych dokumentów?

Odczyt tekstu to dopiero początek. Skany bez nazw i opisów są równie trudne do znalezienia jak papier.

1. Nadać plikom nazwy według wzoru: data, rodzaj dokumentu, kontrahent.
2. Zapisać tekst z odczytu obok obrazu, w jednym folderze.
3. Dopisać krótki opis każdego dokumentu.
4. Raz w miesiącu sprawdzić, czy nowe skany mają nazwy i opisy.

AI pomaga w kroku trzecim.

```
Poniżej jest tekst odczytany ze skanu. Napisz opis dokumentu
w jednym zdaniu i zaproponuj nazwę pliku w formacie:
data, rodzaj dokumentu, kontrahent. Jeśli czegoś nie ma w tekście,
wpisz "brak". Tekst: [wkleić tekst bez danych osobowych]
```

Opis pomaga potem znaleźć dokument bez otwierania plików. Człowiek sprawdza, czy nazwa zgadza się z oryginałem.

## Co z danymi w skanach?

Skany umów, kadr i faktur zawierają dane osobowe i poufne warunki. Dysk Google, ChatPDF i inne narzędzia wymagają zasad.

Co wolno wgrywać do narzędzi AI, opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).

Wzór zasad dla firmy daje [regulamin korzystania z AI w pracy](/blog/regulamin-korzystania-z-ai-w-pracy).

W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik.

## Najczęstsze pytania

### Czy zdjęcie z telefonu wystarczy?

Tak, przy dobrym świetle i prostym kadrze. Pomoc Google wymaga, aby tekst miał co najmniej 10 pikseli wysokości.

### Czy odczyt zastąpi przepisywanie?

Przy czytelnych dokumentach tak, z poprawkami. Przy pismie ręcznym trzeba sprawdzić każdą ważną liczbę i nazwisko w oryginale.

### Od jakiego dokumentu zacząć próby?

Od czytelnego wydruku z prostym układem, na przykład pisma bez tabel. Gdy wynik jest dobry, można przejść do trudniejszych dokumentów. Pismo ręczne warto zostawić na koniec.

### Czy ChatPDF czyta skany?

Sprawdzone źródła tego nie opisują. Przed zakupem planu warto wgrać własny skan i obejrzeć wynik.
