const infoButtons = document.querySelectorAll('.info-button');
const closeButtons = document.querySelectorAll('.close-button');

document.querySelector('#timestamp').value = new Date().toISOString();

for (let i = 0; i < infoButtons.length; i++) {
  infoButtons[i].addEventListener('click', () => {
    const modal = document.querySelector('#' + infoButtons[i].dataset.modal);
    modal.showModal();
  });
}

for (let i = 0; i < closeButtons.length; i++) {
  closeButtons[i].addEventListener('click', () => {
    const modal = closeButtons[i].closest('dialog');
    modal.close();
  });
}
