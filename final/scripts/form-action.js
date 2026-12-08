import { initNav, updateYear, updateLastModified } from './site.js';

const FIELDS = [
  { parameter: 'name', element: 'out-name' },
  { parameter: 'email', element: 'out-email' },
  { parameter: 'phone', element: 'out-phone' },
  { parameter: 'destination', element: 'out-destination' },
  { parameter: 'date', element: 'out-date' },
  { parameter: 'travellers', element: 'out-travellers' },
  { parameter: 'message', element: 'out-message' }
];

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatTravellers(value) {
  const count = Number(value);

  if (Number.isNaN(count)) {
    return value;
  }

  return count === 1 ? '1 traveller' : `${count} travellers`;
}

function formatValue(parameter, value) {
  if (value === null || value.trim() === '') {
    return 'Not provided';
  }

  if (parameter === 'date') {
    return formatDate(value);
  }

  if (parameter === 'travellers') {
    return formatTravellers(value);
  }

  return value;
}

function fillSummary() {
  const parameters = new URLSearchParams(window.location.search);
  const hasRequest = parameters.toString() !== '';
  const intro = document.querySelector('#summary-intro');
  const name = parameters.get('name');

  FIELDS.forEach(({ parameter, element }) => {
    document.querySelector(`#${element}`).textContent = formatValue(parameter, parameters.get(parameter));
  });

  if (!hasRequest) {
    intro.textContent = 'No request details were found. Fill in the contact form to send us your trip.';
    return;
  }

  if (name !== null && name.trim() !== '') {
    intro.textContent = `Thank you, ${name.trim()}. Here are the details we received.`;
  } else {
    intro.textContent = 'Thank you. Here are the details we received.';
  }
}

initNav();
updateYear();
updateLastModified();
fillSummary();
