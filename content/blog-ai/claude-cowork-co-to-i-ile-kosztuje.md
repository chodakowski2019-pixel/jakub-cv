---
nr: 58
tytul: "Claude Cowork: co to jest i ile kosztuje"
opis: "Claude Cowork to agent AI do zadań na plikach. Jakie plany go mają, ile kosztuje Team, jak chronione są pliki i czego brakuje. Stan: 30.11.2026."
grupa: narzedzia-ai-dla-firm
fraza: claude cowork
data: 2026-11-30
zrodla: cowork-plany-2026-11-30, cowork-wymagania-2026-11-30, cowork-bezpieczenstwo-2026-11-30, claude-team-cowork-2026-11-30, claude-pro, claude-bez-treningu
tldr: "Claude Cowork to agent Anthropic do zadań wieloetapowych na plikach, bez programowania. Działa w płatnych planach Claude. W planie Team kosztuje od 20 USD za osobę miesięcznie przy płatności rocznej. Pracuje tylko w folderach, które użytkownik podłączy."
---

Zwykły czat odpowiada na pytanie. Agent wykonuje zadanie z kilku kroków: czyta pliki, układa wynik i zapisuje go w folderze. Claude Cowork to taki agent od Anthropic, twórcy Claude.

Poniżej opis z dokumentacji producenta z 30 listopada 2026.

## Co to jest Claude Cowork?

Cowork przenosi sposób pracy narzędzia Claude Code na zadania bez programowania. Claude Code to wersja Claude dla programistów, uruchamiana w terminalu. W Cowork terminal nie jest potrzebny.

Zadanie opisuje się słowami. Agent wykonuje je krok po kroku i pokazuje wynik. Sesje działają w chmurze i synchronizują się między komputerem, przeglądarką i telefonem.

> Cowork to agent do zadań wieloetapowych na plikach, nie okno rozmowy.

Przykłady zadań biurowych: uporządkowanie folderu z umowami w tabelę, zebranie notatek ze spotkań w jeden raport, sprawdzenie, których dokumentów brakuje.

## Czym Cowork różni się od zwykłego czatu Claude?

Różnica dotyczy sposobu pracy, nie samego modelu.

- **Czat.** Odpowiada na pytanie i czeka na kolejne.
- **Cowork.** Dostaje zadanie, planuje kroki i wykonuje je jeden po drugim.
- **Pliki.** Cowork pracuje na plikach z podłączonych folderów.
- **Zgoda.** Przed trwałym usunięciem plików agent pyta o zgodę.

Z tego wynika inne zużycie. Zadanie z wielu kroków kosztuje więcej limitu niż krótkie pytanie. Przy planie Pro warto liczyć się z tym, że kilka dużych zadań potrafi wykorzystać limit szybciej niż zwykłe rozmowy.

## W jakich planach działa Cowork?

Cowork działa tylko w planach płatnych. Strona pomocy wymienia Pro, Max, Ultra, Team i Enterprise. Strona cennika wymienia Cowork wprost przy planie Team, a przy Pro i Max go nie wspomina.

Wersja w aplikacji Claude Desktop (macOS, Windows, Linux) ma status beta. Wersja w przeglądarce i na telefonie działa w Pro, Max, Ultra i Team. W Enterprise wymaga włączenia przez właściciela konta.

## Ile kosztuje Claude Cowork?

Osobnej ceny za Cowork nie ma. Wchodzi w cenę planu.

| Plan | Cena | Uwagi |
|---|---|---|
| Pro | 20 USD miesięcznie | jedna osoba |
| Team, miejsce standardowe | 20 USD przy płatności rocznej, 25 USD miesięcznie | Cowork wymieniony w funkcjach |
| Team, miejsce Premium | 100 USD i 125 USD | większy limit użycia |
| Enterprise | 20 USD za miejsce plus podatek | minimum 20 miejsc, zużycie osobno |

