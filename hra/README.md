# Pexeso s kočkami

Autor: Ondřej Glatzel

Jednoduché pexeso v HTML, Bootstrapu (`6.0.0-alpha.2`) a JavaScriptu. Hráč otáčí karty s kočkami, hledá stejné dvojice, sleduje tahy a nalezené páry a po dokončení hry může začít znovu.

## Jak hra funguje

- **Na začátku:** ze seznamu 8 obrázků se udělá pole 16 položek (každý obrázek 2×), zamíchá se a přes `createElement` a `appendChild` se vygeneruje 16 karet do hrací plochy. Všechny jsou zakryté (bez třídy `otocena`), počítadla jsou na `0` a hláška o konci hry je skrytá.
- **Co hráč dělá a co se stane po kliknutí:** hráč kliká na zakryté karty a hledá stejné dvojice. Pokud zrovna neběží pauza při neshodě (`zamknuto`) a karta ještě není otočená ani spárovaná, přidá se jí třída `otocena` a ukáže se obrázek:
  - **První karta:** uloží se do `prvniKarta` a čeká se na druhou.
  - **Druhá karta:** uloží se do `druhaKarta`, přičte se `1` tah, aktualizuje se stav na stránce a porovná se `dataset.obrazek`.
  - **Stejné karty:** obě karty dostanou třídu `spareno` a zůstanou odkryté, zvýší se počet nalezených párů, vynulují se `prvniKarta` a `druhaKarta` a zkontroluje se konec hry.
  - **Různé karty:** nastaví se `zamknuto = true`, po 1 sekundě (`1000 ms`) se oběma kartám odebere třída `otocena`, vynulují se proměnné a klikání se odemkne (`zamknuto = false`).
- **Co se počítá:** počítají se **tahy** (každý otočený pár) a **nalezené páry** (`0 / 8` až `8 / 8`), obojí se průběžně vypisuje na stránku přes `textContent`.
- **Kdy hra končí:** když hráč najde všech `8` párů (`nalezenePary === 8`). Na stránce se zobrazí oznámení o konci hry s počtem tahů.
- **Co udělá Nová hra:** tlačítko **Nová hra** vynuluje rozpracované karty, zámek, tahy i páry, skryje hlášku o konci hry, znovu zamíchá karty a překreslí hrací plochu.

## Uživatelské rozhraní

Stránka má několik sekcí a přizpůsobuje se šířce obrazovky bez vodorovného posuvníku:
- **Navbar:** horní lišta s odkazy na `#uvod`, `#hra` a `#pravidla`, na menších displejích se sbalí do hamburger menu (`md:navbar-expand`).
- **Úvod (`#uvod`):** nadpis, krátký popis a tlačítko pro přesun na hru.
- **Hra (`#hra`):** počítadla tahů a párů, tlačítko **Nová hra**, hláška o konci hry a mřížka `#hraci-plocha` se 16 kartami. Na menších displejích má 4 sloupce (`row-cols-4`) a od breakpointu `md` 6 sloupců (`md:row-cols-6`). Karty mají v CSS `aspect-ratio: 1 / 1`, takže jsou pořád čtvercové.
- **Pravidla (`#pravidla`):** stručný popis pravidel hry.
- **Patička (`footer`):** jméno autora a info o projektu.

## Wireframy

![Wireframe desktop](wireframe-desktop.jpg)

![Wireframe mobil](wireframe-mobil.jpg)

## Assets

Obrázky v `hra/img/` (malá písmena, bez diakritiky a mezer, zmenšené):
- `img/cat1.jpg` – obrázek kočky 1 na kartu pexesa (Pinterest)
- `img/cat2.jpg` – obrázek kočky 2 na kartu pexesa (Pinterest)
- `img/cat3.jpg` – obrázek kočky 3 na kartu pexesa (Pinterest)
- `img/cat4.jpg` – obrázek kočky 4 na kartu pexesa (Pinterest)
- `img/cat5.jpg` – obrázek kočky 5 na kartu pexesa (Pinterest)
- `img/cat6.jpg` – obrázek kočky 6 na kartu pexesa (Pinterest)
- `img/cat7.jpg` – obrázek kočky 7 na kartu pexesa (Pinterest)
- `img/cat8.jpg` – obrázek kočky 8 na kartu pexesa (Pinterest)

Wireframy v `hra/`:
- `wireframe-desktop.png` – náčrt rozložení pro desktop
- `wireframe-mobil.png` – náčrt rozložení pro mobil

Emoji:
- `🐱` – favicon v hlavičce stránky

## Zdroje a AI
- **Obrázky:** Pinterest (`img/cat1.jpg` – `img/cat8.jpg`)
- **Podklady:** zadání projektu, dokumentace k Bootstrapu (`6.0.0-alpha.2`) a MDN
- **AI:** Gemini – pomohl s návrhem struktury, herní logikou v JS, úpravou `README.md` a vysvětlením kódu. Kódu rozumím a umím ho vysvětlit.
