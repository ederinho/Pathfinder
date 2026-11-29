# Pathfinder Dev 0.26.0 (2600) — Final Integration & QA

**Status** — lokalny kandydat do odbioru technicznego. Bramki wizualna, Zero-scroll i fizyczny Android pozostają otwarte.

Gałąź `feature/living-locations-v0.25.2`. Baza `69041e4` jest dostępna jako `backup/atmosphere-2509`. Zachowano wcześniejsze punkty przywracania i stash `ca034b7`. WWW i Gradle mają wersję 0.26.0 (2600). Wariant Dev zachowuje `com.ederinho.pathfinder.dev` oraz dotychczasowy proces podpisywania.

Podstawą odbioru jest instrukcja etapu 08 wklejona przez właściciela po błędach pobierania załączników, wcześniejszy dostępny plan i [rejestr końcowych poprawek](GUILD_EXPERIENCE_STAGE_02.md). Testy używają syntetycznych zapisów, lokalnych plików i transportu AI w trybie mock.

## Dopracowanie

- Android Dev. Tryb immersyjny wraca po wznowieniu i odzyskaniu fokusu. Gest przy krawędzi nadal pokazuje paski tymczasowo. Widoczna klawiatura blokuje ponowne schowanie pasków. Wariant zachowuje orientację landscape i `adjustResize`. Nagłówek i panel dialogu uwzględniają oddzielne marginesy safe-area.
- Nawigacja. Systemowy Wstecz z półki Kroniki wraca na poziom biblioteki i przywraca fokus wybranej sekcji. Otwarty czytnik nadal ma pierwszeństwo. Widoki świata korzystają z istniejącej pamięci lokacji.
- Panele. Pojemność dynamicznych stron reaguje na wysokość visual viewport bez zmiany strony wskutek powiększania gestem. Zestawienia atrybutów i pola pamięci Kaela są stronicowane. Propozycje zmian pamięci Kaela mają osobne strony i zachowują zaznaczenia oraz dotychczasowy zapis. Historia Wyroczni zapamiętuje pozycję po ID sesji i wymiany.
- Kronika. Poprawiono stan pustych raportów i archiwum. Cztery sekcje oraz czytnik zachowano. Testy objęły eksport obu ksiąg i istniejące zatwierdzanie rozdziałów.
- Atmosphere. Wyciszenie głosu zatrzymuje również aktualną kwestię. Jeden kontekst nadal obsługuje muzykę, otoczenie, głos oraz efekty.

## Wyniki

| Obszar | Status | Zakres |
|---|---|---|
| Wersja | PASS | WWW, Gradle, Ustawienia i wariant Dev |
| Zapisy i kopie | PASS | 30 przypadków migracji, stare i szyfrowane kopie, eksport i odtworzenie kopii syntetycznej, błędy IndexedDB i ponowienie zapisu |
| 01–03 Świat i Tablica | PASS | Sanktuarium, Sala, powrót do lokacji, 12 panoram i atlas z rekordu QA; 0/1/6/7/30 ofert, pergamin, Skarbiec i restart |
| 04 Dialogi i AI | PASS | Długi tekst, szkic, limity i zgody, błąd połączenia, podwójne kliknięcie, ponowienie zapisu bez nowej konsultacji |
| 05 Menu gracza | PASS | Cztery rozdzielczości, ponad 145 kontraktów w zapisie, 20 etapów długiego zlecenia, paginacja i dostęp do szczegółów |
| 06 Kronika | PASS | Cztery sekcje, 30 wpisów, pozycja czytnika po obrocie i ponownym otwarciu, eksploracja Wstecz, odrębne TXT/HTML, escapowanie testowego HTML, zatwierdzenie rozdziału w trybie mock |
| 07 Audio | PASS | Oczekiwane parametry filtra dla 13 profili w jednym AudioContext, przejście Sala–Sanktuarium, brak ponownego głosu tej samej kwestii, cisza narratora, redukcja ruchu, bateria i symulowane tło |
| Offline i integralność | PASS | Zimne wznowienie kampanii, zapamiętany Kram i dialog, wymiana cache bez utraty pozycji, 248 zasobów oraz SRI |
| Zero-scroll | FAIL | Brak przewijania dokumentu w sprawdzonych głównych ekranach. Pozostaje wewnętrzne przewijanie niektórych rozbudowanych paneli. Bazowy widok postaci i rytuałów po korekcie mieści się przy 640×360. Pełna bramka pozostaje otwarta. |
| Porównanie Kroniki i Atmosphere z zatwierdzonymi prototypami | BLOCKED | Pliki odniesienia i środowiskowe kopie były niedostępne. Brak podstaw do potwierdzenia zgodności. |
| Android fizyczny, natywny eksport, instalacja i podpis | NOT RUN | Wymagają APK i urządzenia. Sprawdzono konfigurację źródłową; kompilacji APK i testów WebView nie wykonano. |
| Odsłuch, płynność, pamięć, temperatura i bateria na Androidzie | NOT RUN | Parametry i lifecycle w Chromium nie zastępują pomiarów urządzenia. |

