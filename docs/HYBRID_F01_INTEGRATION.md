# Hybrid 2D — integracja F01

Pathfinder Dev 0.27.0 (2700). Punkt odniesienia z poprawkami P0 i integracją M02 to `61a6db3`.

## Zakres integracji

- F01 korzysta ze wspólnego renderera M02. Baza i 16 nakładek to oryginalne pliki RGBA 1024 × 1536 z eksportu, z kalibracją zapisaną w pikselach. Stan ukrycia warstw w edytorze nie ogranicza ich dostępności w rendererze.
- Obie rękawice wybiera się w rendererze jako jedną pozycję. Przód i tył płaszcza są wybierane razem. Istniejący Płaszcz Wędrowca rozwiązuje grafikę zgodnie z zapisaną sylwetką. Pozostałe nakładki są dostępne w katalogu renderera. Zakres przedmiotów dostępnych graczowi wynika nadal z istniejących zasad własności.
- F01 korzysta z istniejących pól zapisu wyglądu. Schemat zapisu, grafiki i kalibracja M02 oraz logika gospodarki pozostają bez zmian.

## Wyniki weryfikacji

- **PASS — Chromium, 640 × 360 i 869 × 400.** Kreator F01, zapis wyglądu w IndexedDB, otwarcie Karty Wędrowca po ponownym uruchomieniu, odczyt starszego zapisu, założenie i zdjęcie płaszcza oraz zachowanie zakupu i historii rozliczeń.
- **PASS — test renderera F01.** Dekodowanie i renderowanie 16 nakładek, sprawdzenie kolejności i kompatybilności 5120 kombinacji warstw oraz 40 pełnych renderów kombinacji twarzy, włosów i stroju.
- **PASS — regresja M02.** Kreator, karta, wyposażenie i wznowienie w obu rozdzielczościach, 19 nakładek oraz 48 renderowanych kombinacji wyglądu.
- **PASS — zasoby.** Integralność ZIP, zgodność bajtowa wszystkich 17 plików PNG F01 z eksportem, zgodność inwentarza offline i kontrola SRI. Sprawdzenie inwentarza obejmuje pliki i ich sumy.
- **NOT RUN — fizyczny Android.**

Testy Chromium uruchamia się skryptami `scripts/test-hybrid-f01.py` i `scripts/test-hybrid-m02.py`. Oba wymagają lokalnego serwera WWW obsługującego `www/` na porcie 8287 i przyjmują ścieżkę istniejącego katalogu na zrzuty.

## Otwarte kwestie

- `FACE-03` i `BELT-01` dla F01 są nieobecne w eksporcie i pozostają niezarejestrowane.
- Przy 869 × 400 licznik dnia i złota częściowo nachodzi na zakładkę Ekwipunek.
- Integracja techniczna F01 jest zaakceptowana. Odbiór wizualny kreatora, Karty Wędrowca i ekwipunku pozostaje otwarty do osobnego etapu przebudowy.
