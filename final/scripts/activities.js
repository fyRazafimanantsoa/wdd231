import { initNav, updateYear } from './site.js';

const cardsContainer = document.querySelector('#cards-container');
const dialog = document.querySelector('#item-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogTitle = document.querySelector('#dialog-title');
const dialogMeta = document.querySelector('#dialog-meta');
const dialogDetail = document.querySelector('#dialog-detail');
const closeButton = document.querySelector('#item-dialog .close-button');
const filterButtons = document.querySelectorAll('.filter-button');

let activities = [];

function cardTemplate(activity) {
  return `
    <article class="card">
      <img src="${activity.image}" alt="${activity.alt}" loading="lazy" width="${activity.width}" height="${activity.height}">
      <div class="card-content">
        <h3>${activity.name}</h3>
        <p class="card-destination">${activity.destination}</p>
        <p class="card-meta">&euro;${activity.price} per person &middot; ${activity.duration}</p>
        <p>${activity.description}</p>
        <button class="learn-button" data-id="${activity.id}">Learn More</button>
      </div>
    </article>
  `;
}

function openDialog(id) {
  const activity = activities.find((item) => item.id === id);

  dialogImage.src = activity.image;
  dialogImage.alt = activity.alt;
  dialogTitle.textContent = activity.name;
  dialogMeta.textContent = `${activity.destination} · €${activity.price} per person · ${activity.duration}`;
  dialogDetail.textContent = activity.detail;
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
    displayCards(activities);
  } else {
    displayCards(activities.filter((activity) => activity.destination === destination));
  }
}

async function loadActivities() {
  try {
    const response = await fetch('data/activities.json');

    if (!response.ok) {
      throw new Error(`Response error: ${response.status}`);
    }

    activities = await response.json();
  } catch {
    cardsContainer.innerHTML = '<p class="error">Sorry, we could not load the activities right now. Please refresh the page or come back later.</p>';
    return;
  }

  const savedFilter = localStorage.getItem('otellyActivityFilter');
  const validFilter = activities.some((activity) => activity.destination === savedFilter);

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
    localStorage.setItem('otellyActivityFilter', destination);
  });
});

closeButton.addEventListener('click', () => {
  dialog.close();
});

initNav();
updateYear();
loadActivities();
