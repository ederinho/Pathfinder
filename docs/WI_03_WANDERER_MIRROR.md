# WI-03 — Lustro Wędrowca

Odbiór wizualny czterech etapów w Chromium zatwierdzony. Pathfinder Dev 0.27.0 (2700).

- Sylwetka, Wygląd, Ubiór i Tożsamość korzystają ze wspólnej sceny lustra. Kamera skaluje panoramę, maskowane odbicie i ramę razem. Komnata Wędrowca pozostaje osobną lokacją świata.
- Renderer M02/F01 składa zapisaną twarz, fryzurę, zarost, kolor oraz strój. Kolor dotyczy warstw włosów i zarostu. Lniany strój, strój na szlak i strój z kamizelką są kosmetyczne. Faktycznie założone wyposażenie pochodzi z bieżącego zapisu.
- Starsze zapisy bez koloru i stroju używają oryginalnego wyglądu. Szkic zapisuje etap i wybory lokalnie. Potwierdzenie tożsamości korzysta z istniejącego zapisu IndexedDB.
- `openWandererMirror({onDone})`, eksport z `www/app-921.js`, otwiera lustro bez ekranu pośredniego. Po udanym zapisie i zamknięciu przekazuje `{name, hybrid}`. Wywołujący zachowuje kontrolę nad nawigacją. Przetestowano z Komnaty, z powrotem do tej samej lokacji. Hotspot lustra i nowy prolog pozostają zadaniami integracyjnymi.

## Weryfikacja

- `scripts/test-creator-scene.py`: oba warianty sylwetki, cztery etapy, warianty wyglądu, kolory, cofanie, wszystkie trzy stroje, szkic, geometria maski i kamer, reduced-motion oraz zero-scroll w 640 × 360, 869 × 400 i 1024 × 600. Porównanie pikseli płótna potwierdza identyczny strój i wygląd przed przejściem z Ubioru do Tożsamości i po nim.
- `scripts/test-hybrid-m02.py` i `scripts/test-hybrid-f01.py`: walidacja imienia, zapis i restart, odzyskanie szkicu, rzeczywiste widoki postaci i ekwipunku, starszy zapis oraz współistnienie kosmetycznego stroju z posiadanym płaszczem w 640 × 360 i 869 × 400.
- Wszystkie kontrole SRI i inwentarza offline przeszły. Symulacja zmniejszenia widocznej wysokości do 205 px sprawdza dostęp do pola imienia, zatwierdzenia i zapisu szkicu.
- Natywna klawiatura i płynność animacji w Android WebView wymagają osobnego odbioru na urządzeniu. Chromium rejestrował medianę odstępu rAF 16,7 ms podczas przejść, z pojedynczymi większymi odstępami.
