# LidocaineShop • czytnik PWA

Lekki czytnik LidocaineShop otwiera teksty katalogu i pozwala obracać dostępne modele cząsteczek. Wyszukuje nazwę, numer CAS lub tytuł. Do archiwum filmów, dokumentów PDF i pełnych wizualizacji przeznaczony jest pakiet ZIM w wydaniu tego repozytorium.

## Na telefonie

1. Otwórz oficjalny czytnik w Safari na iOS lub w przeglądarce z obsługą PWA na Androidzie. [Czytnik LidocaineShop](https://lidocaineshop.com/wp-content/plugins/oca-public-reader-20261215/index.html)
2. Wybierz „Dodaj do ekranu początkowego” lub „Zainstaluj aplikację”. Otwórz nową ikonę.
3. Wybierz „Pobierz wydanie offline”. Poczekaj na komunikat „Gotowe offline”, odłącz internet i otwórz ponownie. Usunięcie danych przeglądarki usuwa zapisane wydanie.

## Własny hosting

Rozpakuj archiwum PWA i opublikuj zawartość katalogu `pwa/` w jednym katalogu serwera HTTPS. Otwórz jego `index.html`. Wszystkie pliki muszą być serwowane spod tej samej domeny, a pliki JavaScript z prawidłowym typem MIME. Na komputerze możesz sprawdzić aplikację lokalnie w katalogu zawierającym folder `pwa/`.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Otwórz `http://localhost:8000/pwa/index.html`. Obsługa offline wymaga HTTPS lub localhost oraz włączonych service workers i Cache Storage. Podgląd pliku HTML w GitHubie pokazuje kod. Aplikację uruchamia się pod adresem wystawionym przez serwer.

## Źródło i wydanie

Kod interfejsu, ikony, manifest i model obrotu cząsteczek pochodzą z publicznego czytnika LidocaineShop. W oficjalnej domenie czytnik pobiera aktualne opublikowane rekordy z publicznych źródeł WordPress, katalogu produktów LidocaineShop oraz atlasu LidocaineShop. Na innym hostingu źródłem jest lokalny plik `edition.json` z 15 grudnia 2026 r. Przed zapisem aplikacja sprawdza jego SHA-256. Katalog działa także wtedy, gdy serwer statyczny nie obsługuje WordPressa.

Przenośne wydanie zawiera **1519 pozycji**: 864 artykuły, 129 produktów, 502 rekordy atlasu i 24 strony informacyjne. W 500 rekordach atlasu dostępne są dane modelu. Plik zawiera publiczne pola tekstowe i geometrię. Pominięto trzy publiczne strony obsługujące konto, koszyk i zamówienie. Eksport nie obejmuje danych klientów ani treści zamówień. Wersja przenośna zachowuje datę wykonania zrzutu. Ponowne pobranie z tego samego wydania dostarcza tę samą treść.
