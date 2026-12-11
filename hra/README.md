# Pexeso

Autor: [Tvoje Jméno Příjmení]

Jednoduché kočičí pexeso v HTML, Bootstrapu a JavaScriptu. Zatím je to rozpracovaná verze na kontrolní den: funguje mřížka, generování karet a otáčení dvojic. Počítadlo tahů/skóre/času, konec hry a tlačítko Nová hra budou následovat dál.

## Jak hra funguje

- **Na začátku:** z pole 8 obrázků udělám 16 karet (každý obrázek 2×), zamíchám je a přes JS (`createElement`, `appendChild`) je vložím na plochu. Všechny jsou na začátku zakryté (bez třídy `otocena`).
- **Po kliknutí:** hráč kliká a hledá stejné dvojice. Pokud se zrovna nečeká na otočení různých karet (`zamknuto`), karta už není otočená a nekliká se znovu na tu samou první kartu, přidá se jí třída `otocena` a ukáže se obrázek.
  - **První karta:** uložím ji do `prvniKarta` a čekám na druhou.
  - **Druhá karta:** uložím ji do `druhaKarta` a porovnám oba obrázky (`dataset.obrazek`).
  - **Stejné:** nechám je otočené, vynuluju `prvniKarta` a `druhaKarta` a hraje se dál.
  - **Různé:** na 1 sekundu (`1000 ms`) zamknu klikání (`zamknuto = true`), pak obě karty otočím zpět (`remove('otocena')`), vynuluju výběr a zase odemknu.
- **Počítání (tahy / skóre / čas):** zatím se nic nepočítá, v další verzi chci přidat počítání tahů (případně i skóre nebo čas).
- **Konec hry:** zatím není hotový, hra má skončit ve chvíli, kdy jsou otočené a spárované všechny páry (všech 16 karet).
- **Nová hra:** zatím není hotová, má resetovat rozehranou hru i počítadla, znovu zamíchat karty a začít od začátku.

## Rozhraní a responzivita

Stránka je zatím v hrubém rozpracovaném stavu:
- **Navbar:** horní lišta s odkazy na: (`uvod`, `hra`, `pravidla`), na menších displejích se sbalí do hamburgeru.
- **Úvod (`#uvod`):** základní úvod k doplnění.
- **Hra (`#hra`):** hrací plocha (`#hraci-plocha`) s 16 kartami v `.container`. Mřížka má 4 sloupce (`row-cols-4`) a od `md` 6 sloupců (`row-cols-md-6`).
- **Pravidla (`#pravidla`):** hrubý popis pravidel k doplnění.
- **Patička (`footer`):** jméno autora.

## Wireframy

![Wireframe desktop](wireframe-desktop.jpg)

![Wireframe mobil](wireframe-mobil.jpg)

## Assets

Obrázky v `hra/img/` (malá písmena, bez diakritiky a mezer, zmenšené):
- `img/cat1.jpg` – kočka 1 na kartu pexesa (Pinterest)
- `img/cat2.jpg` – kočka 2 na kartu pexesa (Pinterest)
- `img/cat3.jpg` – kočka 3 na kartu pexesa (Pinterest)
- `img/cat4.jpg` – kočka 4 na kartu pexesa (Pinterest)
- `img/cat5.jpg` – kočka 5 na kartu pexesa (Pinterest)
- `img/cat6.jpg` – kočka 6 na kartu pexesa (Pinterest)
- `img/cat7.jpg` – kočka 7 na kartu pexesa (Pinterest)
- `img/cat8.jpg` – kočka 8 na kartu pexesa (Pinterest)

## Zdroje a AI
- **Obrázky:** Pinterest (`cat1.jpg` – `cat8.jpg`)
- **Podklady:** zadání v repozitáři kurzu, dokumentace k Bootstrapu a MDN
- **AI:** Gemini – pomohl s vysvětlit rozpracovaný kód. Pomohl mi ho opravovat, aby splnil zadání kontrolního terminu.
