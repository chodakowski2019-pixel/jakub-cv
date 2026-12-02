---
nr: 66
tytul: "Jak wyłączyć Copilota w firmie: Word, Outlook, Windows"
opis: "Jak wyłączyć Copilota w Wordzie, Outlooku i Windows: kroki dla kont osobistych, czego brakuje dla kont firmowych i co może zrobić administrator."
grupa: zasady-ai-w-firmie
fraza: copilot jak wyłączyć
data: 2026-11-30
zrodla: copilot-wylaczenie-aplikacje-2026-11-30, copilot-windows-usuniecie-2026-11-30, copilot-agent-builder-2026-11-30, copilot-chat, copilot-wymog, copilot-cena
tldr: "Przełącznik Copilota w Wordzie, Excelu i PowerPoincie istnieje tylko dla kont osobistych Microsoft, nie dla firmowych. W firmie decyduje licencja Copilot i ustawienia administratora. W Windows aplikację Copilot usuwa osobna zasada, ale tylko po spełnieniu warunków."
---

W firmie pada pytanie: jak wyłączyć Copilota, bo pracownicy nie wiedzą, co on widzi. Odpowiedź zależy od rodzaju konta. Instrukcja Microsoftu, którą znajduje się w sieci najczęściej, dotyczy kont osobistych.

Poniżej stan z oficjalnych stron Microsoft z 30 listopada 2026.

## Czy w firmie można wyłączyć Copilota przełącznikiem?

Nie tym, który opisuje Microsoft. Strona pomocy mówi, że ustawienia dotyczą tylko osób zalogowanych kontem osobistym Microsoft. Nie są dostępne dla kont firmowych i szkolnych.

> Przełączniki Copilota w Wordzie i Outlooku to ustawienia kont osobistych. Konto firmowe zarządza się inaczej.

Oto kroki dla konta osobistego, bo wielu pracowników zagląda właśnie do nich.

- **Word, Excel, PowerPoint na Windows.** Plik, Opcje, Copilot, odznaczyć Enable Copilot, uruchomić aplikację ponownie.
- **Word, Excel, PowerPoint na Mac.** Menu aplikacji, Preferences, Authoring and Proofing Tools, Copilot, odznaczyć Enable Copilot.
- **Outlook.** Przełącznik Turn on Copilot w Ustawieniach, a w aplikacjach na telefon i Mac w Quick Settings.

Odznaczenie dotyczy jednej aplikacji na jednym urządzeniu. W wersjach w przeglądarce i na telefonie Word, Excel i PowerPoint nie mają takiej opcji. W klasycznym Outlooku na Windows Microsoft nie podaje daty.

Usunięcie ikony z wstążki nie wyłącza Copilota.

## Co decyduje o Copilocie w koncie firmowym?

Przede wszystkim licencja. Dodatek Microsoft 365 Copilot wymaga subskrypcji Microsoft 365 i jest przeznaczony dla firm do 300 użytkowników. Jego cena to 18,20 € za użytkownika miesięcznie przy płatności rocznej, bez VAT.

Dostęp do agentów i ich możliwości zależy od licencji przypisanych w firmie, jak opisuje dokumentacja Microsoft.

Jest jednak Copilot Chat. Microsoft opisuje go jako dostępny bez dopłaty dla użytkowników z kontem firmowym i subskrypcją Microsoft 365.

Administrator nie wyłączy samego tworzenia agentów w Agent Builder przy włączonych agentach. Może kontrolować dostęp, udostępnianie agentów i zatwierdzanie ich publikacji.

Ceny licencji opisuje tekst [Copilot dla firm: cena](/blog/copilot-dla-firm-cena).

## Czego Microsoft nie potwierdza?

Sprawdzone strony Microsoft nie podają jednego przełącznika, który wyłącza Copilota w całej firmie. Ścieżki w panelu administratora podają głównie odpowiedzi społeczności na forum Microsoft. To nie jest dokumentacja.

Dlatego pierwszy krok to rozmowa z firmą, która obsługuje Microsoft 365. Warto poprosić o listę:

