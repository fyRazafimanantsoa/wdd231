const directoryContainer = document.querySelector('#directory-container');
const gridButton = document.querySelector('#grid-btn');
const listButton = document.querySelector('#list-btn');

gridButton.addEventListener('click', () => {
  directoryContainer.classList.add('grid-view');
  directoryContainer.classList.remove('list-view');
  gridButton.classList.add('active');
  listButton.classList.remove('active');
});

listButton.addEventListener('click', () => {
  directoryContainer.classList.add('list-view');
  directoryContainer.classList.remove('grid-view');
  listButton.classList.add('active');
  gridButton.classList.remove('active');
});

async function getMembers() {
  try {
    const response = await fetch('data/members.json');
    const members = await response.json();
    displayMembers(members);
  } catch (error) {
    directoryContainer.innerHTML = '<p>Member directory is unavailable right now.</p>';
  }
}

function displayMembers(members) {
  directoryContainer.innerHTML = '';

  for (let i = 0; i < members.length; i++) {
    const member = members[i];
    const memberDiv = document.createElement('article');

    memberDiv.classList.add('business-card');

    memberDiv.innerHTML = `
      <div class="card-header">
        <h2>${member.name}</h2>
        <p class="tagline">${member.tagline}</p>
      </div>
      <div class="card-body">
        <div class="card-image">
          <img src="${member.image}" alt="${member.name} logo" loading="lazy" width="100" height="100">
        </div>
        <div class="card-info">
          <p><strong>EMAIL:</strong> ${member.email}</p>
          <p><strong>PHONE:</strong> ${member.phone}</p>
          <p><strong>URL:</strong> <a href="${member.website}" target="_blank" rel="noopener">${member.website}</a></p>
        </div>
      </div>
      <div class="card-description">
        <p>${member.description}</p>
      </div>
    `;

    directoryContainer.appendChild(memberDiv);
  }
}

getMembers();
