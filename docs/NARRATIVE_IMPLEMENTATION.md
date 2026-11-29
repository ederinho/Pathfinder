# Narrative & Living World — rejestr wdrożenia

Gałąź `feature/visual-integration-v0.1`, baza `f0f0e5d`. Zmiany pozostają lokalne. Źródła literackie i decyzje World Bible są w części 1 Master Packa, katalog `02_NARRATIVE`.

## Zakres grywalny

- Wejście z atlasu Ostatniej Latarni otwiera kampanię dni 1–7. Księga II zawiera grywalną ścieżkę II.01–II.22, w tym II.11A–C. Sceny reżyserskie I.06, I.18 i II.23 pozostają poza przebiegiem. W części scen występują opisane poniżej braki wariantów. Łączny graf ma 43 oznaczenia źródłowe, 295 węzłów (w tym warianty, menu i historyczne końce), 407 wypowiedzi i 100 didaskaliów.
- Dni 5–7 prowadzą przez badanie mostu, odrys płyty, obejście przy młynie, powrót zwykłego czasu i dobrowolną deklarację. Trzy drobne sprawy Brzezin działają jako opcjonalne sceny fikcyjne z osobnym stanem. Dwa odwołania do faktycznego ukończenia zmieniają kwestie w II.15, a II.19 reaguje na dowolną ukończoną sprawę. Przysięga, członkostwo i kamień milowy są rozdzielone. Własna deklaracja jest zapisywana lokalnie poza Kroniką i jej eksportem.
- I.09 korzysta z istniejącej Tablicy Gildii. Nauka, ruch i uporządkowanie sprawy wystawiają po jednej lokalnej ofercie Kaela o stabilnym ID. Wystawienie i przyjęcie nie księgują EXP, złota ani konsultacji. Odmowa, odłożenie lub nieskończone zadanie nie ograniczają I.12 i dalszej fabuły. Własne zadanie korzysta z istniejącego edytora.
- I.10 otwiera istniejący sklep Rovana. Odmowa odbioru sygnetu w I.19 nie pokazuje graczowi treści pakunku. II.01 pozwala iść do Brzezin lub zostać i wysłuchać raportu. Kronika zapisuje przeżytą scenę albo uzyskany raport. Po raporcie można dołączyć do dalszej wyprawy.
- Osiągalne są dotychczasowe zapisy na `day-two-handoff`, wersja Księgi I zakończona na `book-one-end` oraz niezależne starsze kursory prologu i Brzezin. Nowy postęp i wybory są zapisywane transakcyjnie w istniejącym IndexedDB. Tekst wprowadzający I.00 oraz prywatny przydomek z I.02 pozostają poza eksportem Kroniki.

## Living World

Dziesięć postaci ma pierwszy zestaw Księgi IX. Po ukończeniu rozdziału w Brzezinach dołączają Neri, Torven i Mira. Łącznie 24 powitania, 10 tematów, 25 odpowiedzi, 20 pożegnań i jedna zasłyszana rozmowa (5 wypowiedzi). Warianty rotują na podstawie historii zapisanej w archiwum. Tematy zaawansowane i kolejne sceny otoczenia pozostają do wdrożenia.

## Import i testy

Z katalogu repozytorium uruchom poniższe polecenia z plikiem Markdown. Importery mapują wybory i wybrane bloki z określonych scen. Nie interpretują automatycznie wszystkich notatek literackich ani wszystkich ksiąg. Powtórne uruchomienie obu daje ten sam plik.

```sh
python scripts/import-pathfinder-book-one.py "<scenariusz.md>"
python scripts/import-pathfinder-book-two.py "<scenariusz.md>"
python scripts/index-pathfinder-scenario.py "<scenariusz.md>" "<indeks.csv>" --book III
node scripts/test-authored-story.cjs
node scripts/build-android.cjs --check-only
```

- Test grafu pokrywa wszystkie nowe węzły, historyczny handoff, wybory i warunki dostępu, zapis i odczyt, publikację i powtórną próbę przyjęcia oferty. Nadal przechodzą syntetyczne testy wszystkich trzech wyników protokołu Rady.
- Przeszły Dialogue Pilot, Living Characters, Living Chronicle, oba autotesty symulowanego backendu i SRI.
- Chromium 844×390 i 390×844: przyjęcie lub odmowa zlecenia bez sieci, stan skarbca bez nagrody za przyjęcie, udział w wyprawie lub raport, zachowanie kontraktu z wcześniejszego zapisu, przejście do końca dnia 7 z własną deklaracją lub bez przysięgi, odrębna treść Kroniki i brak prywatnej deklaracji w tekście Kroniki.

## Punkt wznowienia

