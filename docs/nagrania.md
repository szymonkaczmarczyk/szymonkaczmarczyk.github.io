# Nagrania projektów

Każdy projekt ma jedno nagranie **poziome** 16:10. Strona pokazuje je w całości na każdym ekranie, także na telefonie, bez wycinania środka (decyzja właściciela 2026-11-07). Stan na 2026-12-01: wszystkie 16 projektów nagrane od nowa z perspektywy użytkownika (`~/portfolio-narzedzia/nagraj-pov.mjs`, scenariusze w `scenariusze-pov.mjs`). Kilwater ma też starsze nagranie z telefonu (390x748) na ekran telefonu w ilustracji biurka. odloti i Operandi są nagrane z publicznych stron (`https://odloti.com/` i `https://operandi-systems.com/pl/`), reszta z lokalnych serwerów.

## Jak powstają nagrania

- Nagranie nie idzie w czasie rzeczywistym. Zegar strony jest zatrzymany (Playwright `clock`), a każda klatka to osobny zrzut po przesunięciu zegara, animacji CSS i wideo na stronie dokładnie o 1/120 s (wspólne funkcje w `klatki.mjs`). Dzięki temu nie ma zgubionych ani zdublowanych klatek.
- Widać tylko stronę i kursor. Kursor (kółko z `kursor.mjs`) stoi w spoczynku przy przewijaniu i dojeżdża do celu po lekkim łuku. Nakładki deweloperskie (pasek Astro, plakietka Next.js, nakładka błędów Vite) są ukryte stylem dodanym przed załadowaniem strony.
- Przewijanie jest ciągłe, bez zrywów. Strona rusza łagodnie (0,65 s), jedzie około 420 px/s z lekkim falowaniem tempa (±28%, okres 3 s), żeby nie wyglądało na maszynę, i hamuje przez 0,95 s. Bardzo długie strony jadą szybciej: Kilwater i Lumen 560-620 px/s, Operandi 520 px/s jednym ciągiem. Powrót w górę do linku jest szybki (do 1700 px/s, najwyżej 3,5 s).
- Scenariusz to lista kroków: postój, przewiń do elementu lub o odległość, najedź, kliknij, wybierz z listy, wpisz w pole, wypełnij pole, przeciągnij, zaczekaj na koniec ładowania. Cel spoza kadru jest najpierw dociągany przewinięciem. 1,4 s na starcie, 2 s postoju w środku głównej aktywności, 1,3 s na końcu.
- Podstrona (Enklawa, Projekt 195, LULL, Revvo, Lumen) tylko wtedy, gdy główna część trwa krócej niż 40 s.
- Losowość na stronie (`Math.random`) ma stałe ziarno z nazwy projektu, więc nagranie powtarza się co do klatki (Cyberstart losuje zawsze ten sam pierwszy mail).
- Na ładowanie danych (Race Predictor liczy predykcję na serwerze) nagranie czeka bez zapisywania klatek, więc w filmie wynik pojawia się od razu.
- Przed nagraniem jeden szybki przejazd przez całą stronę na rozgrzewkę, żeby wczytały się obrazy z lazy loadingu. odloti ma CSP bez `unsafe-inline`, więc przeglądarka nagrywająca ma włączone `bypassCSP` (tylko lokalnie, strona się nie zmienia).
- Próba bez kodowania: `PROBA=1 node nagraj-pov.mjs <projekt>` zapisuje co sekundę zrzut do `proba/`, a `node arkusz-proby.mjs <projekt>` składa z nich arkusz do przejrzenia.
- Eksport na komputer w 120 kl./s (1280 px, mp4 i webm), limit 240 kB na sekundę, nie mniej niż 3 MB. Na telefon (do 767 px) co druga klatka, czyli 60 kl./s w 640 px (mp4 H.264, 45 kB na sekundę, nie mniej niż 600 kB). Strona wczytuje wideo dopiero, gdy kadr jest na ekranie (`preload="none"`), i nie odtwarza go przy oszczędzaniu danych. Metadane usuwa `node czysc-metadane.mjs <projekt...>`.

