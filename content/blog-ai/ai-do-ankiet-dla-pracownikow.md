---
nr: 107
tytul: "AI do ankiet: tworzenie i analiza odpowiedzi"
opis: "Jak AI pomaga ułożyć ankietę dla pracowników lub klientów i uporządkować odpowiedzi. Polecenia do wklejenia, zasady anonimowości i kontrola wyników."
grupa: ai-w-pracy-biura
fraza: ai do tworzenia ankiet
data: 2026-11-30
zrodla: rodo-5, uodo-zadania, parp-poufne, hbs-bcg-granica
tldr: "AI układa pytania ankiety, wyłapuje pytania sugerujące odpowiedź i grupuje odpowiedzi otwarte w tematy. W małym zespole trzeba pilnować anonimowości. Do czatu trafiają odpowiedzi bez nazwisk i danych, po sprawdzeniu zasad firmy."
---

AI pomaga w ankiecie na dwóch etapach. Układa pytania i porządkuje odpowiedzi, szczególnie te napisane własnymi słowami.

Jest jedna pułapka. W firmie 20 osób odpowiedź bywa rozpoznawalna po jednym szczególe. Dlatego zasady anonimowości są ważniejsze niż samo narzędzie.

## Co AI robi przy ankiecie

- **Układa pytania.** Z opisu celu powstaje lista pytań w logicznej kolejności.
- **Poprawia pytania.** Wskazuje te, które sugerują odpowiedź albo pytają o dwie rzeczy naraz.
- **Zamyka pytania otwarte.** Proponuje odpowiedzi do wyboru.
- **Porządkuje odpowiedzi.** Grupuje wypowiedzi w kilka tematów.
- **Pisze podsumowanie.** Krótki raport dla zarządu lub zespołu.

## Jak ułożyć dobre pytania

Zły przykład: „Czy zgadza się Pan, że nowy grafik jest dobry i sprawiedliwy?”. Zawiera dwa pytania i podpowiada odpowiedź.

Dobre pytanie ma jedną myśl i neutralne brzmienie. AI wyłapuje takie błędy szybko.

```
Cel ankiety: [co firma chce się dowiedzieć]. Odbiorcy: [kto odpowiada].
Napisz 10 pytań w logicznej kolejności.
Pytania zamknięte mają skalę od 1 do 5. Dodaj dwa pytania otwarte.
Unikaj pytań, które podpowiadają odpowiedź albo łączą dwie sprawy.
```

Gotowe pytania warto przeczytać na głos. Niejasne zdanie od razu słychać.

## Jak sprawdzić ankietę przed wysłaniem

Drugie polecenie działa jak korekta. Wklejona lista pytań wraca z uwagami.

```
Oceń poniższe pytania ankiety. Wskaż pytania, które:
sugerują odpowiedź, zawierają dwie sprawy naraz, są niejasne.
Do każdego zaproponuj lepszą wersję.
Pytania: [wkleić pytania]
```

Potem ankietę wypełnia próbnie jedna osoba spoza projektu. Pokazuje to kłopoty, których AI nie widzi.

## Anonimowość w małym zespole

W zespole kilkudziesięciu osób liczy się każdy szczegół. Odpowiedź „pracuję tu od dwóch lat w dziale magazynu” wskazuje konkretną osobę.

Dobre zasady są proste:

- **Nie pytać o szczegóły osobiste.** Dział, staż i stanowisko łączą się w jedną osobę.
- **Podawać wyniki zbiorczo.** Wnioski z grup, w których odpowiedziała jedna lub dwie osoby, nie wchodzą do raportu.
- **Powiedzieć z góry, kto widzi odpowiedzi.** Zespół ma to wiedzieć przed wypełnieniem.
- **Ustalić, co dalej z danymi.** Kto je przechowuje i jak długo.

> Raport z grupy, w której odpowiedziały dwie osoby, zdradza ich odpowiedzi. Takich grup lepiej nie pokazywać.

## Jak zaprosić zespół do ankiety

