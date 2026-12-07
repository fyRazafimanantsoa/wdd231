import { initNav, updateYear } from './site.js';
import { displayVisitMessage } from './visits.js';

initNav();
updateYear();
displayVisitMessage(document.querySelector('#visit-message'));
