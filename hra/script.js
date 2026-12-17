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

const hraciPlocha = document.getElementById('hraci-plocha');
const pocitadloTahu = document.getElementById('pocitadlo-tahu');
const pocitadloParu = document.getElementById('pocitadlo-paru');
const zpravaKonec = document.getElementById('zprava-konec');
const vysledneTahy = document.getElementById('vysledne-tahy');
const novaHraBtn = document.getElementById('nova-hra-btn');

let prvniKarta = null;
let druhaKarta = null;
let zamknuto = false;
let tahy = 0;
let nalezenePary = 0;

// Fisher-Yates zamíchání pole
function zamichatPole(pole) {
  const kopie = [...pole];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

function aktualizovatStav() {
  pocitadloTahu.textContent = tahy;
  pocitadloParu.textContent = nalezenePary;
}

function zkontrolovatKonecHry() {
  if (nalezenePary === obrazky.length) {
    vysledneTahy.textContent = tahy;
    zpravaKonec.classList.remove('d-none');
  }
}

function zpracovatKliknutiNaKartu(karta) {
  if (zamknuto || karta.classList.contains('otocena') || karta.classList.contains('spareno')) {
    return;
  }

  karta.classList.add('otocena');

  if (!prvniKarta) {
    prvniKarta = karta;
    return;
  }

  druhaKarta = karta;
  tahy += 1;
  aktualizovatStav();

  const jeShoda = prvniKarta.dataset.obrazek === druhaKarta.dataset.obrazek;

  if (jeShoda) {
    prvniKarta.classList.add('spareno');
    druhaKarta.classList.add('spareno');
    nalezenePary += 1;
    aktualizovatStav();
    prvniKarta = null;
    druhaKarta = null;
    zkontrolovatKonecHry();
  } else {
    // Krátká pauza, aby šlo vidět druhou kartu před otočením zpět
    zamknuto = true;
    const kartaA = prvniKarta;
    const kartaB = druhaKarta;

    setTimeout(() => {
      kartaA.classList.remove('otocena');
      kartaB.classList.remove('otocena');
      prvniKarta = null;
      druhaKarta = null;
      zamknuto = false;
    }, 1000);
  }
}

function inicializovatHru() {
  prvniKarta = null;
  druhaKarta = null;
  zamknuto = false;
  tahy = 0;
  nalezenePary = 0;

  zpravaKonec.classList.add('d-none');
  aktualizovatStav();
  hraciPlocha.innerHTML = '';

  const balicek = zamichatPole([...obrazky, ...obrazky]);

  balicek.forEach((cestaObrazku, index) => {
    const sloupec = document.createElement('div');
    sloupec.classList.add('col');

    const karta = document.createElement('div');
    karta.classList.add('karta');
    karta.dataset.obrazek = cestaObrazku;
    karta.setAttribute('role', 'button');
    karta.setAttribute('tabindex', '0');
    karta.setAttribute('aria-label', `Karta ${index + 1}`);

    const img = document.createElement('img');
    img.src = cestaObrazku;
    img.alt = `Kočka ${index + 1}`;

    karta.appendChild(img);
    karta.addEventListener('click', () => zpracovatKliknutiNaKartu(karta));
    karta.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        zpracovatKliknutiNaKartu(karta);
      }
    });

    sloupec.appendChild(karta);
    hraciPlocha.appendChild(sloupec);
  });
}

novaHraBtn.addEventListener('click', inicializovatHru);

inicializovatHru();