1. **III.01 — Mapa pod talerzem**. Zindeksowano Księgę III. Pierwszy blok do importu obejmuje ofertę wyprawy i warunkowe pytanie o sygnet. Odmowa wymaga ścieżki raportowej i ochrony przed zapisywaniem cudzej obserwacji, zgodnie z Księgą III. Dni 8–14 nie są jeszcze dostępne.
2. Księga II ma grywalny przebieg, ale pozostają wybrane szczegóły: osobne powiązanie opcjonalnych spraw z fizyczną Tablicą, wpis o Złotnicy w kanonicznej kategorii Bestiariusza, reakcje o doniczce i pieprzu oraz redakcja późniejszej edycji własnej przysięgi. Wariant raportowy dnia 4 pozwala wrócić do wyprawy dnia 5. Wariant pozostawania poza wyprawą także w dniach 5–7 wymaga dalszej serializacji.
3. W Księdze I pozostały m.in. reakcje kupca na wynik zakupu i dodatkowe interludia. Zwykły sklep i lokalny edytor zleceń działają.
4. Księgi IV–X, dalsze reakcje i długofalowe relacje oraz właściwe sceny głosowania i epilogów są nadal do integracji. Algorytm Rady w `www/council-921.js` zachowuje osobne testy.

## Definitive Narrative v1.2 — etap 2

Nowe archiwa otwierają kampanię na grafie 2. Graf 1 jest czytnikiem i ścieżką kontynuacji dla już rozpoczętych gier. Kolumny mapy ID porównują krawędzie i rozróżniają identyczne krawędzie, zmiany celu, zmiany warunków lub konsekwencji i nowe wybory. Mapa nie jest automatyczną tabelą translacji. [Mapa ID](FIRST_JOURNEY_ID_MAP.csv) · [Migracja](SAVE_MIGRATION.md)

- Zrewidowane kwestie i didaskalia dni 1–7 zostały wyodrębnione ze źródła RC. Importer porównuje Markdown Master Packa i pakietu v1.2. W runtime pozostaje wyodrębniony tekst i logika potrzebna do gry.
- DF.01 ma pięć wyborów A–E, osobną ścieżkę nieobecności, raport i jego pominięcie. Gracz może dołączyć do wyprawy później. Przy pominięciu Brzezin rozmowa wieczorna umożliwia odczyt trzech fragmentów relacji, a II.20 pozwala zapisać meldunek bez wyborów osobistego uczestnictwa.
- DF.02 ma cztery odpowiedzi i pominięcie. Prywatna wiedza świadków jest utrzymywana osobno. Wynik świata i wybór osobisty są osobnymi projekcjami ścieżki. Żadna nowa próba ani scena nie wypłaca walut ani EXP.
- Wszystkie 11 kotwic pilota działa jako dodatkowe wybory. Progi DF.01 są osobne. Snapshot próby jest utrwalony na danym wejściu do węzła. Kosmetyczny ekwipunek wnosi 0 premii.
- Przysięga dopuszcza odmowę, odroczenie, milczenie i opuszczenie ceremonii. Własna treść i szkic pozostają lokalne. Pierwszy kamień milowy jest niezależny od decyzji i otwiera dotychczasowe przejście do III.01.
- Sceny reżyserskie I.06, I.18 i II.23 pozostają poza rozgrywką gracza zgodnie z przyjętą perspektywą. Dotychczasowe przejście do III.01 pełni funkcję zapowiedzi dnia 8. Treść interludiów Ksiąg I i II nie została w całości podłączona do selektora Living World. Dalsze reakcje DF i ich skutki w późniejszych księgach pozostają odłożone. DF.02 nie ma osobnego późnego meldunku po pominięciu. Wariant alternatywnej wypowiedzi Kaela przy nieobecności Aldena w II.21 wymaga osobnego warunku obsady. Sterowanie używa istniejącego VN, a dostępność na Androidzie/PWA pozostaje do weryfikacji urządzeniowej.
- W otwartych kwestiach QA zachowano obecne ceny i katalog. Powiązanie napastnika z przyszłym DF.08 nadal jest wyłączone. Ostateczna obsada części pobocznych spotkań pozostaje decyzją autora.

Testy uruchamiane z katalogu repozytorium

```bash
python scripts/test-first-journey.py
python scripts/test-save-migration.py <katalog-syntetycznych-rekordow>
node scripts/test-authored-story.cjs
node scripts/test-dialogue-pilot.cjs
node scripts/test-living-characters.cjs
node scripts/test-living-chronicle.cjs
node backend/server.cjs --self-test
node backend/server.cjs --ai-self-test
node scripts/build-android.cjs --check-only
```

## Etap 2.1 — Interludia i kontrola tekstu

