---
nr: 81
tytul: "AI do tworzenia umów: co wolno, a czego nie"
opis: "Co AI zrobi przy umowie: szkic, wyjaśnienie klauzul, lista pytań do prawnika. Czego nie wklejać i kiedy potrzebny jest prawnik. Stan na 30.11.2026."
grupa: zasady-ai-w-firmie
fraza: ai do tworzenia umów
data: 2026-11-30
zrodla: kc-art-66-2026-11-30, gemini-bledy-2026-11-30, excel-ograniczenia, rodo-28, uodo-msp, uznk-11, parp-poufne, hbs-bcg-granica
tldr: "AI przygotuje szkic umowy, wyjaśni klauzule prostym językiem i ułoży pytania do prawnika. Nie zastąpi prawnika przy umowie o dużej wartości. Do czatu nie wolno wklejać danych osobowych ani tajemnic firmy bez umowy z dostawcą."
---

AI przygotuje szkic umowy i wyjaśni klauzule prostym językiem, ale nie zastąpi prawnika. Do czatu nie wkleja się danych osobowych ani tajemnic firmy bez umowy z dostawcą.

Kontrahent przysłał umowę na dziesięć stron. Termin podpisu mija jutro, a prawnik jest na urlopie.

## Co AI zrobi przy umowie

AI dobrze radzi sobie z tekstem, który już istnieje. Przy umowach pomaga w czterech sprawach:

- **Szkic układu.** Lista rozdziałów, jakie ma zwykle umowa o świadczenie usług.
- **Wyjaśnienie klauzuli.** Trudny zapis przełożony na prosty język.
- **Lista pytań.** Co ustalić z drugą stroną i co zapytać prawnika.
- **Porównanie wersji.** Zmiany między dwiema wersjami tekstu.

> AI przygotowuje do rozmowy z prawnikiem. Rozmowy nie zastępuje.

## Czego AI nie zrobi za firmę

Producenci mówią o tym wprost. Google ostrzega, że funkcje Gemini mogą podawać nieprawidłowe informacje i nie służą do porad prawnych. Microsoft odradza opieranie decyzji prawnych i finansowych na wynikach Copilota w Excelu i każe je weryfikować.

Badanie Harvard Business School i BCG pokazało, że przy zadaniu spoza możliwości AI osoby z AI rzadziej dochodziły do poprawnego rozwiązania. Różnica wyniosła 19%. Umowa z nietypowym zapisem to właśnie takie zadanie.

## Kiedy tekst staje się umową

Prawo opisuje to prosto. Według art. 66 Kodeksu cywilnego oświadczenie woli zawarcia umowy jest ofertą, jeśli określa istotne postanowienia umowy.

Wynika z tego jedna rzecz. Wiadomość z szablonem, który zawiera istotne postanowienia, może być ofertą. Dlatego szkic z czatu nie powinien wychodzić do kontrahenta bez sprawdzenia.

## Jakich danych nie wklejać do czatu

Do czatu nie wkleja się danych osobowych, numerów kont ani nazw stron, jeśli firma nie ma umowy z dostawcą narzędzia. UODO opisuje to dla firm tak: przed użyciem AI na danych klientów lub pracowników trzeba mieć umowę z dostawcą i podstawę przetwarzania.

RODO wymaga umowy powierzenia, gdy dostawca przetwarza dane w imieniu firmy. PARP ostrzega, że pracownicy często nieświadomie wpisują do publicznych narzędzi AI poufne informacje o klientach, umowach i finansach.

Tajemnica przedsiębiorstwa chroni informacje tylko wtedy, gdy firma z należytą starannością dba o ich poufność. Wklejenie ich do publicznego narzędzia może osłabić tę ochronę.

## Jak zamienić dane na wzór

Zamiast prawdziwych danych w czacie lądują oznaczenia. Zamiast nazwy firmy: „Strona A”. Zamiast kwoty: „[kwota]”.

Prawdziwe dane wpisuje się dopiero w pliku na własnym komputerze. Szczegółowe zasady są w tekście [ChatGPT a RODO: jakich danych nie wklejać](/blog/chatgpt-a-rodo-dane-klientow).

## Polecenia do wklejenia

Pierwsze polecenie wyjaśnia klauzulę. Dane stron zastępuje się oznaczeniami.

```
Wyjaśnij prostym językiem poniższy zapis z umowy.
Napisz, co oznacza dla firmy A, jakie ryzyka widzisz
i jakie 3 pytania zadać prawnikowi.
Nie zmieniaj treści zapisu.
Zapis: [wkleić klauzulę bez nazw i kwot]
```

Drugie przygotowuje listę ustaleń przed rozmową.

```
Przygotuj listę rzeczy, które trzeba ustalić przed podpisaniem
umowy o świadczenie usług: zakres, termin, odbiór prac,
odpowiedzialność, poufność, rozwiązanie umowy.
Do każdej pozycji dodaj jedno pytanie do drugiej strony.
```

## Które dokumenty zostawić prawnikowi

Podział zależy od wartości i skutków. Im większe skutki, tym mniej miejsca na samodzielny szkic.

| Dokument | AI | Prawnik |
|---|---|---|
| Notatka z ustaleń przed umową | Szkic i porządek | Zwykle zbędny |
| Umowa o poufności | Układ i wyjaśnienie zapisów | Sprawdza przed podpisem |
| Umowa z dużym klientem | Lista pytań i ryzyk | Pisze lub zatwierdza |
| Umowa powierzenia danych | Tylko wyjaśnienie pojęć | Pisze lub zatwierdza |

Tabela to wskazówka, a nie przepis. Granicę wyznacza wartość umowy i skutki błędu dla firmy.

## Jakie pytania zadać prawnikowi po pracy z AI

Dobrze przygotowana rozmowa jest krótsza. AI pomaga ułożyć pytania, a prawnik odpowiada na te, od których zależy podpis.

- **Zakres.** Czy umowa opisuje to, co strony naprawdę ustaliły.
- **Odpowiedzialność.** Do jakiej kwoty odpowiada każda ze stron.
- **Rozwiązanie.** Kiedy i jak można wyjść z umowy.
- **Poufność.** Jakie informacje obejmuje i jak długo.

## Jak sprawdzić wynik

Szkic z AI to materiał do pracy, nie dokument do podpisu. Warto przejść cztery kroki:

1. Porównać każdy zapis z celem firmy.
2. Sprawdzić terminy, kwoty i nazwy.
3. Zaznaczyć zapisy, których nikt w firmie nie rozumie.
4. Przekazać te zapisy prawnikowi.

Zasady dla całej firmy ułatwia spisać [regulamin korzystania z AI w pracy](/blog/regulamin-korzystania-z-ai-w-pracy).

Codzienne teksty, które AI pomaga pisać, opisuje [AI do pisania maili](/blog/ai-do-pisania-maili).

Wzór wymaga dopasowania do firmy. W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik.

## Najczęstsze pytania

### Czy umowa napisana przez AI jest ważna?

Ważność zależy od treści i zgody stron, a nie od tego, kto napisał szkic. Przy większej wartości umowę sprawdza prawnik.

### Czy można wkleić umowę do ChatGPT?

Bez danych osobowych, nazw stron i kwot tak. Z danymi firma potrzebuje umowy z dostawcą i podstawy przetwarzania.

### Czy AI znajdzie ryzykowne zapisy?

Wskaże część z nich i ułoży pytania. Nie zna jednak sytuacji firmy, więc nic nie wyklucza.

### Który model jest najlepszy do umów?

Żaden nie zastępuje prawnika. Ważniejsze od modelu są plan firmowy i zasada, że dane stron nie trafiają do czatu.
