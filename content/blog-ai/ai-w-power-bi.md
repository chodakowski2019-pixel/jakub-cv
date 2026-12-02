---
nr: 106
tytul: "AI w Power BI: raporty z opisu słownego"
opis: "Co potrafi Copilot w Power BI, jakiej licencji wymaga i jak z AI pracować bez niego. Polecenia do wklejenia i sposób sprawdzania wyników."
grupa: ai-w-pracy-biura
fraza: ai do power bi
data: 2026-11-30
zrodla: powerbi-copilot-wymagania-2026-11-30, hbs-bcg-granica, excel-ograniczenia, parp-poufne
tldr: "Copilot w Power BI tworzy strony raportu i odpowiada na pytania o dane, ale wymaga płatnej pojemności Fabric od F2 albo Premium od P1. Sama licencja Pro nie wystarcza. Bez niego pomaga zwykły czat: pisze i wyjaśnia miary."
---

Copilot w Power BI potrafi stworzyć stronę raportu z opisu słownego. Wymaga jednak płatnej pojemności, a sama licencja Power BI Pro nie wystarcza.

Dlatego wiele małych firm go nie ma. Pomoc z AI jest wtedy dostępna inną drogą: przez zwykły czat.

## Co potrafi Copilot w Power BI

Microsoft opisuje kilka zadań. Część dotyczy osób przeglądających raporty, część osób, które je budują.

- **Pytania o dane.** Odpowiedź na pytanie zadane zwykłym zdaniem.
- **Podsumowanie raportu.** Krótki opis najważniejszych wniosków.
- **Tworzenie raportu.** Strona raportu powstaje z opisu słownego.
- **Zapytania DAX.** Copilot pisze wzory, czyli język formuł Power BI.
- **Opisy miar.** Gotowe wyjaśnienia, co liczy dana miara.

DAX jest dla większości osób trudny. Dlatego tu pomoc AI bywa najcenniejsza.

## Czego wymaga Copilot w Power BI

Wymagania są wyższe niż w innych narzędziach Microsoftu. Według dokumentacji Microsoft Learn, zaktualizowanej 20 listopada 2026 roku, potrzebna jest płatna pojemność Fabric od F2 wzwyż albo Power BI Premium od P1 wzwyż.

| Wymaganie | Co mówi dokumentacja |
|---|---|
| Pojemność | Fabric F2 lub wyższa, albo Premium P1 lub wyższa |
| Pojemności próbne | Nie są obsługiwane |
| Licencja Pro lub PPU | Sama nie wystarcza |
| Ustawienie administratora | Administrator może wyłączyć Copilota |
| Język | Użycie w językach innych niż angielski nie jest oficjalnie wspierane |

Ostatni wiersz ma znaczenie dla polskich firm. Polskie polecenia czasem działają, ale producent tego nie obiecuje.

## Jak pracować z AI bez Copilota

Do pracy z Power BI wystarczy zwykły czat: ChatGPT, Gemini lub Claude. Opis kolumn i miar wkleja się do polecenia. Gotową miarę wkleja się do Power BI ręcznie.

To ten sam sposób, który opisuje tekst [AI w Excelu](/blog/ai-w-excelu). Zaletą jest to, że do czatu nie trafiają prawdziwe dane.

Taki sposób działa w każdej firmie, także bez dodatkowych licencji. Wygodniej jest z Copilotem, ale to wymaga pojemności i zgody administratora.

Pierwsze polecenie pisze miarę.

```
Mam w Power BI tabelę Zamowienia z kolumnami: Data, Dzial, Kwota.
Napisz miarę DAX, która policzy sumę kwot od początku roku.
Wyjaśnij prostym językiem, jak działa.
Podaj jeden przypadek, w którym wynik może być błędny.
```

Drugie wyjaśnia cudzą miarę.

```
Wyjaśnij tę miarę DAX krok po kroku, prostym językiem.
Napisz, co liczy i jakie dane muszą być w tabeli.
Miara: [wkleić miarę]
```

Trzecie pomaga zaplanować raport.

```
Firma potrzebuje raportu o [temat]. Odbiorca: [rola].
Zaproponuj układ jednej strony: 4 wskaźniki i 2 wykresy.
Przy każdym elemencie napisz, jaką decyzję wspiera.
```

## Jak opisać dane dla AI

Czat nie widzi raportu. Widzi tylko to, co zostało opisane. Dobry opis ma pięć części:

- **Nazwy tabel.** Na przykład Zamowienia, Klienci, Produkty.
- **Kolumny.** Nazwa i znaczenie każdej, w jednym zdaniu.
- **Połączenia.** Która kolumna łączy jedną tabelę z drugą.
- **Przykład.** Dwa wymyślone wiersze, bez prawdziwych danych.
- **Cel.** Jaką liczbę lub wykres ma pokazać raport.

Im dokładniejszy opis, tym mniej poprawek w miarach. Najczęstszy błąd to pominięcie połączeń między tabelami.

## Dlaczego dane muszą być uporządkowane

Microsoft zastrzega, że bez przygotowania modelu danych Copilot może błędnie zinterpretować dane i zwrócić ogólne albo niedokładne wyniki. Dotyczy to też czatu bez Copilota.

Najczęstsze kłopoty to niejasne nazwy kolumn i brak opisów. Kolumna „K1” nic nie mówi ani człowiekowi, ani AI.

> AI lepiej rozumie dane, gdy kolumny mają zrozumiałe nazwy. Porządek w danych pomaga też ludziom.

## Jak sprawdzić wynik z AI

Wynik wygląda poprawnie także wtedy, gdy liczy coś innego. W badaniu Harvard Business School i BCG osoby korzystające z AI o 19% rzadziej dochodziły do poprawnego rozwiązania w zadaniu spoza możliwości AI.

Producent Copilota w Excelu każe weryfikować wyniki i odradza opieranie na nim decyzji finansowych. To samo warto stosować w Power BI.

Prosta kontrola:

1. Policzyć sumę ręcznie dla jednego miesiąca.
2. Porównać z wartością w raporcie.
3. Sprawdzić miesiąc z pustymi danymi.

## Jakich danych nie wklejać

Raporty często pokazują płace, marże i dane klientów. PARP ostrzega, że pracownicy często nieświadomie wpisują do publicznych narzędzi AI poufne informacje o klientach, umowach i finansach.

Do polecenia wystarczy opis tabeli i dwa wymyślone wiersze. Zasady dla zespołu opisuje [polityka AI w firmie](/blog/polityka-ai-w-firmie-wzor).

Cennik innego produktu, czyli Copilota w pakiecie biurowym Microsoftu, opisuje tekst [Copilot dla firm: cena](/blog/copilot-dla-firm-cena).

## Najczęstsze pytania

### Czy Copilot w Power BI wymaga osobnej licencji Copilot?

Dokumentacja mówi o pojemności: Fabric od F2 albo Premium od P1. Sama licencja Pro lub Premium na użytkownika nie wystarcza.

### Czy bez Copilota można używać AI w Power BI?

Tak. Czat pisze miary DAX, wyjaśnia cudze i podpowiada układ raportu. Wynik trzeba wkleić i sprawdzić ręcznie.

### Czy Copilot rozumie polskie polecenia?

Microsoft nie wspiera oficjalnie użycia w językach innych niż angielski. Polskie polecenia mogą działać, ale producent tego nie obiecuje.

### Czy AI zastąpi osobę od raportów?

Nie. Przyspiesza pisanie miar. Znajomość firmy i ocena, co raport ma pokazać, zostają po stronie człowieka.
