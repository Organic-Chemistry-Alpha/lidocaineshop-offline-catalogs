# Spis plików źródłowych

**LidocaineShop · Katalog offline** · [Wydanie v2026.12.15](https://github.com/Organic-Chemistry-Alpha/lidocaineshop-offline-catalogs/releases/tag/v2026.12.15)

Kod do samodzielnego uruchomienia czytnika znajduje się w katalogu [pwa/](pwa/). Plik [index.html](index.html) w katalogu głównym obsługuje odtwarzanie filmów PL i EN. [Dane publiczne czytnika](pwa/edition.json) są migawką odrębną od pełnego katalogu w instalatorach.

## Źródła instalatorów

Wydawca udostępnił źródła i narzędzia wspólne dla obu katalogów. W archiwum `Katalogi-offline-narzedzia.zip` znajdują się m.in. `windows/setup.py`, `desktop/build.py`, `desktop/server.go`, `android/src/Catalog.java`, `android/build.py` oraz `ios/build_zim.py`. Do odtworzenia wejściowej migawki z pliku `LidocaineShop-Android.apk` służy `extract_snapshot.py`. Procedura jest w instrukcji PDF. [Pobierz źródła i skrypty budowania](https://github.com/Organic-Chemistry-Alpha/store-installation-downloads/releases/download/offline-2026.12.15/Katalogi-offline-narzedzia.zip) · [Wydanie źródłowe](https://github.com/Organic-Chemistry-Alpha/store-installation-downloads/releases/tag/offline-2026.12.15) · [Instrukcja](Katalogi-offline-instrukcja-1.1.pdf)

SHA-256 archiwum narzędzi: `850f07860f5050199f82bc5330984b6035841a2bd5dccf7196bc465735f4df5b`.

## Kod i pliki wejściowe w repozytorium

- [index.html](index.html)
- [pwa/app.css](pwa/app.css)
- [pwa/app.webmanifest](pwa/app.webmanifest)
- [pwa/index.html](pwa/index.html)
- [pwa/reader.js](pwa/reader.js)
- [pwa/sw.js](pwa/sw.js)

## Weryfikacja plików

Plik [SHA256SUMS](SHA256SUMS) zawiera sumy SHA-256 wszystkich plików śledzonych w tej rewizji, z wyjątkiem samego wykazu. Obejmuje także dokumentację, licencje, dane i media. Uruchom w katalogu głównym kopii pobranej z GitHuba:

```sh
sha256sum -c SHA256SUMS
```

W katalogu z pobranymi plikami wydania użyj [SHA256SUMS.txt](SHA256SUMS.txt). Na macOS do obu zestawień możesz użyć `shasum -a 256 -c NAZWA_PLIKU`.
