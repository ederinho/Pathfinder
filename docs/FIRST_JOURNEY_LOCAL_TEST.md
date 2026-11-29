# Pathfinder — lokalny odbiór Ksiąg I–II

Użyj folderu `www` z bieżącej gałęzi albo rozpakowanej paczki testowej. Serwer obsługuje tylko pliki statyczne. Kampania autorska działa lokalnie i nie potrzebuje konta, AI ani backendu.

## Windows 10

1. Rozpakuj paczkę do nowego katalogu. Otwórz w nim PowerShell. W katalogu ma znajdować się folder `www`.
2. Uruchom serwer Pythona w tym oknie i pozostaw je otwarte:

   ```powershell
   py -3 -m http.server 8257 --bind 127.0.0.1 --directory www
   ```

   Jeśli używasz polecenia `python` zamiast launchera `py`, uruchom `python -m http.server 8257 --bind 127.0.0.1 --directory www`.
3. W osobnym oknie PowerShell otwórz nowy profil Edge albo Chrome. Poniższy przykład sam użyje dostępnej instalacji w standardowej lokalizacji:

   ```powershell
   $pfBrowser = @(
     "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
     "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
     "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
   ) | Where-Object { Test-Path $_ } | Select-Object -First 1
   $pfProfile = Join-Path $env:TEMP ('pathfinder-books-test-' + [guid]::NewGuid())
   & $pfBrowser "--user-data-dir=$pfProfile" "http://127.0.0.1:8257/"
   ```

   Możesz też otworzyć nowy profil z menu przeglądarki i wejść na `http://127.0.0.1:8257/`. Zachowaj nazwę profilu lub wartość `$pfProfile`, jeśli chcesz wznowić próbę po zamknięciu okna.
4. Po uruchomieniu wybierz „Pomiń na razie” w ekranie pochodzenia. Następnie przejdź do **Świat → Ostatnia Latarnia → Rozpocznij kampanię**. Używaj tej samej pisowni adresu i portu przy wznawianiu.
5. Zakończ serwer klawiszami **Ctrl+C** w pierwszym oknie. Dotychczasowa aplikacja i jej profil zachowują swój osobny magazyn danych. Testowy profil możesz zachować do kolejnej sesji.

## Linux i macOS

Uruchom w rozpakowanym katalogu `python3 -m http.server 8257 --bind 127.0.0.1 --directory www`. Otwórz `http://127.0.0.1:8257/` w nowym profilu przeglądarki i rozpocznij kampanię z Ostatniej Latarni.

Jeśli port jest zajęty, użyj np. 8258 w serwerze i w adresie. Zmiana portu tworzy osobny magazyn IndexedDB. W testowym profilu można sprawdzać kampanię przy fizycznie odłączonym internecie, lokalny serwer nadal odpowiada. Wyłączanie opcji sieci w DevTools może odciąć również serwer na `127.0.0.1`.