Interludia działają na grafie v2 w istniejącym selektorze Living World. Pakiet zawiera 60 powitań, 38 tematów i 29 zapisanych pożegnań dla 11 NPC oraz jedną czterokwestową rozmowę Lity i Tarka. Część powitań i tematów ma autorskie odpowiedzi do wyboru. Dawne wpisy Living World pozostają dostępne na obu grafach. Zasłyszana rozmowa zapisuje się dopiero po zakończeniu odsłuchu. Kwestie o dostawach, rysunku, drewnie oraz scenach z Brzezin korzystają z osobnych warunków.

W I.05 udostępniono autorską zachętę i istniejący prywatny pamiętnik. Zaproszenie w II.21 wyświetla się przed decyzją wejścia na spotkanie. Brzmienie kwestii zastępczej Kaela znajduje się w źródle pod II.21. Pozostaje do akceptacji reguła obecności Aldena, a dla DF.02 brzmienie meldunku. Oba warianty są w raporcie odbioru. Propozycje nie są częścią grafu.

Odtworzenie audytu

```bash
python scripts/import-pathfinder-interludes.py <rozpakowany-pakiet-v1.2>
python scripts/audit-pathfinder-first-journey.py <rozpakowany-pakiet-v1.2> /tmp/pathfinder-audit.csv
python scripts/test-first-journey.py
```

### Przyszłe przejście z grafu v1 na v2

1. Rozpatrywać wyłącznie jawny terminal rozdziału, po zakończeniu dialogu i przy stabilnym zapisie. Pierwszy kandydat to `book-two-end` przed przejściem do `III.01`. Pozostałe terminale, w tym częściowe historyczne przejścia, wymagają osobnego audytu.
2. Zachować archiwalny segment ścieżki v1 z własnym identyfikatorem grafu, stanem finałowym, odtworzoną historią i indeksem wypowiedzi. Nowy segment rozpoczynać od niezależnego punktu wejścia w docelowym grafie. Nadać mu pochodzenie i nie przepisywać historycznych decyzji.
3. Przenosić wyłącznie udokumentowane fakty z jawnej tabeli równoważności dla konkretnej granicy. Stary `defer` wymaga zachowania historycznego znaczenia. Zdarzenia niewystępujące w v1, np. DF.01 i DF.02, pozostają nieznane. Stan wiedzy, obecność, świadkowie i reakcje wymagają osobnych dowodów. Nie wyprowadzać ich z dnia ani zamknięcia rozdziału.
4. Mieć plan bezpiecznego odwrotu dla każdego terminala, wersjonować walidację i zapisać nowy segment i oryginał w jednej transakcji IndexedDB. Gdy równoważność lub punkt wejścia nie są potwierdzone, kampania kontynuuje dotychczasowy graf. Żadnych skutków ledgeru przy przejściu.
5. Testy odbiorowe obejmą obie wersje kopii, przerwanie i powtórzenie, import po awarii, odmowę przy mapowaniu niejednoznacznym, bramki wiedzy, zgodność Kroniki i sald oraz równoczesny odczyt. Obecna wersja nie wdraża tej strategii.

## Odbiór Ksiąg I–II po etapie 2.1

- DF.02 ma zatwierdzony meldunek Tarka po pominięciu sceny. Dostępny w 7. dniu jako „dziś” i w 8. jako „wczoraj”. Odnotowanie tematu po pełnym odczycie wyłącza następny meldunek. Obserwatorzy zdarzenia nie otrzymują tego tematu.
- II.21 zapisuje stan obsady nowo przyjętego zaproszenia na podstawie obsady kameralnego spotkania. Wybór C kieruje do Kaela tylko przy jawnej wartości `absent`. Starsze ścieżki zachowują dotychczasowy węzeł. W II.17 gracz widzi kartkę, a jej treść pozostaje niewidoczna. W II.15 i II.22 didaskalia reagują na ukończenie prac Torvena i własny kompas.
- Wiedza o Złotnicy wynika z rozegranej ścieżki: `none`, `hearsay` po relacji Miry, `observed` po obserwacji lub `documented` po ukończeniu zlecenia badawczego. Wpis w Bestiariuszu świata jest oddzielny od osobistych stworzeń i ich historii.
- `brzeziny-route`, `brzeziny-timber` i `brzeziny-moths` są osobnymi zleceniami fabularnymi. Przyjęcie następuje na Tablicy, w Dzienniku można wznowić kampanię, a ukończenie potwierdza scena. Przyjęte i niezrealizowane wpisy przechodzą do stanu wycofanego po zamknięciu prac. Ledger, EXP, waluty i realne terminy nie uczestniczą w rozliczeniu.
- Strategia migracji między grafami pozostaje projektem. [Instrukcja lokalnego odbioru](FIRST_JOURNEY_LOCAL_TEST.md) używa nowego origin i profilu przeglądarki.
