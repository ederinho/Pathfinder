# P0-08 · audyt ustawień przed implementacją

Baza: `feature/living-locations-v0.25.2`, Pathfinder 0.27.0 (2700). Zakres tej pracy obejmuje audyt. Bez zmian ustawień, backendu i polityk prywatności.

## Inwentarz

| Kategoria | Widoki | Funkcje do zachowania |
|---|---:|---|
| Ogólne | 1 | Wibracje nagród i zapamiętanie preferencji |
| Obraz | 1 | Efekty interfejsu, niezależna animacja tekstu, oszczędzanie baterii |
| Audio | 1 | Cztery kanały, cztery przełączniki i cztery suwaki z procentami |
| AI i pamięć | 6 | Informacje o AI, konfiguracja transportu w Androidzie, profil, cele, preferencje i pamięć Wyroczni; lokalny zapis i komunikat błędu |
| Prywatność | 2 | Informacja o zapisie lokalnym i zakresie wysyłki do dostawcy AI; zgody zależne od konkretnej konsultacji |
| Zapisy | 2 | Eksport i import pełnej kopii, szyfrowanie, potwierdzenie przywrócenia oraz błędy zgodności |
| Aktualizacje | 1 | Wersja, build, ręczne sprawdzenie i komunikat o niedostępności |

## Ustalenia

1. **Indeks na małym ekranie.** Przy 640×360 indeks kategorii ma 14 px wewnętrznego przepełnienia w stanach ze stronicowaniem. Ostatnia pozycja jest osiągalna przez przewinięcie indeksu. Przy 869×400, 900×400 i 1024×600 indeks mieścił się w testowanych stanach.
2. **Formularz z klawiaturą.** Z atrapą mostu Android widoki Połączenie i Autoryzacja mieściły się przy 640×360. Po zmniejszeniu wysokości do 240 px formularz Połączenie wymagał ok. 94 px lokalnego przewinięcia. To symulacja Chromium. Natywna klawiatura i Keystore wymagają osobnego odbioru.
3. **Szkice pamięci.** Render przy ponownym otwarciu edytora nadpisuje pole zapamiętaną wartością z zapisu. Niezapisane zmiany mogą zniknąć po zmianie strony lub wyjściu z ustawień. Utrwalony zapis jest odczytywany z właściwego magazynu. W P0-08 trzeba rozstrzygnąć, czy zachować szkic w sesji, czy ostrzec przed jego porzuceniem.
4. **Regresja orientacji.** Istniejący skrypt `test-settings-experience.py` nadal próbuje obsługiwać ustawienia w pionie. Trzeba dostosować go do landscape-only: komunikat obrotu w pionie i weryfikacja kategorii po powrocie do poziomu.
5. **Powiązany stan.** `settings-pages-921.js` obsługuje kategorię, stronę i zapis pamięci, `server-921.js` połączenie oraz natywny magazyn tokenu. Zmiany układu muszą zachować czyszczenie pola tokenu przy opuszczeniu widoku, rozdzielenie kanałów audio, potwierdzenia kopii i wartości domyślne.

## Priorytety P0-08

- Najpierw zmieścić siedem pozycji indeksu przy 640×360 i zapewnić stabilny fokus, nawigację Wstecz i miejsce na stronicowanie.
- Ustalić zachowanie szkicu i sprawdzić edycję po zmniejszeniu przestrzeni przez klawiaturę. Długi formularz może korzystać z lokalnego przewijania.
- Ujednolicić hierarchię i wygląd przy zachowaniu istniejących przełączników, ich znaczenia i warunków dostępności.
- Powtórzyć testy trwałości pamięci i preferencji, niezależności czterech kanałów, szyfrowanej kopii i przywracania na syntetycznych danych. Transport, autoryzacja i aktualizacje w Chromium tylko z mockami albo offline.

## Zakres pomiarów

Chromium sprawdziło 14 podstron ustawień w każdej z czterech rozdzielczości poziomych. Globalne przepełnienie wyniosło 0 px we wszystkich 56 pomiarach. Sprawdzono komunikat obrotu przy 360×800 i powrót do ustawień. Fizyczny Android, rzeczywiste AI i natywne udostępnianie pozostają niezweryfikowane.
