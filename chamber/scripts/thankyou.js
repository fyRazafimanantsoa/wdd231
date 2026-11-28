const params = new URLSearchParams(window.location.search);
const timestamp = params.get('timestamp');

document.querySelector('#first-name').textContent = params.get('fname') || 'Not provided';
document.querySelector('#last-name').textContent = params.get('lname') || 'Not provided';
document.querySelector('#email').textContent = params.get('email') || 'Not provided';
document.querySelector('#phone').textContent = params.get('phone') || 'Not provided';
document.querySelector('#organization').textContent = params.get('organization') || 'Not provided';

if (timestamp) {
  document.querySelector('#timestamp').textContent = new Date(timestamp).toLocaleString();
} else {
  document.querySelector('#timestamp').textContent = 'Not provided';
}
