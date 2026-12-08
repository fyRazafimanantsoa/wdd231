import { initNav, updateYear, updateLastModified } from './site.js';

const NOTES = {
  'Antananarivo': 'Two full days let you see Ambohimanga, the Rova, and the Analakely market without rushing.',
  'Nosy Be': 'Between July and October the humpback whales pass the island; snorkelling is good all year.',
  'Morondava': 'The baobabs are best at sunrise and sunset. Bring a torch: power cuts are common in town.',
  'Antananarivo and Nosy Be': 'Fly between the two: the road south is long. Allow three days in the capital and four on the island.',
  'Morondava and Nosy Be': 'Start in Morondava for the baobabs, then fly back through the capital to reach Nosy Be.',
  'Not sure yet': 'No problem. Tell us what you enjoy and we will suggest the combination that suits your dates.'
};

function updateNote() {
  const select = document.querySelector('#destination');
  const note = document.querySelector('#destination-note');
  const text = NOTES[select.value];

  if (text === undefined) {
    note.textContent = 'Choose a destination to read a note about it.';
    return;
  }

  note.textContent = text;
}

function setMinimumDate() {
  const dateInput = document.querySelector('#start-date');
  const today = new Date();
  const offset = new Date(today.getTime() - today.getTimezoneOffset() * 60000);

  dateInput.min = offset.toISOString().slice(0, 10);
}

initNav();
updateYear();
updateLastModified();
setMinimumDate();
updateNote();

document.querySelector('#destination').addEventListener('change', updateNote);
