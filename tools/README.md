# Audyt publicznej witryny gry

Wymagany jest Node.js 22.19 lub nowszy. Uruchom polecenia w katalogu głównym repozytorium.
Skrypt sprawdza sześć adresów na GitHub Pages w obrębie `/archon-www/`.
Pomija strony, dla których nie potwierdził odpowiedzi HTTP 200, dokumentu HTML i zgodnego adresu kanonicznego.

```sh
node tools/pagespeed.mjs --check
```

## PageSpeed Insights

W projekcie Google z włączonym [PageSpeed Insights API](https://developers.google.com/speed/docs/insights/v5/get-started) sprawdź dostępny limit zapytań.
Ustaw zmienną środowiskową `PAGESPEED_API_KEY` dla procesu Node.js. Przechowuj klucz poza repozytorium i plikami strony. Narzędzie przekazuje go w nagłówku do API Google.

```sh
node tools/pagespeed.mjs --mobile
node tools/pagespeed.mjs
```

Pierwsze polecenie wykonuje do sześciu pomiarów telefonów. Drugie wykonuje do dwunastu pomiarów, najpierw telefonów, później komputerów.
Wybierz jedno z nich. Po odmowie dostępu lub przekroczeniu limitu Google skrypt zatrzymuje dalsze zapytania.
HTTP 429 z API dotyczy dostępu do usługi pomiarowej. Wyniki kontroli samej witryny są oznaczone jako `Site`.

## Lighthouse w lokalnym Chrome

Do niezależnego pomiaru produkcji bez klucza Google potrzebny jest Chrome.
Zainstaluj lokalne zależności jednorazowo, a następnie uruchom audyt.

```sh
npm install --prefix tools --no-save --no-package-lock lighthouse@13.8.0 chrome-launcher@1.2.3
node tools/pagespeed.mjs --lighthouse
```

Opcja `--mobile` działa również w tym trybie. Wyniki Lighthouse zależą od obciążenia komputera.
Przy dużym rozrzucie powtórz serię i porównaj mediany czasów.

### Porównanie wersji językowych na telefonie

Pierwsze polecenie porównuje strony główne, drugie strony „Twarzą w twarz”.

```sh
node tools/pagespeed.mjs --lighthouse --compare-home
node tools/pagespeed.mjs --lighthouse --compare-duel
```

Skrypt otwiera dwie osobne sesje Chrome. W pierwszej mierzy strony w kolejności EN, PL, PL, EN, w drugiej PL, EN, EN, PL.
Oba języki trafiają dzięki temu na każdą pozycję dokładnie raz. Po ośmiu pomiarach skrypt podaje mediany oceny wydajności, LCP i czasu blokowania głównego wątku (TBT).
Numer na początku nazwy pliku oznacza kolejność pomiaru. Jeśli próba się nie powiedzie, skrypt nie wylicza median z niepełnej serii.

## Odczyt wyników

Skrypt wypisuje źródło, urządzenie, identyfikator strony i cztery oceny w kolejności wydajność, dostępność, dobre praktyki i SEO.
LCP podaje w milisekundach. Wskazany na początku katalog tymczasowy zawiera raporty Lighthouse w formacie JSON.
Kod wyjścia różny od zera oznacza, że co najmniej jedna kontrola lub próba pomiaru się nie powiodła.