W Enterprise zużycie rozlicza się osobno według stawek API. Zadania wieloetapowe zużywają więcej limitu niż krótkie pytania. Pełny cennik opisuje tekst [Claude dla firm: cennik](/blog/claude-dla-firm-cennik).

## Jak Cowork chroni pliki?

Cowork pracuje w izolowanym środowisku na serwerach Anthropic. Czyta i zapisuje pliki tylko w folderach, które użytkownik podłączy. Przed trwałym usunięciem plików prosi o zgodę.

Są trzy tryby uprawnień:

- **Manual.** Agent pyta o zgodę na akcje.
- **Auto.** Automatyczna kontrola bezpieczeństwa decyduje o akcjach.
- **Skip.** Agent działa bez kontroli.

Producent radzi używać trybu Skip tylko wtedy, gdy zaufanie do każdej akcji jest pełne. Zaznacza też, że Cowork ma szczególne ryzyka przez dostęp do internetu. Izolacja chroni komputer, ale nie zmienia tego, co agent może przeczytać w podłączonych folderach.

Usunięte zadania znikają z pamięci serwerów w ciągu 30 dni. Anthropic deklaruje też, że w produktach komercyjnych domyślnie nie trenuje modeli na danych klientów.

## Kiedy Cowork się nie sprawdzi?

Cowork nie pasuje do zadań, w których wynik trzeba oddać bez sprawdzenia. Nie pasuje też tam, gdzie nie ma stałego internetu, bo sesja działa w chmurze.

Słabym wyborem są także dokumenty, których nie wolno wysyłać na zewnętrzne serwery. Wtedy pierwszym krokiem jest zasada firmy, a nie narzędzie. Wzór takiej zasady daje [polityka AI w firmie](/blog/polityka-ai-w-firmie-wzor).

## Jakie są ograniczenia?

Ograniczenia opisane przez producenta:

- **Aplikacja musi działać.** Dostęp do lokalnych plików, przeglądarki i komputera wymaga otwartej aplikacji Claude Desktop.
- **Internet musi być aktywny.** Sesja działa w chmurze.
- **Brak udostępniania sesji.** Można udostępnić pojedynczy wynik, nie całą sesję.
- **Beta.** Aplikacja jest w wersji testowej.

W firmie warto zacząć od folderu z kopiami nieistotnych plików. Dokumenty z danymi osobowymi wymagają decyzji inspektora ochrony danych albo prawnika. Zasady opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).

## Jak sprawdzić Cowork w 30 minut?

Wystarczy jedno zadanie na kopii folderu. Pierwsze polecenie pokazuje, jak agent planuje pracę.

```
Zadanie: w podłączonym folderze są notatki ze spotkań z ostatniego
miesiąca. Najpierw pokaż plan w 5 krokach. Niczego nie usuwaj
i nie zmieniaj oryginałów. Wynik zapisz jako nowy plik: tabela z
kolumnami data, temat, ustalenia, osoba, termin.
```

Drugie polecenie sprawdza wynik.

```
Porównaj tabelę z notatkami źródłowymi. Wypisz każde ustalenie,
którego w notatkach nie ma, oraz każde pominięte. Nie poprawiaj, tylko
wskaż.
```

Porównanie z innym narzędziem tej klasy daje tekst [ChatGPT czy Claude dla firmy](/blog/chatgpt-czy-claude-dla-firmy).

## Najczęstsze pytania

### Czy Cowork jest darmowy?

Nie. Działa tylko w płatnych planach Claude.

### Czy Cowork zastąpi pracownika?

Producent opisuje go jako agenta do zadań wieloetapowych. Wynik wymaga sprawdzenia przez człowieka.

### Czy Cowork widzi cały komputer?

Nie. Czyta i zapisuje pliki tylko w podłączonych folderach.

### Czy Cowork działa w Polsce?

Strony producenta nie opisują ograniczeń regionalnych. Dostępność warto sprawdzić przy zakupie planu.
