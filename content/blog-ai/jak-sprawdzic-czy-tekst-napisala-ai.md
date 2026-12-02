---
nr: 67
tytul: "Jak sprawdzić, czy tekst napisała AI: co działa"
opis: "Jak sprawdzić, czy tekst napisała AI. Dlaczego wykrywacze zawodzą, co sprawdzić ręcznie i dwa polecenia do wklejenia. Stan na 30 listopada 2026."
grupa: zasady-ai-w-firmie
fraza: jak sprawdzić czy tekst jest napisany przez ai
data: 2026-11-30
zrodla: openai-klasyfikator, liang-detektory, google-ai-tresci
tldr: "Żaden wykrywacz nie wskazuje autora tekstu z pewnością. Własny klasyfikator OpenAI rozpoznawał 26% tekstów AI i został wycofany. Pewniej sprawdza się treść: fakty, źródła i to, czy autor potrafi tekst obronić."
---

Żaden wykrywacz nie ustali pewnie, czy tekst napisała AI. Pewniej sprawdza się treść: fakty, źródła i to, czy autor umie tekst obronić. Poniżej dane o wykrywaczach i lista kontroli dla firmy.

Raport od pracownika jest gładki i bez błędów. Kierownik się zastanawia, kto go naprawdę napisał. Pokusa jest duża: wkleić tekst do wykrywacza i zaufać wynikowi.

## Czy wykrywacze AI są wiarygodne

Nie. Najlepiej widać to na przykładzie firmy, która takie narzędzie sama zbudowała.

OpenAI wycofało swój klasyfikator tekstów 20 lipca 2023 roku z powodu niskiej trafności. W teście na angielskich tekstach rozpoznawał on 26% tekstów AI. Jednocześnie 9% tekstów napisanych przez ludzi uznawał błędnie za tekst AI.

Przy tekstach krótszych niż 1000 znaków narzędzie było bardzo zawodne. Mail albo akapit raportu to właśnie takie teksty.

> Wykrywacz podaje przypuszczenie. Dowodem nie jest.

## Kogo wykrywacze oskarżają niesłusznie

Najczęściej osoby piszące prostym językiem albo w języku obcym. Pokazało to badanie z 2023 roku.

Autorzy sprawdzili 7 popularnych detektorów. Uznały one średnio 61,22% z 91 esejów osób uczących się angielskiego za tekst AI.

Eseje amerykańskich uczniów 8. klasy rozpoznano niemal bezbłędnie. Różnica wynikała z języka autorów, nie z użycia AI.

Badanie dotyczyło angielskiego. Nie testowałem wykrywaczy na polskich tekstach i nie opieram na nich żadnej oceny. Wniosek jest prosty: wynik takiego narzędzia nie nadaje się na podstawę kary.

## Co sprawdzić zamiast wykrywacza

Sprawdzać warto to, za co autor odpowiada tak samo, jak za tekst napisany ręcznie. Google ma podobne podejście. Samo użycie AI nie jest tam naruszeniem, ale treści z AI trzeba ręcznie sprawdzić pod kątem poprawności.

Pięć kontroli na jedną stronę:

- **Fakty.** Każda liczba, data i nazwa ma być do znalezienia w dokumencie albo u źródła.
- **Źródła.** Podany link ma się otwierać i mówić to, co napisano w tekście.
- **Szczegóły firmy.** Tekst ma zawierać informacje, które zna tylko autor, na przykład numer zlecenia.
- **Rozmowa.** Autor wyjaśnia własnymi słowami dwa wybrane fragmenty.
- **Historia wersji.** Programy do pisania często zapisują kolejne wersje pliku.

Żadna z tych kontroli nie mówi, czy użyto AI. Mówią, czy tekst jest prawdziwy i czy autor go rozumie. O to w firmie chodzi.

## Cztery metody obok siebie

Tabela pokazuje, co daje każda metoda i czego nie daje.

| Metoda | Co pokazuje | Czego nie pokazuje |
|---|---|---|
| Wykrywacz AI | przypuszczenie programu | dowodu i autora |
| Sprawdzenie faktów | czy treść jest prawdziwa | kto pisał |
| Rozmowa z autorem | czy autor rozumie tekst | czy użył AI |
| Historia wersji | jak plik powstawał | treści sprawdzonej merytorycznie |

Najwięcej daje połączenie dwóch środkowych metod. Pierwsza i ostatnia są tylko dodatkiem.

## Pytania kontrolne do autora

Najprościej poprosić asystenta AI o listę pytań, na które autor musi umieć odpowiedzieć. Tekst nie może zawierać danych osobowych.

```
Przeczytaj poniższy tekst. Napisz 5 pytań, na które autor tego tekstu
powinien umieć odpowiedzieć bez zaglądania do niego.
Pytania mają dotyczyć faktów, liczb i decyzji z tekstu.
Tekst: [wkleić treść bez danych osobowych]
```

Rozmowa trwa kilka minut. Autor, który tekst napisał i rozumie, odpowie od razu.

## Lista twierdzeń do sprawdzenia

Drugie polecenie porządkuje samo sprawdzanie. AI nie ocenia w nim prawdziwości. Wypisuje tylko to, co człowiek ma otworzyć i potwierdzić.

```
Wypisz z poniższego tekstu wszystkie twierdzenia, które da się sprawdzić:
liczby, daty, nazwy, cytaty. Zrób tabelę: twierdzenie, gdzie to sprawdzić.
Niczego nie oceniaj i niczego nie poprawiaj.
Tekst: [wkleić treść bez danych osobowych]
```

Wynik trzeba sprawdzić ręcznie. Dopiero potem tekst idzie dalej.

## Czego nie robić

Kilka błędów powtarza się w firmach, które chcą szybko rozstrzygnąć sprawę.

- **Karać na podstawie wyniku narzędzia.** Wynik nie jest dowodem.
- **Wklejać cudze teksty do wykrywacza.** Dane klientów wychodzą wtedy poza firmę, a zasady opisuje tekst [ChatGPT a RODO](/blog/chatgpt-a-rodo-dane-klientow).
- **Zakazywać AI bez zasad.** Ludzie używają jej wtedy po cichu, co opisuje tekst [Shadow AI w firmie](/blog/shadow-ai-w-firmie).

## Jak ustalić zasadę w firmie

Zasada jest prostsza niż wykrywanie: autor odpowiada za treść, niezależnie od tego, kto ją napisał. Do tego dochodzi obowiązek powiedzenia, że użyto AI przy ważnych dokumentach.

Gotowe zapisy są w tekście [regulamin korzystania z AI w pracy](/blog/regulamin-korzystania-z-ai-w-pracy).

Szerszy dokument to [polityka AI w firmie](/blog/polityka-ai-w-firmie-wzor). W sprawach pracowniczych ostateczne zapisy warto uzgodnić z prawnikiem.

## Najczęstsze pytania

### Czy da się sprawdzić tekst po polsku?

Żadne dane z tego tekstu nie dotyczą polskiego. Pewną metodą pozostaje sprawdzenie faktów, źródeł i rozmowa z autorem.

### Czy AI może sama ocenić, czy tekst jest z AI?

Nie. Własne narzędzie OpenAI do tego zadania zostało wycofane z powodu niskiej trafności.

### Czy Google karze za teksty z AI?

Samo użycie AI nie jest naruszeniem. Problemem jest masowe tworzenie stron bez wartości dla użytkowników.

### Czy wolno pracownikowi używać AI do raportów?

To zależy od zasad firmy. Warto je spisać: co wolno, czego nie wklejać i kto sprawdza wynik.
