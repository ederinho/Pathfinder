# Pathfinder — zgodność zapisów, etap 1

## Wersje

| Warstwa | Wartość | Znaczenie |
|---|---|---|
| Baza IndexedDB | `pathfinder-archive-v1`, wersja 1 | Bez zmian katalogu i magazynu. Nowy zapis nadal w `snapshots/current`. |
| Rekord IndexedDB | `schema: 2`, `graphVersion: 1`, `revision` | Wersjonowany rekord. Rewizja rośnie raz przy migracji i po każdym zapisie. |
| Dane gry | `saveSchema: 2`, `narrativeGraph: 1` | Te same metadane w zwykłych i odszyfrowanych kopiach. |
| Kopia szyfrowana | `pathfinder-encrypted-v1` | Algorytm, hasło i otoczka bez zmian. Wersja danych gry jest niezależna. |
| Ekonomia | `economy.version: 3` | Cena zakupu zapisana w `paidGold`. |

Graf w wersji 1 oznacza aktualny, przed-Definitive Narrative przebieg. Brak metadanych w obsługiwanym starym formacie oznacza jego dotychczasowy graf. Nieobsługiwany numer schematu lub grafu, niezgodne metadane i nierozpoznawalny kursor są odrzucane. Baza o zgodnej strukturze z rekordem v1, starsze dane z localStorage oraz zwykłe i zaszyfrowane kopie akceptowane przez dotychczasowy importer są wspierane. Najstarszy lokalny format może zawierać ukończenia w polu `done` zlecenia, zanim powstał dziennik rozliczeń. Dotychczasowa konwersja tego formatu pozostaje dostępna. Kopia importowana przez Ustawienia zawiera dane gry albo szyfrowaną otoczkę, bez obudowy rekordu IndexedDB.

## Przebieg i odwracalność

Przy otwarciu schematu 1 aplikacja waliduje niezależną kopię danych, zapisuje dokładny stary rekord pod `before-schema-2:<rewizja>` i podstawia nowy rekord `current` w jednej transakcji. Błąd walidacji, kolizja klucza kopii lub przerwanie transakcji zachowują oryginał. Kolejny odczyt rekordu schematu 2 nie zapisuje go ponownie i nie zwiększa rewizji. Lokalny zapis `pathfinder-v01` pozostaje źródłem migracji tylko przy pustym archiwum bez znacznika wcześniejszej migracji. Po migracji znacznik chroni przed cichym powrotem do starego localStorage.

Jeżeli po poprawnie zatwierdzonej migracji potrzebny jest powrót, skopiuj z magazynu `snapshots` **cały** zachowany rekord `before-schema-2:<rewizja>` do osobnego profilu przeglądarki z kopią aplikacji etapu 0. W tym odizolowanym profilu rekord trafia pod klucz `current`. Zacznij od wyeksportowania także nowszego rekordu. Odczyt oryginału w starszym czytniku wykonuj z kopii. Przywrócenie danych przez Ustawienia wymaga pliku z polem `data` rozpakowanym z rekordu lub prawidłowej kopii szyfrowanej. Nie zastępuj z poziomu konsoli rekordu używanego przez otwartą grę. Zachowana kopia z IndexedDB ma ten sam zakres prywatności i pochodzenie co stary rekord.

## Identyfikatory i historia

Rejestr w `save-schema-921.js` jest kluczowany przez wersję wejściową danych i grafu. Mapa `scenes` dotyczy kursora kampanii autorskiej, mapy `nodes` osobno starszego prologu i Brzezin, a `choices` jest zakresowana identyfikatorem węzła przy odtwarzaniu ścieżki. Mapa produkcyjna dla tej migracji jest pusta. Nie ma zmiany identyfikatorów ani dowodów uzasadniających nowy alias. Nieznany identyfikator nie trafia do arbitralnej sceny.

`sceneId` jest obliczany wyłącznie przez odtworzenie zapisanej ścieżki na tym samym grafie. Indeks wypowiedzi oraz zapisane decyzje pozostają zachowane. W schemacie 2 kursor musi się zgadzać z wynikiem odtworzenia. Alias nie przyznaje wiedzy, obecności, wyborów, relacji ani nagród. Przyszła zmiana grafu wymaga jawnego kroku migracji, zatwierdzonej tabeli równoważności i testów historycznych wariantów.

## Rozliczenia

Dla zakupów bez historycznej ceny odtwarzamy dokładnie te kwoty, według których poprzedni czytnik rozliczał katalog: 100, 300, 60, 90 i 750 dla odpowiednich pięciu identyfikatorów. Przy nowych zakupach zapisujemy cenę używaną do potwierdzenia transakcji. Saldo i historia zakupu odejmują zapisane `paidGold`. Zakupiony przedmiot i jego wyposażenie zachowują ID. W przyszłości usunięty wpis katalogu będzie wymagał zachowania jego historycznego ID i etykiety lub osobnej migracji.

Zapisane wartości EXP, złota, długów, Pieczęci, Odłamków i kwalifikacji kampanii nie są ponownie naliczane. Sprawdzanie starych wypłat kontraktowych opiera się na dotychczasowej formule, niezależnie od przyszłego katalogu. Odwracanie nadal korzysta z istniejących reguł nieschodzenia poniżej zera. Test scenariusza zmiany ceny działa wyłącznie na izolowanej kopii modułu.

## Testy

`python scripts/test-save-migration.py <katalog-fixtures-etapu-0>` ładuje statyczne pliki aplikacji do Chromium przez lokalną atrapę transportu, z siecią odciętą przed startem. Wczytuje siedem syntetycznych rekordów IndexedDB. Sprawdza przerwanie transakcji, powtórne otwarcie, dwa okna i odmowę zapisu nieobsługiwanych danych. Do wykonania potrzeba Playwrighta i Chromium. `node scripts/test-authored-story.cjs` obejmuje test aliasów i historycznej ceny przy zmienionym katalogu w egzemplarzu testowym.

## Aktualizacja etapu 2

Czytnik dopuszcza wersje grafu `1` i `2`. Nowe archiwa zapisują `schema: 2, graphVersion: 2` oraz `saveSchema: 2, narrativeGraph: 2`. Przy otwarciu rekordu schematu 2 z grafem 1 oryginał trafia pod `before-graph-2:<rewizja>` w tej samej transakcji co aktualizacja rekordu. Schemat 1 nadal korzysta z oryginalnego klucza `before-schema-2:<rewizja>`.

Pole `authoredCampaign.graphVersion` wskazuje graf potrzebny do odtworzenia konkretnej ścieżki. Istniejącym ścieżkom przypisywana jest wersja 1, która obsługuje ten sam identyfikator, indeks wypowiedzi i historię decyzji. Nowa gra otrzymuje wersję 2. Czytnik nie przerzuca rozpoczętej kampanii przez nowe zdarzenia i nie uzupełnia brakujących decyzji. Kopia zapisana już przez etap 2 wymaga czytnika etapu 2 lub nowszego. Do kontroli różnic służy [mapa krawędzi grafu](FIRST_JOURNEY_ID_MAP.csv). Równość identyfikatorów lub krawędzi nie oznacza równoważności rozegranej wypowiedzi.

W grafie 2 próba odczytuje bazowy poziom i premię ze snapshotu zapisanego przy wejściu do węzła. Każdy snapshot jest przypisany do indeksu ścieżki. W bieżącym katalogu wyposażenie jest kosmetyczne, więc premia wynosi 0. Odtwarzanie sprawdza spójność zapisu próby. Mapa ID nie przypisuje żadnych skutków ekonomicznych.
