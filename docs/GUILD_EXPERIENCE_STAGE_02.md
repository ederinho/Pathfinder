# Guild Experience · etap 02

## Punkt odniesienia

Właściciel zaakceptował kierunek wizualny etapu 01 po sprawdzeniu Pathfinder Dev 0.25.2 (2502) na fizycznym Androidzie. Lokalna gałąź `backup/visual-pilot-accepted-2502` wskazuje commit `49e321a3f5c4dccbfce17298ca50f3c377ca6395`. Oryginalny stash pilota zachowuje wcześniejszą pracę w toku.

## Materiały i stan bieżący

- Visual Pilot zawiera zatwierdzoną referencję Sanktuarium oraz demonstrację drewnianej tablicy, sześciu kartek i podniesionego pergaminu. Manifest produkcyjny tego ZIP-u dotyczy sześciu zasobów etapu 01.
- Otrzymano instrukcję, manifest, referencje, prototyp i Master Implementation Plan etapu 02. Podstawą wyglądu Tablicy jest board-approved.webp. W źródłach produkcyjnych wykorzystano osiem zasobów Tablicy, istniejące tekstury przycisków pilota oraz pieczęcie z Tablicy v0.3.
- Punkty integracji obejmują renderowanie Sali Gildii w `www/world-921.js`, hotspoty w `www/immersion-world-921.js` oraz Tablicę i obsługę kontraktów w `www/app-921.js`. Kontrakty powinny nadal przechodzić przez istniejący zapis przed usunięciem oferty z Tablicy.
- Wcześniejsze eksperymenty ze sceną Sali i Tablicą znajdują się w stashu. Mogą służyć do porównania z zatwierdzonym projektem etapu 02.

## Końcowa lista poprawek po odbiorze pilota

Pozycje odłożone do końcowego dopracowania, bez przypisywania ich do zakresu etapu 02.

- Pełnoekranowy tryb immersyjny Androida z obsługą bezpiecznych marginesów.
- Spójność sylwetek i portretów NPC.
- Spójność tła lokacji podczas dialogów.
- Dopracowanie rozmieszczenia przycisków przy krawędziach ekranu.
- Etap 04 — ograniczyć lokalne przewijanie rozbudowanych widoków pamięci i propozycji Kaela oraz Wyroczni, szczególnie przy małej wysokości ekranu i otwartej klawiaturze. Zachować dostęp do edycji, zgód i zatwierdzenia propozycji.

- Etap 05 — ograniczyć lokalne przewijanie Dziennika przy długich tytułach i opisach zleceń oraz kilku jednocześnie rozwiniętych grupach. Zachować pełny tekst, dostęp do działań i wybór zlecenia przy zmianie strony lub orientacji.
- Etap 05 — sprawdzić lokalne przewijanie paneli menu gracza przy rozbudowanym zapisie, zwłaszcza przy rozwiniętym wyposażeniu kupieckim i małej wysokości okna. Dopasować liczbę elementów na stronie bez odcinania treści i przycisków. Czytnik Kroniki zachowuje przewijanie tekstu.

- Etap 06 — porównać bibliotekę i czytnik Kroniki z zatwierdzonym prototypem na małych i dużych ekranach.
- Etap 06 — zweryfikować zgodność graficzną Kroniki z referencjami, w tym typografię, układ, faktury i ilustracje dostępne po odblokowaniu treści.
- Etap 06 — sprawdzić pozostałe przypadki przewijania paneli, zwłaszcza w rozbudowanych widokach biblioteki i przy otwartej klawiaturze. Zachować płynne przewijanie tekstu czytnika oraz edycję dłuższych pól.
- Etap 06 — sprawdzić natywny eksport TXT i HTML obu ksiąg na fizycznym Androidzie, w tym arkusz udostępniania, zawartość plików, anulowanie i obsługę błędów.

- Etap 07 — przetestować na fizycznym Androidzie zatrzymanie i wznowienie audio po przejściu w tło, przełączanie lokacji, wyciszenie, animacje i zachowanie preferencji.
- Etap 07 — przeprowadzić odsłuch na głośniku i słuchawkach, w tym balans czterech kanałów, czytelność pseudomowy i brak przesterowania.
- Etap 07 — porównać płynność, pamięć i zużycie baterii podczas sesji 15–30 minut z efektami włączonymi i wyłączonymi.
- Etap 07 — porównać oprawę wizualną i dźwiękową Atmosphere z zatwierdzonym prototypem po uzyskaniu dostępu do pakietu. Sprawdzić poświaty, drobiny, przejścia, motywy i pseudomowę.
- Etap 07 — przetestować na fizycznym Androidzie wszystkie 13 profili dźwiękowych: Ostatnią Latarnię, Salę Gildii, Kram Rovana, Sanktuarium Wyroczni, Archiwum Edrana, Kwaterę Wędrowca, Dziedziniec, Brzeziny, Warsztat Torvena, Dom Miry, Stary most, Stary młyn i Kamień pod korzeniami. Zweryfikować motyw i otoczenie w każdej lokacji, płynność przełączeń oraz brak zmiany profilu przy otwieraniu menu.

