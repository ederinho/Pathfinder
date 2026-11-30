# Kronikarz i osobisty Bestiariusz w Pathfinder Dev 0.26.6

Rozmowę z Edranem w Archiwum można rozpocząć po uzyskaniu dostępu do lokacji. Autorskie pogawędki zachowują dotychczasowe warunki fabularne. Szkic można przygotować bez połączenia. Przed świadomą wysyłką gracz widzi cały dokument JSON. Kontekst jest opcjonalny i ograniczony do zatwierdzonego motywu opowieści i wybranego wpisu osobistego Bestiariusza. Rozpoznane wzorce e-maili, telefonów i identyfikatorów można usunąć lokalnie. Pozostałe szczegóły, w tym nazwiska i adresy, wymagają sprawdzenia przez gracza.

## Kontrakt klienta i backendu

`POST /v1/chronicle/report` używa tej samej autoryzacji Bearer Dev oraz tych samych ustawień transportu i zasad pochodzenia co pozostałe konsultacje. Żądanie przyjmuje wyłącznie trzy pola.

| Pole | Zakres |
|---|---|
| `message` | Świadomie przesłany tekst, do 3000 znaków |
| `continuity` | Opcjonalny ręcznie zatwierdzony motyw, do 500 znaków |
| `beasts` | Lista maksymalnie 6 wierszy `{ref,name,archetype}`. Interfejs wybiera jeden wpis. Referencje `b1`–`b6` są przypisane tylko w ramach danego żądania. |

Odpowiedź zawiera `schema: pathfinder-personal-report-v1`, `mode: mock | openai` i `report`. [Wspólny schemat i walidacja](../www/chronicler-report-921.mjs) definiują postać opowieści, od 0 do 5 dokonań oraz od 0 do 3 stworzeń. Cytat potwierdzający dokonanie musi być fragmentem przesłanego opisu. Pole `target` może być puste albo wskazywać wyłącznie referencję z tego żądania.

Tryb OpenAI używa istniejącego adaptera Responses, z `store: false`, ścisłym schematem i bez wywołań narzędzi. Jedno żądanie rezerwuje tę samą tygodniową próbę co `/v1/chronicle/compose`. Próby rozpoczęte przed błędem dostawcy lub anulowaniem oczekiwania mogą wykorzystać limit. Tryb mock dzieli limit tygodniowy w obrębie procesu. W trybie OpenAI limit opiera się na dotychczasowym trwałym rejestrze. Dane treści raportu nie są zapisywane w rejestrze użycia.

## Dane lokalne

- Szkic i oczekujący podgląd pozostają w lokalnych preferencjach przeglądarki lub WebView. Żądanie jest podejmowane wyłącznie po kliknięciu wysyłki. Utrata połączenia ani start aplikacji go nie ponawiają.
- Zatwierdzenie zapisuje jedną transakcję IndexedDB. Identyfikator raportu jest utrwalany przed próbą zapisu, dzięki czemu ponowienie tej samej akceptacji jest idempotentne.
- Osobista opowieść trafia do Księgi Wędrowca. Zaakceptowane dokonania są adnotacjami Księgi Dokonań z zerowym dodatkowym EXP. Rozliczenia z nagrodą używają istniejących mechanizmów Dziennika i jego historii. Żaden wynik modelu nie modyfikuje ekonomii.
- Osobiste stworzenia korzystają z istniejącej kolekcji i historii spotkań. Dopasowanie referencji lub znormalizowanej nazwy zachowuje ID i ilustrację. Kanoniczny Bestiariusz pozostaje osobny.
- Dotychczasowe raporty i import kopii zapasowych zachowują swój format. Ręczny import starych raportów pozostaje jako opcja archiwalna, dopóki ścieżka produkcyjna nie przejdzie odbioru.

## Weryfikacja

`node scripts/test-chronicler-report.cjs` sprawdza schemat, pojedyncze wywołanie adaptera i współdzielenie limitu, korzystając z podstawionego transportu. `node backend/server.cjs --self-test` wykonuje lokalne żądania HTTP w trybie mock. `python scripts/test-chronicler-ui.py http://127.0.0.1:8438/` uruchamia pięć rozdzielczości Chromium z atrapą Capacitor. Integracja produkcyjna wymaga wdrożenia aktualnego backendu zawierającego współdzielony moduł protokołu i odrębnego sprawdzenia z dostawcą oraz na fizycznym Androidzie.
