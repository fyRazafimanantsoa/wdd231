export function initNav() {
  const navButton = document.querySelector('#nav-button');
  const navBar = document.querySelector('#nav-bar');

  navButton.addEventListener('click', () => {
    navBar.classList.toggle('show');

    if (navBar.classList.contains('show')) {
      navButton.textContent = '✕';
    } else {
      navButton.textContent = '☰';
    }
  });
}

export function updateYear() {
  document.querySelector('#current-year').textContent = new Date().getFullYear();
}
