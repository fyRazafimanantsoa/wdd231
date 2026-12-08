import { initNav, updateYear, updateLastModified } from './site.js';
import { displayVisitMessage } from './visits.js';

initNav();
updateYear();
updateLastModified();

const visitMessage = document.querySelector('#visit-message');

if (visitMessage !== null) {
  displayVisitMessage(visitMessage);
}
