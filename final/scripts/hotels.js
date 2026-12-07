import { initNav, updateYear } from './site.js';

const cardsContainer = document.querySelector('#cards-container');
const dialog = document.querySelector('#item-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogTitle = document.querySelector('#dialog-title');
const dialogMeta = document.querySelector('#dialog-meta');
const dialogDetail = document.querySelector('#dialog-detail');
const closeButton = document.querySelector('#item-dialog .close-button');
const filterButtons = document.querySelectorAll('.filter-button');

let hotels = [];

function cardTemplate(hotel) {
  return `
    <article class="card">
      <img src="${hotel.image}" alt="${hotel.alt}" loading="lazy" width="${hotel.width}" height="${hotel.height}">
      <div class="card-content">
        <h3>${hotel.name}</h3>
        <p class="card-destination">${hotel.destination}</p>
        <p class="card-meta">&euro;${hotel.price} per night &middot; ${hotel.rating} / 5</p>
        <p>${hotel.description}</p>
        <button class="learn-button" data-id="${hotel.id}">Learn More</button>
      </div>
    </article>
  `;
}

function openDialog(id) {
  const hotel = hotels.find((item) => item.id === id);

  dialogImage.src = hotel.image;
  dialogImage.alt = hotel.alt;
  dialogTitle.textContent = hotel.name;
  dialogMeta.textContent = `${hotel.destination} · €${hotel.price} per night · ${hotel.rating} / 5`;
  dialogDetail.textContent = hotel.detail;
  dialog.showModal();
}

function displayCards(list) {
  cardsContainer.innerHTML = list.map(cardTemplate).join('');

  cardsContainer.querySelectorAll('.learn-button').forEach((button) => {
    button.addEventListener('click', () => openDialog(Number(button.dataset.id)));
  });
}

function setFilter(destination) {
  filterButtons.forEach((button) => {
    const isMatch = button.dataset.filter === destination;
    button.classList.toggle('active', isMatch);
    button.setAttribute('aria-pressed', isMatch);
  });

  if (destination === 'all') {
    displayCards(hotels);
  } else {
    displayCards(hotels.filter((hotel) => hotel.destination === destination));
  }
}

async function loadHotels() {
  try {
    const response = await fetch('data/hotels.json');

    if (!response.ok) {
      throw new Error(`Response error: ${response.status}`);
    }

    hotels = await response.json();
  } catch {
    cardsContainer.innerHTML = '<p class="error">Sorry, we could not load the hotels right now. Please refresh the page or come back later.</p>';
    return;
  }

  const savedFilter = localStorage.getItem('otellyHotelFilter');
  const validFilter = hotels.some((hotel) => hotel.destination === savedFilter);

  if (validFilter) {
    setFilter(savedFilter);
  } else {
    setFilter('all');
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const destination = button.dataset.filter;

    setFilter(destination);
    localStorage.setItem('otellyHotelFilter', destination);
  });
});

closeButton.addEventListener('click', () => {
  dialog.close();
});

initNav();
updateYear();
loadHotels();
