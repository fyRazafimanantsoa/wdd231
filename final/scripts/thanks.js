import { initNav, updateYear } from './site.js';

const params = new URLSearchParams(window.location.search);

document.querySelector('#visitor-name').textContent = params.get('name') ?? 'traveler';
document.querySelector('#visitor-email').textContent = params.get('email') ?? '';
document.querySelector('#visitor-destination').textContent = params.get('destination') ?? 'Not decided yet';
document.querySelector('#visitor-message').textContent = params.get('message') ?? '';
document.querySelector('#request-date').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

initNav();
updateYear();
