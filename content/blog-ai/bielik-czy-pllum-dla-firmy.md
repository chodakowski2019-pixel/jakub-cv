---
nr: 39
tytul: "Bielik czy PLLuM: polskie AI w firmie"
opis: "Bielik czy PLLuM w firmie: kto je tworzy, jaka licencja, czy wolno używać komercyjnie, gdzie trafiają dane i jak sprawdzić oba na polskich tekstach."
grupa: narzedzia-ai-dla-firm
fraza: pllum vs bielik
data: 2026-11-30
zrodla: bielik-2026-11-30, pllum-2026-11-30, uodo-msp, uodo-trening, chatgpt-business-2026-11-30
tldr: "Bielik i PLLuM to polskie modele językowe, nie gotowe plany dla firm. Bielik ma licencję Apache 2.0, która pozwala na zastosowania komercyjne. PLLuM ma wersje komercyjne i naukowe tylko do użytku niekomercyjnego. Przed użyciem w firmie trzeba sprawdzić licencję konkretnej wersji."
---

Bielik i PLLuM to polskie modele językowe, nie gotowe plany dla firm. Bielik ma licencję Apache 2.0, PLLuM ma wersje komercyjne i naukowe.

Przed użyciem w firmie trzeba sprawdzić licencję konkretnej wersji.

## Bielik czy PLLuM: co to jest

Oba to modele językowe dostrojone do języka polskiego. Nie są gotowymi planami z cennikiem, jak ChatGPT Business. To rodziny modeli, które ktoś musi udostępnić albo uruchomić.

> Model językowy to silnik. Firma potrzebuje jeszcze aplikacji, w której zespół z niego korzysta.

## Kto tworzy Bielika

Bielika rozwija Fundacja SpeakLeash z partnerami z nauki i techniki. Strona projektu opisuje go jako rodzinę otwartych modeli, od 1,5B do flagowego 11B.

Licencja Apache 2.0 pozwala na zastosowania komercyjne bez opłat licencyjnych. Modele można uruchomić na własnym sprzęcie. Publiczny czat jest pod adresem chat.bielik.ai.

## Kto tworzy PLLuM

PLLuM zaprezentowało Ministerstwo Cyfryzacji 24 lutego 2025 roku. Tworzy go konsorcjum pod kierownictwem Politechniki Wrocławskiej. Ministerstwo jest właścicielem wszystkich wyników.

Rodzina obejmuje modele od 8 do 70 mld parametrów. Są dostępne przez pllum.clarin-pl.eu i w serwisie Hugging Face.

## Czy wolno ich używać w firmie

Zależy od wersji. To najważniejsza różnica.

| Sprawa | Bielik | PLLuM |
|---|---|---|
| Twórca | Fundacja SpeakLeash z partnerami | konsorcjum pod kierownictwem Politechniki Wrocławskiej |
| Licencja | Apache 2.0, zastosowania komercyjne bez opłat licencyjnych | wersje komercyjne i naukowe, naukowe tylko do użytku niekomercyjnego |
| Wielkość | od 1,5B do 11B | od 8 do 70 mld parametrów |
| Własny sprzęt | tak, według strony projektu | modele do pobrania z Hugging Face |
| Czat do wypróbowania | chat.bielik.ai | pllum.clarin-pl.eu |

W PLLuM wersje przeznaczone do użytku komercyjnego opierają się na tekstach licencjonowanych konsorcjum. Modele naukowe mają licencję niekomercyjną. Przed użyciem w firmie trzeba sprawdzić kartę konkretnej wersji.

## Co z danymi firmy

W publicznych czatach tekst trafia do usługi, którą prowadzi ktoś inny niż firma. Obowiązują więc te same zasady co przy każdym narzędziu AI. Urząd Ochrony Danych Osobowych wymienia umowę z dostawcą, podstawę przetwarzania, informację dla osób i wiedzę, gdzie dane są przechowywane.

