---
nr: 108
tytul: "AI do kosztorysów: co policzy, a co sprawdzi człowiek"
opis: "Gdzie AI pomaga przy kosztorysie w firmie budowlanej, a gdzie nie wolno jej ufać: zakres robót, oferty podwykonawców, opisy. Polecenia do wklejenia."
grupa: ai-w-pracy-biura
fraza: ai do kosztorysowania
data: 2026-11-30
zrodla: piib-starannosc, gus-2025-budownictwo, hbs-bcg-granica, excel-ograniczenia
tldr: "AI nie powinna wyliczać cen ani ilości do kosztorysu. Pomaga w tym, co dookoła liczb: sprawdza kompletność opisu robót, porównuje oferty podwykonawców, pisze opisy i zapytania. Liczby i ostateczny kosztorys zostają przy kosztorysancie."
---

Kosztorys liczy kosztorysant, a nie AI. Sztuczna inteligencja pomaga w tym, co dzieje się dookoła liczb: w opisach, zapytaniach i porównaniach ofert.

Powód jest prosty. Błąd w jednej pozycji kosztorysu kosztuje pieniądze. Błąd w szkicu maila kosztuje chwilę poprawiania.

## Czego AI w kosztorysie nie robi dobrze

Są trzy zadania, których AI nie warto powierzać.

- **Ceny jednostkowe.** Z pamięci bywają nieaktualne, a stawek podwykonawców AI nie zna.
- **Obmiar z rysunków.** Ilości powinien odczytać człowiek, który zna projekt.
- **Ostateczne liczby.** Wynik musi być sprawdzalny krok po kroku.

Microsoft zastrzega, że Copilot w Excelu może popełniać błędy. Odradza opieranie na nim decyzji finansowych i każe weryfikować wyniki. Ta zasada dotyczy każdego narzędzia AI.

## Gdzie AI pomaga w pracy kosztorysanta

Pomoc dotyczy dokumentów wokół kosztorysu.

- **Opis zakresu robót.** Z notatek ze spotkania powstaje opis prostym językiem.
- **Lista pytań do inwestora.** Czego brakuje w zakresie, zanim ruszy wycena.
- **Zapytanie ofertowe.** Jedna wersja dla kilku podwykonawców.
- **Porównanie ofert.** Tabela z pozycjami i różnicami zakresu.
- **Wyjaśnienie pozycji.** Opis dla klienta, co oznacza dana pozycja.
- **Formuły w arkuszu.** Pomoc przy sumach i zestawieniach.

## Polecenia do wklejenia

Pierwsze polecenie szuka luk w opisie robót.

```
Poniżej jest opis zakresu robót. Wypisz pytania, na które trzeba
odpowiedzieć przed wyceną: co jest wliczone, co wyłączone, kto dostarcza materiał.
Nie zgaduj cen ani ilości. Wypisz tylko pytania.
Opis: [wkleić opis bez danych klienta]
```

Drugie porównuje dwie oferty.

```
Poniżej są dwie oferty podwykonawców na te same roboty.
Zestaw je w tabeli: pozycja, oferta A, oferta B.
Zaznacz pozycje, które występują tylko w jednej ofercie.
Zaznacz różnice w opisie zakresu. Niczego nie przeliczaj.
Oferta A: [wkleić]. Oferta B: [wkleić]
```

Trzecie tłumaczy pozycje klientowi.

```
Wyjaśnij prostym językiem, bez żargonu, czym jest pozycja kosztorysu:
[wkleić nazwę i opis pozycji]. Napisz 3 zdania dla inwestora, który nie zna budowlanki.
```

## Jak opisać zakres robót, żeby AI pomogła

Dobry opis zakresu to połowa wyceny. AI sprawdza go szybciej niż człowiek, ale pod warunkiem, że opis jest kompletny.

Opis ma pięć części:

