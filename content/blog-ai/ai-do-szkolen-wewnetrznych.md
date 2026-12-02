---
nr: 103
tytul: "AI do szkoleń wewnętrznych i wdrażania nowych osób"
opis: "Jak AI pomaga przygotować szkolenie wewnętrzne i plan pierwszego miesiąca nowej osoby: instrukcje, quizy, scenki. Dwa polecenia do wklejenia."
grupa: szkolenie-ai-w-firmie
fraza: ai do tworzenia szkoleń
data: 2026-11-30
zrodla: saks-belcourt, hughes-2020, lacerenza-2017, parp-poufne, aiact-art4
tldr: "AI przygotowuje szkic szkolenia wewnętrznego: plan, instrukcję, quiz i listę zadań na pierwszy miesiąc nowej osoby. Treść sprawdza ekspert z firmy. Sam materiał nie wystarcza, bo wiedza utrwala się dopiero w pracy, przy wsparciu przełożonego."
---

AI skraca przygotowanie szkolenia wewnętrznego do szkicu, który poprawia ekspert z firmy. Dotyczy to planu, instrukcji, quizów i listy zadań dla nowej osoby.

Zwykle ta wiedza siedzi w głowach kilku pracowników. Spisanie jej trwa tygodnie, więc często nie dochodzi do skutku.

## Co AI przygotuje przy szkoleniu wewnętrznym

- **Plan szkolenia.** Cele, kolejność tematów i czas na każdy blok.
- **Instrukcja krok po kroku.** Powstaje z notatek z rozmowy z ekspertem.
- **Quiz.** Pytania sprawdzające, czy materiał został zrozumiany.
- **Scenki do ćwiczeń.** Krótkie sytuacje z pracy do przećwiczenia w parach.
- **Lista na pierwszy miesiąc.** Co nowa osoba poznaje i w którym tygodniu.
- **Wersja na jedną stronę.** Skrót do powieszenia przy stanowisku.

## Jak zamienić wiedzę eksperta w instrukcję

Najprościej zacząć od krótkiej rozmowy z osobą, która zna proces. Notatki z tej rozmowy trafiają do AI. O tym, jak je robić, mówi tekst [AI do notatek ze spotkań](/blog/ai-do-notatek-ze-spotkan).

Polecenie do wklejenia:

```
Poniżej są notatki z rozmowy z pracownikiem, który zna proces: [nazwa procesu].
Ułóż z nich instrukcję dla nowej osoby. Podziel ją na numerowane kroki.
Przy każdym kroku napisz, jak sprawdzić, że został wykonany dobrze.
Jeśli w notatkach czegoś brakuje, wypisz pytania do eksperta.
Notatki: [wkleić notatki bez danych osobowych]
```

Najcenniejsze są pytania zwrotne. Pokazują luki, o których ekspert przestał myśleć.

## Jak ułożyć plan pierwszego miesiąca nowej osoby

Plan ma odpowiadać na jedno pytanie: czego ta osoba uczy się w tym tygodniu. Bez planu nowa osoba chłonie wszystko naraz i niewiele zostaje.

| Tydzień | Cel | Kto prowadzi |
|---|---|---|
| 1 | Poznanie ludzi, narzędzi i zasad | Przełożony |
| 2 | Pierwszy proces pod okiem opiekuna | Opiekun |
| 3 | Ten sam proces samodzielnie | Nowa osoba |
| 4 | Rozmowa podsumowująca i kolejne zadania | Przełożony |

AI zamienia taką tabelę w gotową listę zadań z terminami. Wystarczy opisać stanowisko i najważniejsze procesy.

```
Stanowisko: [nazwa]. Najważniejsze procesy: [lista 3 procesów].
Ułóż plan pierwszych czterech tygodni w tabeli.
Kolumny: tydzień, czego się uczy, kto prowadzi, jak sprawdzić postęp.
Zaproponuj też trzy pytania do rozmowy na koniec miesiąca.
```

## Scenki do ćwiczeń zamiast wykładu

