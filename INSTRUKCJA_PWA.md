# TaskList AK na iPhone'a (PWA + OneDrive)

Aplikacja działa w Safari jako strona dodana do ekranu początkowego. Zadania są zapisywane w pamięci telefonu
i (po skonfigurowaniu) synchronizowane z plikami JSON w Twoim OneDrive.

## 1. Rejestracja aplikacji w Microsoft Entra (jednorazowo, ok. 5 minut)

1. Wejdź na <https://entra.microsoft.com> → **Applications → App registrations → New registration**
   (przy koncie prywatnym: <https://portal.azure.com> → *Microsoft Entra ID* → *App registrations*).
2. Nazwa: `TaskList AK`. **Supported account types**: wybierz wariant z kontami osobistymi i/lub organizacyjnymi
   (zależnie od tego, gdzie masz OneDrive). Konto firmowe może wymagać zgody administratora.
3. **Redirect URI**: platforma **Single-page application (SPA)**, adres: `https://xthomx.github.io/TaskList_AK/`
   (dokładnie taki, z ukośnikiem na końcu; ten sam adres pokaże okno „OneDrive" w aplikacji).
4. Po utworzeniu skopiuj **Application (client) ID**.
5. **API permissions → Add → Microsoft Graph → Delegated**: `Files.ReadWrite` (offline_access jest dodawane automatycznie).

## 2. Instalacja na iPhonie

1. Otwórz w **Safari** adres `https://xthomx.github.io/TaskList_AK/`.
2. Udostępnij → **Dodaj do ekranu początkowego**.
3. Uruchom aplikację z ikony → ☰ → **OneDrive** → wklej Client ID → **Zaloguj**.

## 3. Pliki w OneDrive

* Kalendarz **grupowy**: `TaskListAK/grupowy.json` — ten sam format i to samo scalanie zmian co w programie na Windows.
  Na komputerze wskaż ten plik jako plik grupowy (Pliki → Grupowy → Otwórz), używając folderu zsynchronizowanego z OneDrive
  (np. `C:\Users\...\OneDrive\TaskListAK\grupowy.json`).
* Kalendarz **prywatny**: `TaskListAK/prywatny.json` (włączony domyślnie) — Twoje zadania na wielu urządzeniach.
  Na komputerze: Pliki → Kalendarz prywatny → „Połącz z plikiem prywatnym w chmurze…" (lub „Utwórz…") i wskaż
  `...\OneDrive\TaskListAK\prywatny.json`. Lokalizację możesz zmienić w dowolnej chwili (Odłącz i połącz z innym plikiem).
  Excel (jeśli go używasz) działa jak dotąd, niezależnie od tego pliku.

## Synchronizacja automatyczna

Po zalogowaniu aplikacja synchronizuje się sama: przy otwarciu, po powrocie do aplikacji i co minutę. Stan widać w panelu bocznym
(„☁ Zsynchronizowano o …"); dotknięcie wskaźnika synchronizuje od razu. Gdy logowanie wygaśnie (po 24 h), aplikacja próbuje je
odnowić sama, bez pytań (najwyżej raz na 30 minut). Jeśli się nie uda, wskaźnik zmienia się na czerwony „⚠" — dotknij go i zaloguj się.

## 4. Tryb tylko do odczytu (podgląd bez edycji)

W oknie **OneDrive** zaznacz **Tryb tylko do odczytu**. Aplikacja pokazuje wtedy zadania, ale niczego nie zmienia:
znikają przyciski dodawania, usuwania, edycji, przeciągania i zaznaczania, a kliknięcie zadania otwiera podgląd.
Nic nie jest zapisywane do OneDrive.

* **Bez logowania do Entra:** w trybie tylko do odczytu pojawiają się przyciski **Wczytaj plik Prywatny…** i
  **Wczytaj plik Grupowy…**. Wybierz plik JSON w aplikacji **Pliki** (OneDrive), np. `TaskListAK/prywatny.json`.
  Aby odświeżyć dane, wskaż plik ponownie (plik musi być pobrany na telefon).
* **Z logowaniem:** jeśli zalogujesz się do OneDrive, aplikacja co minutę tylko odczytuje pliki i odświeża podgląd.
* Wyłączenie trybu przywraca zwykłą pracę (edycję i synchronizację dwukierunkową).

## Ograniczenia

* Przypomnienia (okienko + dźwięk) działają tylko, gdy aplikacja jest otwarta (iOS nie pozwala stronie dzwonić w tle).
* Token logowania w aplikacjach typu SPA wygasa po 24 h — wtedy trzeba kliknąć **Zaloguj** ponownie (dane nie giną).
* Wczytywanie plików .msg/.eml i Excela działa tylko w programie na Windows.
