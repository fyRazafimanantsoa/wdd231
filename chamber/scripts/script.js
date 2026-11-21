const navButton = document.querySelector('#nav-button');
const navBar = document.querySelector('#nav-bar');
const currentYear = new Date().getFullYear();

document.getElementById("last-modified").innerHTML = document.lastModified;
document.getElementById("current-year").textContent = currentYear;

navButton.addEventListener('click', () => {
  navButton.classList.toggle('show');
  navBar.classList.toggle('show');
});