Macierz przeglądarkowa: 640×360, 900×400, 1024×600 i 360×800. Zrzuty są z rzeczywistej aplikacji w Chromium na danych syntetycznych. Testy dostępności pełnych tytułów i kontrolek objęły typowe i duże dane; kombinacje licznych otwartych grup, dużej czcionki i rzeczywistej klawiatury Androida nadal wymagają odbioru.

## Rozmiar i zasoby

- Inwentarz offline to 248 zasobów o łącznym rozmiarze 15 764 433 B. Przegląd SHA-256 plików WWW nie wykazał identycznych plików do deduplikacji. Ścieżki dynamiczne zachowano. Pakiet WWW nie zawiera ZIP-ów, logów QA ani plików podpisu.
- Pomiary przeglądarki obejmują DOMContentLoaded, cache oraz stertę JS. Sterta JS pomija zdekodowane obrazy i pamięć procesu WebView. Szczegóły pomiaru są w logu `offline-final.txt`. Rozmiar gotowego APK i zimny start na Androidzie są niezmierzone.
- **Brakujący zasób** — `www/immersion-art/npc/kael.webp`, sylwetka 1024×1536 px (2:3), WebP RGBA z alfą, zgodna z zatwierdzonym portretem i skalą pozostałych NPC. Obie rozmowy z Kaelem dostępne są przez „Spotkania w Gildii”.
- Assety ilustracyjne i odstępstwa dla prototypów 06/07 pozostają niezweryfikowane bez referencji. Brakujące materiały referencyjne nie są kopiowane do WWW.

## Status rejestru końcowego odbioru

| Pozycja rejestru | Stan |
|---|---|
| Tryb immersyjny i safe-area | Dopracowano obsługę fokusu, klawiatury i insetów dialogu; fizyczny Android NOT RUN |
| Sylwetki i portrety NPC | Sprawdzono panoramy i dotychczasowe warstwy; Kael BLOCKED do dostarczenia zasobu |
| Tła dialogów | PASS w testach narratora i istniejących scen NPC; wizualny odbiór wszystkich kontekstów pozostaje otwarty |
| Przyciski przy krawędziach | Dodatkowe insety dialogu; gesty, wycięcia i rzeczywista klawiatura NOT RUN |
| 04 Pamięć i propozycje | Stronicowanie pamięci i propozycji Kaela; testy mock PASS, skrajne wysokości paneli pozostają otwarte |
| 05 Długie zlecenia i grupy Dziennika | Przejście przez długi zapis PASS, pełny Zero-scroll FAIL |
| 05 Rozbudowane menu i ekwipunek | Standardowa nawigacja PASS, sytuacje z wieloma otwartymi panelami pozostają otwarte |
| 06 Prototyp Kroniki | BLOCKED |
| 06 Zgodność graficzna i ilustracje | BLOCKED bez zatwierdzonych referencji |
| 06 Przewijanie paneli biblioteki | Statystyki stronicowane, awaryjne przewijanie panelu pozostaje |
| 06 Natywny eksport | TXT/HTML w Chromium PASS, Android NOT RUN |
| 07 Android i lifecycle | Symulacja Chromium PASS, urządzenie NOT RUN |
| 07 Odsłuch i balans kanałów | NOT RUN |
| 07 Płynność, pamięć, temperatura i bateria | NOT RUN |
| 07 Prototyp Atmosphere | BLOCKED |
| 07 Wszystkie 13 profili | Parametry w Chromium PASS, odsłuch i fizyczny Android NOT RUN |

## Checklista fizycznego Androida

- [ ] Zrobić szyfrowaną kopię przed aktualizacją i potwierdzić identyfikator Dev, 0.26.0 (2600) oraz dotychczasowy certyfikat.
- [ ] Zainstalować APK jako aktualizację i sprawdzić postęp, dane gracza, migrację oraz odtworzenie na syntetycznej kopii.
- [ ] Sprawdzić gest przy krawędzi, powrót pasków, Wstecz na kolejnych poziomach, wycięcia, klawiaturę, fokus i obrót.
- [ ] Sprawdzić wszystkie lokacje, Tablicę, dostępność akcji oraz skrajne przypadki Zero-scroll i dużą czcionkę.
- [ ] Sprawdzić zimne uruchomienie, przejście w tło, blokadę, wznowienie i ponowny start offline.
- [ ] Sprawdzić arkusz udostępniania TXT/HTML obu ksiąg, anulowanie i treść eksportu.
- [ ] Odsłuchać 13 profili i głosy na głośniku, słuchawkach i Bluetooth. Porównać FPS, pamięć, temperaturę i baterię w sesjach 15–30 minut.
- [ ] Porównać Kronikę i Atmosphere z zatwierdzonymi prototypami po uzyskaniu dostępu do materiałów.
