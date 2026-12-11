const obrazky = [
  'img/cat1.jpg', 'img/cat2.jpg', 'img/cat3.jpg', 'img/cat4.jpg',
  'img/cat5.jpg', 'img/cat6.jpg', 'img/cat7.jpg', 'img/cat8.jpg'
];

const kartyData = [...obrazky, ...obrazky].sort(() => Math.random() - 0.5);
const karty = document.querySelectorAll('#hraci-plocha .karta');

let prvniKarta = null;
let zamknuto = false;

karty.forEach((karta, i) => {
  const cesta = kartyData[i];
  const img = karta.querySelector('img');

  karta.dataset.obrazek = cesta;
  img.src = cesta;
  img.alt = `Kočka ${i + 1}`;

  karta.addEventListener('click', () => {
    if (zamknuto || karta.classList.contains('otocena') || karta === prvniKarta) {
      return;
    }

    karta.classList.add('otocena');

    if (!prvniKarta) {
      prvniKarta = karta;
      return;
    }

    if (prvniKarta.dataset.obrazek === karta.dataset.obrazek) {
      prvniKarta = null;
      return;
    }

    zamknuto = true;
    const predchoziKarta = prvniKarta;
    prvniKarta = null;

    setTimeout(() => {
      predchoziKarta.classList.remove('otocena');
      karta.classList.remove('otocena');
      zamknuto = false;
    }, 1000);
  });
});