## Bramka odbiorowa

Etap 02 obejmuje Tablicę, pergamin i Skarbiec w Pathfinder Dev 0.25.3 (2503). Odbiór obejmuje porównanie Tablicy z referencją, dostęp do funkcji, stronicowanie, odłożenie i przyjęcie oferty po zapisie oraz regresję offline. Pełnoekranowa Sala Gildii i pozostałe sceny należą do etapu 03 i wymagają wcześniejszego odbioru etapu 02.

## Backlog wizualny Kroniki po P0-06

- Nadać Księdze Wędrowca wygląd fizycznej księgi przygód.
- Zastosować postarzany pergamin, skórzane oprawy, subtelne ilustracje i ornamenty.
- Nadać Kronikom Zapomnianych Dróg, Księdze Dokonań i Prywatnemu Archiwum wygląd trzech osobnych tomów.
- Zachować surową estetykę dark fantasy ze stonowanymi złotymi akcentami.
- Lepiej wykorzystać przestrzeń ekranu w orientacji poziomej i pionowej.

## P0-06 · odbiór przeglądarkowy zamknięty

Użytkownik zaakceptował wszystkie sześć zrzutów produkcyjnych po korekcie wizualnej. Zatwierdzony wzorzec artystyczny Kroniki stanowi aktualna implementacja otwartej księgi na panoramie Sali Gildii, ze wspólnym HUD-em, czterema tomami i czytnikiem na dwóch stronach. Wersja odbioru to 0.27.0 (2700).

### Zbiorczy Visual Polish

- Odsunąć numerację rozkładówek od dolnej krawędzi papieru.
- Poprawić widoczność strzałek zmiany rozkładówki.
- Dopracować stylistycznie licznik złota i dnia fabularnego.

### Otwarte etapy roadmapy

- Odbiór na fizycznym Androidzie, w tym orientacja po wznowieniu, obsługa dotyku i przywracanie pozycji lektury.
- Generator PDF jako nagroda po ukończeniu całej kampanii. Dawne zadanie sprawdzenia natywnego eksportu TXT/HTML jest nieaktualne po usunięciu tych akcji z Kroniki.
- P0-07 — Bestiariusz. Implementacja wymaga wcześniejszej akceptacji koncepcji funkcjonalnej i wizualnej.

## P0-07 · odbiór przeglądarkowy zamknięty

Użytkownik zaakceptował układ Bestiariusza. Końcowa korekta przywróciła zatwierdzony kadr Edrana podającego zamkniętą księgę, dopracowała strzałki i położenie numeracji oraz wprowadziła zatwierdzoną adnotację. Regresja przeglądarkowa przeszła w czterech rozdzielczościach poziomych. Wersja 0.27.0 (2700).

- Visual Polish — uniwersalna rycina nieznanego stworzenia.
- Późniejszy odbiór — fizyczny Android oraz rzeczywisty dostawca AI.
- Następny etap — [audyt P0-08 Ustawienia](P0_08_SETTINGS_AUDIT.md).

## P0-08 · odbiór warunkowy

Użytkownik przyjął raport wdrożenia ustawień. Fizyczny odbiór obejmuje natywną klawiaturę, Keystore i udostępnianie plików. Orientacja pozioma i Zero-scroll ekranów głównych pozostają wymaganiami. Następny etap to Living Books zgodnie z kolejnością uzgodnioną po P0-08.

## Living Books · odbiór przeglądarkowy warunkowy

W Visual Polish sprawdzić nieprzezroczystą okładkę, ruch obu kierunków względem grzbietu, kolejność tekstu, pergaminu i okładki, przenikanie warstw, subtelne cienie oraz synchronizację szelestu papieru. Zachować zatwierdzone układy, ustawienia efektów, baterii i ograniczenia ruchu. Odsłuch i płynność na fizycznym Androidzie pozostają osobnym odbiorem.