Nawet dobra ankieta zawodzi, jeśli nikt nie wie, po co ją wypełnia. Krótka wiadomość od przełożonego rozstrzyga o tym więcej niż sam formularz.

Zaproszenie ma trzy części:

- **Cel.** Co firma chce się dowiedzieć i do czego to posłuży.
- **Zasady.** Kto widzi odpowiedzi i czy ankieta jest anonimowa.
- **Termin i czas.** Do kiedy i ile trwa wypełnianie.

AI pisze szkic takiej wiadomości w kilka sekund. Człowiek poprawia ton i dopisuje obietnice, które firma naprawdę może spełnić.

## Co wolno wkleić do AI

RODO wymaga przetwarzania danych osobowych w sposób zapewniający ich bezpieczeństwo. To dotyczy także odpowiedzi w ankiecie, jeśli da się po nich rozpoznać osobę.

Lista UODO dla małych i średnich firm wymienia zadania: szkolenie zespołu, zasady wprowadzania danych i postępowanie w razie błędu. Z listy wynika prosta zasada: przed wklejeniem trzeba wiedzieć, co jest wklejane i gdzie trafia.

PARP ostrzega z kolei, że pracownicy często nieświadomie wpisują do publicznych narzędzi AI poufne informacje o klientach, umowach, projektach i finansach.

W praktyce do czatu trafiają odpowiedzi bez nazwisk i bez szczegółów pozwalających na rozpoznanie. W sprawach danych osobowych decyduje inspektor ochrony danych albo prawnik. Dokładne zasady opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).

Zespołowi pomaga też spisana zasada, co wolno wkleić. Wzór zawiera [regulamin korzystania z AI w pracy](/blog/regulamin-korzystania-z-ai-w-pracy).

## Jak AI porządkuje odpowiedzi otwarte

Setka odpowiedzi własnymi słowami to dużo czytania. AI grupuje je w tematy i podaje przykłady.

```
Poniżej są odpowiedzi z ankiety, bez nazwisk. Pogrupuj je w 5 do 7 tematów.
Przy każdym temacie podaj nazwę, liczbę odpowiedzi i dwa krótkie cytaty.
Osobno wypisz odpowiedzi, które nie pasują do żadnego tematu.
Odpowiedzi: [wkleić odpowiedzi]
```

Liczby w takim podsumowaniu trzeba przeliczyć. AI myli się w liczeniu i chętnie zaokrągla. Liczenie lepiej zostawić arkuszowi, jak w tekście [AI w Excelu](/blog/ai-w-excelu).

## Jak sprawdzić podsumowanie

W badaniu Harvard Business School i BCG osoby korzystające z AI o 19% rzadziej dochodziły do poprawnego rozwiązania w zadaniu spoza możliwości AI. Gładkie podsumowanie nie musi być trafne.

Trzy kroki kontroli:

1. Przeczytać 10 odpowiedzi i sprawdzić, czy pasują do przypisanych tematów.
2. Przeliczyć odpowiedzi w jednym temacie ręcznie.
3. Poszukać wypowiedzi, której AI nie umieściło w żadnym temacie.

Jeśli wynik trafia do zarządu, podsumowanie czyta druga osoba.

## Najczęstsze pytania

### Jakiego narzędzia użyć do ankiety?

Do układu pytań wystarczy czat. Samą ankietę zbiera się w narzędziu do formularzy, które firma już zna. Zasady wyboru opisuje [polityka AI w firmie](/blog/polityka-ai-w-firmie-wzor).

### Czy AI zastąpi badanie zespołu?

Nie. Porządkuje odpowiedzi. Rozmowa o wynikach z zespołem jest ważniejsza niż sama ankieta.

### Jak często robić ankietę?

Rzadziej, ale z działaniem po wynikach. Zespół szybko zauważa, czy z ankiet cokolwiek wynika.

### Czy AI zna nastroje w odpowiedziach?

Potrafi opisać ton wypowiedzi. Nie powinno jednak oceniać konkretnych osób. Wnioski dotyczą grup i tematów.