Najlepiej utrwala się to, co zostało przećwiczone. Scenka trwa kilka minut. Dwie osoby odgrywają trudną sytuację, trzecia obserwuje.

AI proponuje takie sytuacje na podstawie instrukcji. Przykłady: reklamacja z błędnym opisem, prośba o nietypowy termin, pomyłka w dokumencie. Ekspert wybiera te, które naprawdę się zdarzają.

Po scence osoby omawiają, co poszło dobrze, a co warto zmienić. Ta rozmowa uczy więcej niż samo czytanie instrukcji. Do przygotowania scenek wystarczy zwykły czat z AI, bez dodatkowych licencji.

## Jak sprawdzić, czy ktoś się nauczył

Dobry quiz pyta o sytuacje, a nie o definicje. Takie pytania wymagają zastosowania wiedzy.

```
Na podstawie instrukcji poniżej napisz 8 pytań sprawdzających.
Połowa ma opisywać sytuację z pracy i pytać, co zrobić.
Pod każdym pytaniem podaj poprawną odpowiedź i jedno zdanie uzasadnienia.
Instrukcja: [wkleić instrukcję]
```

## Dlaczego sam materiał nie wystarcza

Badania szkoleń pokazują, że nauka szybko znika. Według specjalistów ds. szkoleń ze 150 organizacji materiał ze szkolenia stosuje w pracy 62% pracowników od razu, 44% po 6 miesiącach i 34% po roku.

Metaanaliza 335 prób wskazuje, co pomaga. Lepiej działają szkolenia z analizą potrzeb, praktyką i informacją zwrotną. Z utrzymaniem efektów najsilniej wiązało się wsparcie współpracowników i przełożonego.

> AI przyspiesza przygotowanie materiału. Nie zastępuje praktyki i rozmowy z przełożonym.

Dlatego plan pierwszego miesiąca warto zakończyć krótką rozmową: co było jasne, a co nie.

## Czego AI nie robi za firmę

- **Nie zna procedur.** Zna tylko to, co zostało wklejone.
- **Może dopisać krok, którego nie ma.** Każdy szkic czyta ekspert.
- **Nie zna wymogów prawnych.** Szkolenia nakazane przepisami mają własne zasady, które sprawdza osoba odpowiedzialna za dany obszar.

Do instrukcji nie wkleja się też danych klientów ani pracowników. PARP ostrzega, że pracownicy często nieświadomie wpisują do publicznych narzędzi AI poufne informacje o klientach, umowach i finansach.

## A szkolenie z samej obsługi AI

To osobny temat. Artykuł 4 AI Act mówi o środkach wspierających kompetencje w zakresie AI.

Przepis nie wymaga określonego poziomu wiedzy od każdej osoby. Szczegóły opisuje tekst [Czy szkolenie z AI jest obowiązkowe](/blog/czy-szkolenie-z-ai-jest-obowiazkowe).

Jak wygląda dzień takiego szkolenia, pokazuje [program szkolenia AI dla pracowników](/blog/szkolenie-ai-dla-pracownikow). Sam układam go z czterech bloków pracy na zadaniach z firmy.

## Najczęstsze pytania

### Czy AI może samo napisać szkolenie?

Napisze szkic. Treść musi sprawdzić osoba, która zna proces. Bez tego w instrukcji mogą trafić się kroki, których firma nie stosuje.

### Od czego zacząć szkolenie wewnętrzne?

Od jednego procesu, który najczęściej sprawia kłopot nowym osobom. Lepiej opisać go dobrze niż trzy słabo.

### Jak często aktualizować instrukcje?

Przy każdej zmianie procesu. AI pomaga porównać starą wersję z nową i wskazać różnice do poprawy.

### Czy do AI można wkleić dane klientów?

Nie ma takiej potrzeby. Do instrukcji wystarczą opisy kroków i wymyślone przykłady. Zasady dla zespołu zawiera [regulamin korzystania z AI](/blog/regulamin-korzystania-z-ai-w-pracy).