Bielik można uruchomić na własnym sprzęcie. Dane nie muszą wtedy opuszczać firmy. Trzeba do tego specjalisty IT i serwera.

Zasady wklejania danych opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow). W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik.

## Czym polskie modele różnią się od ChatGPT

Różnice dotyczą sposobu zakupu, nie tylko jakości.

- **Brak cennika za osobę.** ChatGPT Business kosztuje 20 USD za osobę przy płatności rocznej.
- **Czat do testu, nie do pracy zespołu.** Dla zespołu trzeba aplikacji, którą ktoś uruchomi.
- **Własna kontrola nad danymi.** Model na własnym sprzęcie nie wysyła tekstów poza firmę.

Źródła, które przejrzałem, nie zawierają niezależnego testu jakości obu modeli na dokumentach firmowych. Dlatego decyduje test na własnych tekstach.

## Od czego zacząć w firmie bez działu IT

Najprościej od testu w publicznym czacie. Zadania muszą być takie, które nie ujawniają nic o firmie.

1. Wybrać trzy zwykłe teksty: mail, notatkę i krótką ofertę.
2. Zamienić w nich nazwy i kwoty na symbole.
3. Wkleić ten sam tekst do obu czatów.
4. Zapisać, który wynik wymaga mniej poprawek.

Test na trzech tekstach to pół godziny pracy. Jeśli wynik jest słaby, firma nie traci ani złotówki.

Jeśli wynik jest dobry, kolejny krok to rozmowa z dostawcą IT. Model trzeba gdzieś uruchomić, a zespół potrzebuje do niego wygodnego okna. Dostawca powie też, ile to kosztuje.

## Jak sprawdzić oba modele na własnych tekstach

Test zajmuje 30 minut. Teksty muszą być bez danych osobowych.

```
Przeczytaj poniższy tekst. Napisz 3 zdania streszczenia
i wypisz terminy oraz kwoty. Jeśli czegoś nie ma w tekście,
napisz „brak”.
Tekst: [wkleić treść bez danych osobowych]
```

```
Popraw poniższy mail tak, żeby był grzeczny i krótki.
Zachowaj polskie formy grzecznościowe i nie zmieniaj faktów.
Mail: [wkleić treść bez danych osobowych]
```

Ocena: poprawność polszczyzny, trzymanie się tekstu i liczba poprawek. Wynik warto porównać z narzędziem, które firma już ma.

## Kiedy sięgnąć po polskie modele

- **Firma ma specjalistę IT lub dostawcę.** Może uruchomić model na swoim sprzęcie.
- **Dane nie mogą opuszczać firmy.** Własny sprzęt rozwiązuje ten problem.
- **Zespół chce tylko sprawdzić możliwości.** Publiczny czat wystarczy do testu.

Dla zespołu bez działu IT prostszym startem jest plan firmowy narzędzia z umową o przetwarzaniu danych. Opisuje to tekst [jak wdrożyć AI w firmie](/blog/jak-wdrozyc-ai-w-firmie).

Zasady dla zespołu: [polityka AI w firmie](/blog/polityka-ai-w-firmie-wzor).

## Najczęstsze pytania

### Czy Bielik jest darmowy?

Licencja Apache 2.0 pozwala na użycie w firmie bez opłat za licencję. Własny sprzęt i praca specjalisty IT kosztują osobno.

### Czy PLLuM można używać komercyjnie?

Tylko w wersjach przeznaczonych do użytku komercyjnego. Modele naukowe mają licencję niekomercyjną.

### Który model jest lepszy po polsku?

Przejrzane źródła tego nie rozstrzygają. Najlepiej sprawdzić oba na własnych tekstach.

### Czy polskie modele zastąpią ChatGPT?

Nie z automatu. Nie mają cennika za osobę ani gotowej aplikacji dla zespołu, więc zwykle wymagają pracy specjalisty IT.
