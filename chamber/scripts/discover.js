import { places } from '../data/discover.mjs';

const grid = document.querySelector('#discover-grid');
const visitMessage = document.querySelector('#visit-message');
const dialog = document.querySelector('#place-dialog');
const dialogTitle = document.querySelector('#place-dialog-title');
const dialogDetail = document.querySelector('#place-dialog-detail');
const closeButton = document.querySelector('.place-dialog .close-button');

export function countDays(firstDate, lastDate) {
  const dayInMilliseconds = 1000 * 60 * 60 * 24;
  return Math.floor((lastDate - firstDate) / dayInMilliseconds);
}

function displayVisitMessage() {
  const storedVisit = localStorage.getItem('lastVisit');
  const today = Date.now();
  let message = '';

  if (storedVisit === null) {
    message = 'Welcome! Let us know if you have any questions.';
  } else {
    const days = countDays(Number(storedVisit), today);

    if (days < 1) {
      message = 'Back so soon! Awesome!';
    } else if (days === 1) {
      message = 'You last visited 1 day ago.';
    } else {
      message = `You last visited ${days} days ago.`;
    }
  }

  visitMessage.textContent = message;
  localStorage.setItem('lastVisit', today);
}

function displayPlaces() {
  for (let i = 0; i < places.length; i++) {
    const place = places[i];
    const card = document.createElement('article');

    card.classList.add('discover-card', `card-${i + 1}`);
    card.innerHTML = `
      <h2 class="card-name">${place.name}</h2>
      <figure class="card-photo">
        <img src="${place.image}" alt="${place.alt}" loading="lazy" width="300" height="200">
      </figure>
      <address class="card-address">${place.address}</address>
      <p class="card-text">${place.description}</p>
      <button class="learn-button">Learn More</button>
    `;

    card.querySelector('.learn-button').addEventListener('click', () => {
      dialogTitle.textContent = place.name;
      dialogDetail.textContent = place.detail;
      dialog.showModal();
    });

    grid.appendChild(card);
  }
}

closeButton.addEventListener('click', () => {
  dialog.close();
});

displayVisitMessage();
displayPlaces();
