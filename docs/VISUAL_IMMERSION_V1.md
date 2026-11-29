# Pathfinder — Visual & Immersion v1.0

Lokalna gałąź `feature/visual-integration-v0.1`, źródło aplikacji w `www/`. Zachowano aplikację 0.24.3 build 2403 oraz dotychczasowe archiwum, grafy, zasady podróży, ledger i integrację AI. Ilustracje są osobnymi warstwami pod treścią. Księgi poza dniami 1–7 zachowują dotychczasową implementację.

## Lokacje

| ID aplikacji | Panorama | Przejście i punkty interakcji |
|---|---|---|
| `hall` | 01 Sala Gildii | Kael, Silas, Lita, Tablica, Kram, Archiwum, komnata, dziedziniec. Po prawej skróty do kampanii, usług i Dziennika. |
| `market` | 02 Kram Rovana | Handel i powrót do Sali. Zachowano sklep i postoje rozmów. |
| `archive` | 03 Archiwum Edrana | Pogawędka z Edranem po poznaniu, Kronika, powrót. Kronikarz pozostaje na liście działań. |
| `chamber` | 04 Komnata Wędrowca | Pamiętnik, karta postaci, Sala. Kompas i pozostałe działania na liście. |
| `sanctuary` | 05 pracownia | Istniejące Sanktuarium, Wyrocznia i powrót. Bieżąca identyfikacja i dawny portret Wyroczni. |
| `courtyard` | 06 Dziedziniec | Tarek po poznaniu, Sala i atlas. |
| `road` | 07 Brzeziny | Neri i dojścia do poznanych miejsc. Zastane wejście na szlak i warunki kampanii. |
| `workshop`, `herbalist` | 08 Warsztat Torvena, 09 Dom Miry | Pogawędka i powrót po rozegraniu odpowiednio II.03 i II.05. |
| `bridge`, `mill`, `stone` | 10 Stary most, 11 Stary młyn, 12 Kamień pod korzeniami | Powrót do Brzezin. Dostęp po rozegraniu odpowiednio II.07, II.15 i II.09. Dodatkowe tła w odpowiednich scenach. |

Współrzędne są zapisane w [rejestrze hotspotów](../www/immersion-world-921.js), zaś przypisanie ilustracji i scen w [rejestrze oprawy](../www/immersion-art-921.js). Geografia atlasu pozostaje dotychczasowa. Obszar przycisku jest odrębny od ilustracji. Na urządzeniach w pionie do wszystkich odkrytych działań prowadzi też lista. Natywny klawisz Wstecz wymaga sprawdzenia na urządzeniu.

## Offline i odtworzenie testów

Pierwsze połączenie kompletuje pamięć podręczną plików statycznych przez service workera. Nie wymaga demontażu bazy zapisów. Otwarte karty kończą pracę na dotychczasowej wersji. Nowa wersja przejmuje kontrolę po zamknięciu poprzednich kart. Android korzysta z zasobów lokalnych Capacitor, rejestracja workera webowego jest tam pomijana.

Po zmianie plików objętych SRI odśwież integralność, a następnie wykaz plików offline.

```bash
node scripts/build-android.cjs --check-only --refresh-integrity
python scripts/update-offline-inventory.py
node scripts/build-android.cjs --check-only
python scripts/update-offline-inventory.py --check
python -m http.server 8299 --bind 127.0.0.1 --directory www
```

W drugim terminalu:

```bash
python scripts/test-immersion-ui.py http://127.0.0.1:8299/
python scripts/test-first-journey.py
```

## Braki oprawy

Kael używa dotychczasowego portretu w ramce. Nowa referencja Kaela ma tło i pakiet nie dostarcza gotowej sylwetki z alfą. Sylwetka Veyry i portrety Berena, Luciena, Roderika i Sorena pozostają w paczce źródłowej. Ich wprowadzenie wymaga odpowiednich scen lub odblokowania tożsamości. Dla obecnych ekranów przy nieudanym załadowaniu ilustracji pozostaje czytelny układ z listą działań. W kolejnych iteracjach można dopracować dodatkowe animacje otoczenia, audio, pozycje sceniczne i pełny pomiar pamięci zdekodowanych grafik na telefonie.

### Do uzupełnienia w Living World

| Zasób | Status | Użycie |
| --- | --- | --- |
| `www/immersion-art/npc/kael.webp` | Brak. Potrzebna pełna sylwetka Kaela w WebP z przezroczystym tłem (kanał alfa), zgodna z zatwierdzonym portretem i skalą istniejących sylwetek NPC. | Warstwa postaci w Sali Gildii. Do czasu dostarczenia grafiki obie ścieżki rozmowy z Kaelem pozostają dostępne w menu „Spotkania w Gildii”. |
