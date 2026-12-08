const MENU_ICON = '☰';
const CLOSE_ICON = '✕';

export function initNav() {
  const navButton = document.querySelector('#nav-button');
  const navBar = document.querySelector('#nav-bar');

  if (navButton === null || navBar === null) {
    return;
  }

  navButton.addEventListener('click', () => {
    const isOpen = navBar.classList.toggle('show');
    navButton.setAttribute('aria-expanded', String(isOpen));
    navButton.textContent = isOpen ? CLOSE_ICON : MENU_ICON;
  });
}

export function updateYear() {
  const year = document.querySelector('#current-year');

  if (year !== null) {
    year.textContent = new Date().getFullYear();
  }
}

export function updateLastModified() {
  const lastModified = document.querySelector('#last-modified');

  if (lastModified !== null) {
    lastModified.textContent = document.lastModified;
  }
}