| Projekt | Co widać | Długość | mp4 / webm (120 kl./s) |
|---|---|---|---|
| Enklawa Villas | kliknięcie „Następne rezydencje” w karuzeli, przejazd do stopki, podstrona Rezydencja na cyplu | 40,5 s | 8,74 / 8,83 MB |
| Projekt 195 | obrót globusa przeciągnięciem, przejazd do stopki, relacja z Mongolii | 42,5 s | 8,39 / 7,62 MB |
| Tankomapa | Rzeszów z listy miast, filtr ON, lista od najtańszej (na górze stacja z ceną), najechanie na pierwszą stację | 20,2 s | 2,93 / 3,80 MB |
| odloti | filtr „Ciepło”, przewinięcie listy ofert, mapa obok | 10,8 s | 1,64 / 2,73 MB |
| Operandi | samo przewijanie od góry do stopki, bez kliknięć (decyzja właściciela 2026-12-02), 520 px/s | 34,7 s | 6,85 / 7,33 MB |
| Kilwater | zakładka trasy Cyklady, wysłanie pustego formularza z komunikatami walidacji, stopka | 40,9 s | 7,07 / 8,40 MB |
| CeraLab | najechanie na Radiance Serum, przypięta sekcja produktów, proces, stopka | 21,1 s | 2,68 / 4,33 MB |
| PanRouter | symulator, szablon „Małe biuro”, tryb symulacji, pakiet testowy z PC1 do ISP krok po kroku | 21,8 s | 0,97 / 1,70 MB |
| Cyberstart | wejście w grę „Wykryj phishing”, poprawna odpowiedź z zaznaczonymi sygnałami ostrzegawczymi | 22,0 s | 2,76 / 3,90 MB |
| Esencja | najechanie na menu, „Zarezerwuj stolik”, data, godzina 19:00 i stolik T3 na planie sali | 25,0 s | 2,14 / 3,52 MB |
| Race Predictor | Polski, tor i pogoda z list, „Przewidź podium”, podium i kolejność | 21,1 s | 2,60 / 5,02 MB |
| Match Predictor | nowa wersja z 2026-12-02 (dane do 17 listopada 2026, nagrana z podglądu `football-predictor` na 8010): rywal zmieniony na Niemcy przez wyszukiwarkę, teren neutralny, dymek nad paskiem szans, przejazd do końca | 21,6 s | 1,30 / 2,65 MB |
| Claus | przykładowa umowa, „Analizuj”, wynik i lista klauzul na ekranie telefonu | 14,8 s | 0,93 / 1,64 MB |
| LULL | najechanie na kartę Rorbu Nine, stopka, karta Kumano House | 30,5 s | 5,48 / 5,58 MB |
| Revvo | wpisanie „Bilstein B16” w wyszukiwarkę setupów, Wirtualny Garaż Hondy NSX | 26,9 s | 4,42 / 6,42 MB |
| Lumen | najechanie na świecę Figa Śródziemna (zapala się), sklep przez „Sklep” i „Zobacz wszystkie” | 40,1 s | 4,08 / 6,65 MB |

Serwery większości projektów nagrywarka włącza sama (`projekty.mjs`). LULL, Revvo i Lumen muszą działać wcześniej (adresy w scenariuszach): LULL `lull` (4630), Revvo `revvo-web-prod` (3001, baza `revvo-db` w Dockerze), Lumen `lumen-api` (4300) i `lumen-web-prod` (3301, baza `lumen-postgres`).

Tankomapa ma w lokalnych danych ceny tylko z 16 stacji, dlatego nagranie pokazuje Rzeszów, gdzie jedna z nich jest w promieniu 10 km.

Rozpoznawanie tablic rejestracyjnych na razie bez nagrania (decyzja właściciela 2026-12-01): nie ma strony www, a jedyny obraz to filmy z bazy AGH z prawdziwymi tablicami.

## Wymagania techniczne

- okno 1440x900 (eksport 1280x800, proporcje 16:10 muszą się zgadzać, bo kadr na stronie ma dokładnie takie)
- bez dźwięku, mp4 H.264 z faststart i webm VP9, limity jak wyżej
- pierwsza klatka to poster, więc nagranie startuje od czystego, gotowego ekranu (bez preloadera, pustej strony i ekranu logowania)
- bez danych osobowych, kluczy, powiadomień systemowych i nakładek deweloperskich w kadrze
- pliki: `public/video/<projekt>-poziom.mp4` i `.webm` (120 kl./s), `<projekt>-poziom-640.mp4` (60 kl./s), postery `<projekt>.jpg`, `.webp` i `<projekt>-640.webp`, ekran telefonu `kilwater-pion.*`
- nagranie: `node nagraj-pov.mjs [projekt...]`, surowe pliki `surowe/<projekt>-120.mp4` i raport `.json`, eksport i plakaty: `node zamienniki-v4.mjs [projekt | projekt-640]`, metadane: `node czysc-metadane.mjs [projekt...]` (wszystko w `~/portfolio-narzedzia`). Stary rejestrator bez kursora (`nagraj-klatki.mjs`) zostaje tylko do ekranu telefonu Kilwater.

Nagrania pionowe nie są już potrzebne. Wyjątek to plakat `projekt-195-pion.jpg` i `.webp` na ekranie telefonu w ilustracji biurka.
