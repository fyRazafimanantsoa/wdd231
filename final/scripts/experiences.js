import { initNav, updateYear, updateLastModified } from './site.js';

const DATA_FILES = ['data/hotels.json', 'data/activities.json'];
const FAVOURITES_KEY = 'otellyFavorites';

const state = {
  type: 'all',
  destination: 'all',
  savedOnly: false,
  favourites: readFavourites(),
  items: [],
  lastFocusedId: null
};

function readFavourites() {
  const stored = localStorage.getItem(FAVOURITES_KEY);

  if (stored === null) {
    return [];
  }

  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function writeFavourites() {
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(state.favourites));
}

async function loadItems() {
  const responses = await Promise.all(DATA_FILES.map((file) => fetch(file)));

  responses.forEach((response) => {
    if (!response.ok) {
      throw new Error(`Could not load ${response.url} (${response.status})`);
    }
  });

  const [hotels, activities] = await Promise.all(responses.map((response) => response.json()));
  return hotels.concat(activities);
}

function formatMeta(item) {
  const price = `€${item.price}`;

  if (item.type === 'hotel') {
    return `${price} per night · rated ${item.rating} out of 5`;
  }

  return `${price} per person · ${item.duration}`;
}

function formatType(item) {
  return item.type === 'hotel' ? 'Hotel' : 'Activity';
}

function visibleItems() {
  return state.items.filter((item) => {
    const matchesType = state.type === 'all' || item.type === state.type;
    const matchesDestination = state.destination === 'all' || item.destination === state.destination;
    const matchesSaved = !state.savedOnly || state.favourites.includes(item.id);

    return matchesType && matchesDestination && matchesSaved;
  });
}

function cardMarkup(item) {
  const isSaved = state.favourites.includes(item.id);
  const savedClass = isSaved ? 'card saved' : 'card';
  const pressed = String(isSaved);
  const heart = isSaved ? '♥' : '♡';
  const action = isSaved ? 'Remove from saved experiences' : 'Save this experience';

  return `
    <article class="${savedClass}" data-id="${item.id}">
      <div class="card-image">
        <img src="${item.image}" alt="${item.alt}" width="${item.width}" height="${item.height}" loading="lazy">
        <span class="card-type">${formatType(item)}</span>
        <button class="favourite-button" type="button" data-action="save" data-id="${item.id}" aria-pressed="${pressed}" aria-label="${action}: ${item.name}">${heart}</button>
      </div>
      <div class="card-body">
        <p class="card-destination">${item.destination}</p>
        <h3>${item.name}</h3>
        <p class="card-meta">${formatMeta(item)}</p>
        <p>${item.description}</p>
        <div class="card-actions">
          <button class="button" type="button" data-action="detail" data-id="${item.id}">View details</button>
        </div>
      </div>
    </article>
  `;
}

function updateSummary(showing) {
  const summary = document.querySelector('#summary');
  const savedCount = state.favourites.length;

  if (state.savedOnly && showing.length === 0) {
    summary.textContent = 'You have not saved any experience yet. Use the heart on a card to keep it.';
    return;
  }

  const ofTotal = showing.length === state.items.length ? `all ${state.items.length}` : `${showing.length} of ${state.items.length}`;
  const savedPart = savedCount === 0 ? 'nothing saved yet' : `${savedCount} saved`;

  summary.textContent = `Showing ${ofTotal} experiences · ${savedPart}`;
}

function render() {
  const container = document.querySelector('#cards-container');
  const showing = visibleItems();

  container.innerHTML = showing.map(cardMarkup).join('');
  updateSummary(showing);
}

function toggleFavourite(id) {
  const index = state.favourites.indexOf(id);

  if (index === -1) {
    state.favourites.push(id);
  } else {
    state.favourites.splice(index, 1);
  }

  writeFavourites();
  render();
}

function openDialog(id) {
  const item = state.items.find((entry) => entry.id === id);

  if (item === undefined) {
    return;
  }

  const dialog = document.querySelector('#item-dialog');
  const image = document.querySelector('#dialog-image');

  image.src = item.image;
  image.alt = item.alt;
  image.width = item.width;
  image.height = item.height;

  document.querySelector('#dialog-title').textContent = item.name;
  document.querySelector('#dialog-meta').textContent = `${formatType(item)} in ${item.destination} · ${formatMeta(item)}`;
  document.querySelector('#dialog-detail').textContent = item.detail;

  state.lastFocusedId = id;
  dialog.showModal();
  document.querySelector('#dialog-close').focus();
}

function setActiveFilter(button, groupSelector) {
  document.querySelectorAll(groupSelector).forEach((other) => {
    const isActive = other === button;
    other.classList.toggle('active', isActive);
    other.setAttribute('aria-pressed', String(isActive));
  });
}

function initFilters() {
  document.querySelectorAll('[data-type]').forEach((button) => {
    button.addEventListener('click', () => {
      state.type = button.dataset.type;
      setActiveFilter(button, '[data-type]');
      render();
    });
  });

  document.querySelectorAll('[data-destination]').forEach((button) => {
    button.addEventListener('click', () => {
      state.destination = button.dataset.destination;
      setActiveFilter(button, '[data-destination]');
      render();
    });
  });

  const savedToggle = document.querySelector('#saved-toggle');

  savedToggle.addEventListener('click', () => {
    state.savedOnly = !state.savedOnly;
    savedToggle.classList.toggle('active', state.savedOnly);
    savedToggle.setAttribute('aria-pressed', String(state.savedOnly));
    render();
  });
}

function initCards() {
  const container = document.querySelector('#cards-container');

  container.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    if (button === null) {
      return;
    }

    if (button.dataset.action === 'save') {
      toggleFavourite(button.dataset.id);
    }

    if (button.dataset.action === 'detail') {
      openDialog(button.dataset.id);
    }
  });
}

function initDialog() {
  const dialog = document.querySelector('#item-dialog');

  document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    const trigger = document.querySelector(`[data-action="detail"][data-id="${state.lastFocusedId}"]`);

    if (trigger !== null) {
      window.setTimeout(() => trigger.focus(), 0);
    }
  });
}

function showError(error) {
  const container = document.querySelector('#cards-container');
  container.innerHTML = `<p class="error">Sorry, the hotels and activities could not be loaded. Please check your connection to the internet and reload the page.</p>`;
  document.querySelector('#summary').textContent = 'The list is unavailable right now.';
  console.error(error);
}

async function init() {
  initNav();
  updateYear();
  updateLastModified();
  initFilters();
  initCards();
  initDialog();

  try {
    state.items = await loadItems();
    render();
  } catch (error) {
    showError(error);
  }
}

init();