- **Obiekt.** Rodzaj budynku i miejsce robót.
- **Zakres.** Co dokładnie jest do wykonania.
- **Wyłączenia.** Czego wykonawca nie robi.
- **Materiały.** Kto je dostarcza i jakiej klasy.
- **Terminy.** Początek, koniec i etapy.

Wyłączenia łatwo pominąć, a od nich zależy rozliczenie.

## Dlaczego porównanie ofert jest dobrym zadaniem

Porównanie ofert to praca z tekstem, a nie z cenami. Często różnice kryją się w opisach: co jest wliczone, a co dopisane drobnym drukiem.

AI szybko widzi, że jedna oferta pomija pozycję, którą ma druga. Ustala to na podstawie tekstu, nie przez wycenę.

> AI dobrze znajduje różnice w opisach. Wartość pozycji ocenia człowiek.

Sumy w tabeli i tak liczy arkusz. Jak pracować z formułami, opisuje tekst [AI w Excelu](/blog/ai-w-excelu).

## Zapytanie ofertowe w kilku wersjach

Jedno zapytanie często trzeba wysłać do kilku firm. Każda zajmuje się czym innym, więc zakres różni się szczegółami.

AI przygotowuje wersje na podstawie jednego opisu. Człowiek sprawdza, czy w każdej wersji zakres, termin i warunki są takie same. Inaczej oferty trudno porównać, a spór o zakres wraca przy rozliczeniu.

## Jak sprawdzić wynik

W badaniu Harvard Business School i BCG osoby korzystające z AI o 19% rzadziej dochodziły do poprawnego rozwiązania w zadaniu spoza możliwości AI. Gładka odpowiedź nie oznacza poprawnej.

Dla kosztorysu oznacza to prostą zasadę:

1. Każdą liczbę przepisać z dokumentu, a nie z odpowiedzi AI.
2. Każdą pozycję z tabeli porównawczej sprawdzić w ofercie.
3. Wyniki zapisać razem z datą i narzędziem.

Raport Polskiej Izby Inżynierów Budownictwa wskazuje podobne zasady. Wyniki z narzędzi AI trzeba krytycznie ocenić i zweryfikować, a sposób użycia danych i narzędzi udokumentować.

## Ile firm budowlanych używa AI

Mało. W 2025 roku z AI korzystało 2,6% polskich firm budowlanych. To najmniej ze wszystkich badanych sekcji.

Nie oznacza to, że narzędzie jest niedostępne. Do opisów, zapytań i porównań wystarcza zwykły czat. Szerszy obraz pracy biura firmy budowlanej daje tekst [AI w firmie budowlanej](/blog/ai-w-firmie-budowlanej).

## Jakich danych nie wklejać

Oferty i kosztorysy zawierają stawki, marże i dane klientów. Lepiej usunąć nazwy inwestorów i podwykonawców przed wklejeniem. Wystarczą oznaczenia: inwestor, firma A, firma B.

Zasady dla zespołu zawiera [regulamin korzystania z AI w pracy](/blog/regulamin-korzystania-z-ai-w-pracy).

## Najczęstsze pytania

### Czy AI może zrobić kosztorys?

Może napisać szkic opisu i listę pozycji do sprawdzenia. Ceny i ilości ustala kosztorysant. Gotowy kosztorys wymaga kontroli człowieka.

### Czy AI zastąpi kosztorysanta?

Nie. Pomaga w dokumentach, ale odpowiedzialność za liczby zostaje po stronie osoby, która kosztorys podpisuje.

### Czy są programy AI do kosztorysów?

Takie programy istnieją. Ich dokładność warto sprawdzić na własnych, zamkniętych kosztorysach. Wynik programu porównuje się z wyceną sprawdzoną przez człowieka.

### Od czego zacząć?

Od porównania dwóch ofert podwykonawców. To zadanie ma niskie ryzyko i od razu pokazuje, jak AI czyta dokumenty. Wynik warto potem sprawdzić z osobą, która zna te roboty.