1. Kto ma przypisaną licencję Copilot.
2. Czy włączony jest Copilot Chat.
3. Czy agenci są dostępni dla pracowników.
4. Czy w sieci zablokowano aplikację Copilot.

## Jak usunąć Copilota z Windows?

Dla Windows Microsoft opisuje zasadę RemoveMicrosoftCopilotApp. Odinstalowuje ona aplikację Microsoft Copilot, ale tylko gdy spełnione są trzy warunki:

- **Dwie aplikacje.** Zainstalowane są Microsoft 365 Copilot i Microsoft Copilot.
- **Instalacja nie przez użytkownika.** Aplikacji nie zainstalował sam pracownik.
- **Brak użycia.** Aplikacja nie była uruchomiona przez 28 dni.

Użytkownik może zainstalować aplikację ponownie. Wymagana jest wersja Windows 11 24H2 lub nowsza.

Dokumentacja jest niespójna. Tabela wydań wymienia Enterprise i Education bez Pro, a opis zasady mówi o Enterprise, Professional i Education. Starsza zasada TurnOffWindowsCopilot jest przestarzała i nie dotyczy nowej aplikacji.

Zasadę wdraża osoba z uprawnieniami administratora, przez Group Policy albo narzędzie do zarządzania urządzeniami.

## Co sprawdzić w pierwszej kolejności?

Zestawienie pomaga szybko ustalić, gdzie szukać rozwiązania.

| Pytanie | Gdzie szukać |
|---|---|
| Czy Copilot jest w Wordzie? | licencje przypisane pracownikom |
| Czy działa czat Copilot? | ustawienia administratora Microsoft 365 |
| Czy aplikacja jest w Windows? | zasada RemoveMicrosoftCopilotApp |
| Czy to konto osobiste? | przełączniki w aplikacji |

Pierwsze trzy wiersze należą do administratora. Czwarty pracownik sprawdza sam.

## Co powiedzieć pracownikom?

Pracownicy powinni wiedzieć trzy rzeczy. Do czego firma używa Copilota, czego do niego nie wklejać i kogo pytać o wątpliwości.

- **Do czego.** Maile, notatki, streszczenia dokumentów.
- **Czego nie.** Danych osobowych i tajemnic firmy bez zgody.
- **Kogo pytać.** Jedna osoba z nazwiska, nie dział.

Taki komunikat uzupełnia ustawienia techniczne.

## Jak ustalić zasady, zanim Copilot zacznie przeszkadzać?

Częściej niż wyłączenie potrzebna jest zasada: kto, do czego i na jakich danych. Pierwsze polecenie przygotowuje komunikat do zespołu.

```
Napisz komunikat do pracowników firmy na 6 zdań. Treść: w firmie
korzystamy z Copilota tylko na kontach firmowych. Nie wklejamy danych
osobowych klientów ani pracowników. Wątpliwości zgłasza się do
[osoba]. Prosty język, bez żargonu.
```

Drugie polecenie porządkuje wiedzę o licencjach.

```
Przygotuj listę 8 pytań do firmy obsługującej Microsoft 365 o to,
kto w firmie ma licencję Copilot, gdzie działa Copilot Chat, czy
agenci są włączone i jak je ograniczyć. Format: tabela, kolumny:
pytanie, po co pytamy.
```

Korzystanie z narzędzi poza wiedzą firmy opisuje tekst [shadow AI w firmie](/blog/shadow-ai-w-firmie).

Gotowy wzór zasad daje [polityka AI w firmie](/blog/polityka-ai-w-firmie-wzor).

## Najczęstsze pytania

### Czy da się wyłączyć Copilota w Wordzie na koncie firmowym?

Instrukcja Microsoft dotyczy kont osobistych. Dla kont firmowych decydują licencje i ustawienia administratora.

### Czy usunięcie ikony wyłącza Copilota?

Nie. Microsoft zaznacza, że po usunięciu ikony z wstążki Copilot nadal jest dostępny innymi drogami.

### Czy zasada Windows usuwa Copilota na zawsze?

Nie. Użytkownik może zainstalować aplikację ponownie.

### Kto w firmie odpowiada za Copilota?

Zwykle administrator Microsoft 365. Zasady dla pracowników ustala właściciel firmy.
