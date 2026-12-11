# Pexeso

Autor: Ondřej Glatzel

Jednoduché kočičí pexeso v HTML, Bootstrapu a JavaScriptu. Zatím je to rozpracovaná verze na kontrolní den: funguje mřížka, přiřazování karet a otáčení dvojic. Počítadlo tahů, skóre nebo čas, konec hry a tlačítko Nová hra budou následovat dál.

## Jak hra funguje

- **Na začátku:** v HTML je připravených 16 karet v mřížce. V JS vezmu pole 8 obrázků, zdvojím ho na 16 položek (`[...obrazky, ...obrazky]`), náhodně zamíchám (`.sort(() => Math.random() - 0.5)`) a jednotlivým kartám přiřadím obrázek (`img.src` a `dataset.obrazek`). Všechny karty jsou na začátku zakryté (bez třídy `otocena`).
- **Po kliknutí:** hráč kliká na karty a hledá stejné dvojice. Pokud zrovna neběží pauza při neshodě (`zamknuto`), karta ještě není otočená (`otocena`) a nekliklo se znovu na tu samou první kartu, přidá se jí třída `otocena` a ukáže se obrázek.
  - **První karta:** uložím ji do `prvniKarta` a čekám na druhou.
  - **Druhá karta:** porovnám její obrázek (`karta.dataset.obrazek`) s `prvniKarta.dataset.obrazek`.
  - **Stejné:** nechám obě karty otočené, vynuluju `prvniKarta` na `null` a hraje se dál.
  - **Různé:** na 1 sekundu (`1000 ms`) zamknu klikání (`zamknuto = true`), uložím si odkaz na předchozí kartu a vynuluju `prvniKarta`. Po uplynutí času oběma kartám odeberu třídu `otocena` a nastavím `zamknuto = false`.
- **Počítání (tahy / skóre / čas):** zatím se nic nepočítá, v další verzi chci přidat počítání tahů (případně i skóre nebo čas).
- **Konec hry:** zatím není hotový, hra má skončit ve chvíli, kdy jsou otočené a spárované všechny páry (všech 16 karet).
- **Nová hra:** zatím není hotová, má resetovat rozehranou hru i počítadla, znovu zamíchat karty a začít od začátku.

## Rozhraní a responzivita

Stránka je zatím v hrubém rozpracovaném stavu:
- **Navbar:** horní lišta s odkazy na sekce (`uvod`, `hra`, `pravidla`), na menších displejích se sbalí do hamburgeru (`navbar-expand-md`).
- **Úvod (`#uvod`):** základní úvod k doplnění.
- **Hra (`#hra`):** hrací plocha (`#hraci-plocha`) se 16 kartami v `.container` (aby nevznikal vodorovný posuvník). Mřížka má 4 sloupce (`row-cols-4`) a karty mají v CSS `aspect-ratio: 1 / 1`, aby byly čtvercové.
- **Pravidla (`#pravidla`):** hrubý popis pravidel k doplnění.
- **Patička (`footer`):** jméno autora.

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
- **AI:** Gemini – pomohl mi vysvětlit rozpracovaný kód a opravit ho tak, aby splňoval zadání kontrolního termínu.
