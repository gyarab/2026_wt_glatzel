const obrazky = [
  'img/cat1.jpg',
  'img/cat2.jpg',
  'img/cat3.jpg',
  'img/cat4.jpg',
  'img/cat5.jpg',
  'img/cat6.jpg',
  'img/cat7.jpg',
  'img/cat8.jpg'
];

const kartyData = [...obrazky, ...obrazky];
kartyData.sort(() => Math.random() - 0.5);

const hraciPlocha = document.getElementById('hraci-plocha');

let prvniKarta = null;
let druhaKarta = null;
let zamknuto = false;

kartyData.forEach((cestaObrazku, index) => {
  const sloupec = document.createElement('div');
  sloupec.classList.add('col');

  const karta = document.createElement('div');
  karta.classList.add('karta');
  karta.dataset.obrazek = cestaObrazku;

  const img = document.createElement('img');
  img.src = cestaObrazku;
  img.alt = `Obrázek kočky ${index + 1}`;

  karta.appendChild(img);

  karta.addEventListener('click', () => {
    if (zamknuto || karta.classList.contains('otocena') || karta === prvniKarta) {
      return;
    }

    karta.classList.add('otocena');

    if (!prvniKarta) {
      prvniKarta = karta;
      return;
    }

    druhaKarta = karta;

    if (prvniKarta.dataset.obrazek === druhaKarta.dataset.obrazek) {
      prvniKarta = null;
      druhaKarta = null;
    } else {
      zamknuto = true;

      setTimeout(() => {
        prvniKarta.classList.remove('otocena');
        druhaKarta.classList.remove('otocena');
        prvniKarta = null;
        druhaKarta = null;
        zamknuto = false;
      }, 1000);
    }
  });

  sloupec.appendChild(karta);
  hraciPlocha.appendChild(sloupec);
});
