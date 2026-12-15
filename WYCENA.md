# LidocaineShop offline · wycena wykonania przez polską firmę

**15 grudnia 2026 r. · PLN netto · koszt usługi dla jednej witryny**

**7 010 zł netto** to środkowy budżet na wydanie LidocaineShop przy dostępie do gotowych pakietów i wspólnych narzędzi OCA. W tej kwocie firma opracowuje osobną migawkę dla lekkiego czytnika PWA, sprawdza jego działanie po odłączeniu sieci, nagrywa materiał z LidocaineShop, przygotowuje wersje PL/EN i publikuje komplet w GitHub. **26 000 zł netto** to środkowy koszt odtworzenia całego rozwiązania dla LidocaineShop od początku, gdy dostępne są treści sklepu, ale narzędzia eksportu i pakiety trzeba dopiero zbudować. Poniższe dwa budżety są alternatywne.

## Zakres jednego katalogu

Wydawca podaje dla LidocaineShop **129 pozycji katalogowych, 839 artykułów, 502 rekordy sekcji naukowej, 500 zestawów modeli, 25 języków sekcji naukowej i 21 istniejących filmów** w pełnej migawce. Sześć plików dystrybucyjnych LidocaineShop ma od ok. **612 do 631 MiB** każdy. Zawierają wspólne treści, dlatego eksport danych i kontrola odwołań są wycenione jeden raz. Lekka PWA korzysta z osobnego zrzutu przeznaczonego do lokalnego odczytu tekstów i modeli. Pełny katalog na iOS można otwierać jako ZIM w aplikacji Kiwix. [Wydanie źródłowe i lista pakietów](https://github.com/Organic-Chemistry-Alpha/store-installation-downloads/releases/tag/offline-2026.12.15)

W obu wariantach zamawiający dostarcza prawa do wykorzystania istniejących tekstów, tłumaczeń, modeli, zdjęć i filmów. Produkcja **nowych** materiałów obejmuje dwa filmy instruktażowe, po jednym w języku polskim i angielskim, oraz odpowiadające im dwie zapętlone animacje. Do wersji językowych wykorzystuje się wspólne nagrania z interfejsu LidocaineShop. Budowa źródłowego sklepu, produkcja 21 filmów katalogowych oraz koszty pierwszej witryny OCA pozostają poza tym zakresem.

## 1. Pierwsze wydanie od początku

Programista przygotowuje eksport z istniejącej witryny, narzędzia budowania pakietów i czytnik. Zespół wydaje EXE, PKG, DEB, RUN, APK i ZIM wraz z lekką PWA, dokumentacją i materiałami PL/EN.

| Praca | Oszczędny | Środkowy | Wymagający |
|---|---:|---:|---:|
| Eksport treści i multimediów, odwołania lokalne, kompletność migawki | 12 h | 20 h | 34 h |
| Wspólna nawigacja offline, indeks wyszukiwania i powiązania z modelami | 8 h | 14 h | 24 h |
| Windows EXE z instalatorem i skrótami | 4 h | 6 h | 9 h |
| macOS PKG z lokalną aplikacją uruchamiającą katalog | 4 h | 7 h | 12 h |
| Linux DEB i RUN z jednego zestawu plików | 4 h | 7 h | 11 h |
| Android APK z pełną zawartością do pracy bez sieci | 6 h | 10 h | 17 h |
| iOS PWA z własną migawką, ikoną i zapisem w urządzeniu | 7 h | 12 h | 20 h |
| ZIM i kontrola odczytu w Kiwix | 3 h | 5 h | 8 h |
| Repozytorium i GitHub Release, instrukcje, sumy SHA-256 i odnośniki | 3 h | 5 h | 9 h |
| **Razem prace techniczne** | **51 h** | **86 h** | **144 h** |
| QA, próby instalacji i działania bez sieci, kontrola plików po publikacji | 10 h | 18 h | 28 h |
| Scenariusz, nagrania, montaż PL/EN, napisy lub plansze i dwie pętle | 8 h | 14 h | 22 h |
| **Łącznie** | **69 h** | **118 h** | **194 h** |

| Koszt pierwszego wydania | Oszczędny | Środkowy | Wymagający |
|---|---:|---:|---:|
| Prace techniczne | 51 h × 180 zł = 9 180 zł | 86 h × 230 zł = 19 780 zł | 144 h × 280 zł = 40 320 zł |
| QA | 10 h × 150 zł = 1 500 zł | 18 h × 190 zł = 3 420 zł | 28 h × 230 zł = 6 440 zł |
| Media | 8 h × 150 zł = 1 200 zł | 14 h × 200 zł = 2 800 zł | 22 h × 250 zł = 5 500 zł |
| **Łącznie netto** | **11 880 zł** | **26 000 zł** | **52 260 zł** |

Samodzielne odtworzenie LidocaineShop obejmuje te same etapy co przygotowanie od początku katalogu OCA. Większy rozmiar archiwów LidocaineShop zwiększa głównie czas transferu. Założenie kosztowe opiera się na czasie pracy człowieka przy eksporcie, pakowaniu i testach.

## 2. Wydanie z użyciem narzędzi OCA i gotowych pakietów

W tym wariancie sześć pakietów LidocaineShop jest już gotowych i ma znane sumy kontrolne, a firma ma dostęp do wspólnego kodu czytnika i narzędzi wydawniczych OCA. Zlecenie obejmuje osobny zrzut dla PWA LidocaineShop oraz końcową publikację i odbiór.

| Praca w tym zleceniu | Oszczędny | Środkowy | Wymagający |
|---|---:|---:|---:|
| Inwentaryzacja sześciu paczek, ich pobranie i porównanie SHA-256 | 2 h | 3 h | 5 h |
| Konfiguracja czytnika i samodzielny zrzut LidocaineShop dla PWA, zasoby, wersjonowanie lokalnej pamięci | 4 h | 7 h | 12 h |
| Osobne repozytorium, README, GitHub Release, pliki do pobrania, dokumentacja i odnośniki | 4 h | 6 h | 10 h |
| **Razem prace techniczne** | **10 h** | **16 h** | **27 h** |
| QA migawki PWA, zapis na urządzeniu, ponowne otwarcie bez sieci, próba wyszukiwania i kontrola linków wydania | 4 h | 7 h | 12 h |
| Nowe ujęcia i napisy z LidocaineShop, warianty PL i EN oraz dwie animacje z wykorzystaniem istniejącej oprawy | 6 h | 10 h | 16 h |
| **Łącznie** | **20 h** | **33 h** | **55 h** |

| Koszt wydania z ponownym użyciem | Oszczędny | Środkowy | Wymagający |
|---|---:|---:|---:|
| Prace techniczne | 10 h × 180 zł = 1 800 zł | 16 h × 230 zł = 3 680 zł | 27 h × 280 zł = 7 560 zł |
| QA | 4 h × 150 zł = 600 zł | 7 h × 190 zł = 1 330 zł | 12 h × 230 zł = 2 760 zł |
| Media | 6 h × 150 zł = 900 zł | 10 h × 200 zł = 2 000 zł | 16 h × 250 zł = 4 000 zł |
| **Łącznie netto** | **3 300 zł** | **7 010 zł** | **14 320 zł** |

Odbiór tego wariantu powinien potwierdzić, że zapisany czytnik potrafi znaleźć i otworzyć treści LidocaineShop po odłączeniu sieci, pobrane pakiety zgadzają się z manifestem, a instrukcje prowadzą do właściwych formatów dla danego systemu. Jeśli sumy kontrolne są zgodne, można ponownie wykorzystać potwierdzenia testów właściwe dla dokładnie tych binariów. Pełną matrycę nowych testów instalacyjnych na sprzęcie klienta wycenia się według liczby wymaganych konfiguracji.

## Założenia i stawki

Dolny scenariusz zakłada kompletne źródła i poprawne archiwa, środkowy jedną rundę poprawek, a górny dodatkową pracę przy zależnościach offline, testach lub lokalizacji materiałów. Każdy budżet powstał z sumy godzin pomnożonych przez stawkę odpowiedniej roli. Granice łączą dolne lub górne założenia dotyczące liczby godzin i cen usług.

- **Programowanie.** Polski software house PIXLAB publikuje swój zakres **180–280 zł netto/h**. Wycena stosuje 180, 230 i 280 zł netto/h. [PIXLAB – modele rozliczeń i wycena projektu](https://pixlab.pl/faq)
- **Kontrola jakości.** Opracowanie Devstock dla rynku polskiego podaje dla QA **150–280 zł netto/h**. Przyjęto 150, 190 i 230 zł netto/h dla prac instalacyjnych, regresji i testów offline. [Devstock – stawki ról w software house](https://devstock.pl/blog/aplikacje-webowe-i-mobilne/ile-kosztuje-aplikacja-2026-widelki-czynniki-modele/)
- **Postprodukcja.** Oferta M2 Media podaje montaż podstawowy od **150 zł netto/h**, a pełną edycję z napisami lub grafikami od **250 zł netto/h**. Dla całego procesu obejmującego również nagrania ekranu przyjęto odpowiednio 150, 200 i 250 zł netto/h. [M2 Media – oferta postprodukcji, część 6](https://m2media.pl/wp-content/uploads/2025/07/Oferta-studio-podcastowe-M2-Media.pdf#page=8)

Cenniki sprawdzono 15 grudnia 2026 r. Opłaty certyfikacyjne, komercyjny podpis Windows, notaryzacja macOS, konta dystrybucyjne i ewentualne świadczenie utrzymania wymagają odrębnej wyceny. Rozpowszechnienie gotowego APK zachowuje jego istniejący podpis. Budżet dla iOS obejmuje PWA i odczyt ZIM w Kiwix. Przygotowanie natywnej aplikacji do App Store byłoby odrębnym zleceniem. Podane kwoty stanowią koszt odtworzenia lub wydania o określonym zakresie, bez VAT.
