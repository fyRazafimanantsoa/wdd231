const currentWeather = document.querySelector('#current-weather');
const forecastContainer = document.querySelector('#forecast');
const spotlightContainer = document.querySelector('#spotlight-container');

// Get a free key at https://home.openweathermap.org/users/sign_up
// then paste it between the quotes below.
const apiKey = 'ae319551d33a1c811524f76d19861a06';

const currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=-18.87&lon=47.55&units=metric&appid=${apiKey}`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=-18.87&lon=47.55&units=metric&appid=${apiKey}`;

async function getCurrentWeather() {
  try {
    const response = await fetch(currentUrl);
    if (response.ok) {
      const data = await response.json();
      displayCurrentWeather(data);
    } else {
      throw new Error(await response.text());
    }
  } catch (error) {
    currentWeather.innerHTML = '<p>Weather data is unavailable right now.</p>';
  }
}

function displayCurrentWeather(data) {
  const temp = Math.round(data.main.temp);
  const description = data.weather[0].description;
  const icon = data.weather[0].icon;

  currentWeather.innerHTML = `
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="" width="80" height="80">
    <div>
      <p class="current-temp">${temp}&deg;C</p>
      <p class="current-desc">${description}</p>
      <p class="current-location">Antananarivo, Madagascar</p>
    </div>
  `;
}

async function getForecast() {
  try {
    const response = await fetch(forecastUrl);
    if (response.ok) {
      const data = await response.json();
      displayForecast(data.list);
    } else {
      throw new Error(await response.text());
    }
  } catch (error) {
    forecastContainer.innerHTML = '<p>Forecast data is unavailable right now.</p>';
  }
}

function displayForecast(list) {
  forecastContainer.innerHTML = '';
  let count = 0;

  for (let i = 0; i < list.length && count < 3; i++) {
    const item = list[i];

    if (item.dt_txt.includes('12:00:00')) {
      const date = new Date(item.dt_txt);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      const temp = Math.round(item.main.temp);
      const icon = item.weather[0].icon;

      const dayDiv = document.createElement('div');
      dayDiv.classList.add('forecast-day');
      dayDiv.innerHTML = `
        <p class="forecast-date">${dayName}</p>
        <img src="https://openweathermap.org/img/wn/${icon}.png" alt="" width="50" height="50">
        <p class="forecast-temp">${temp}&deg;C</p>
      `;

      forecastContainer.appendChild(dayDiv);
      count++;
    }
  }
}

async function getSpotlights() {
  try {
    const response = await fetch('data/members.json');
    if (response.ok) {
      const members = await response.json();
      displaySpotlights(members);
    } else {
      throw new Error(await response.text());
    }
  } catch (error) {
    spotlightContainer.innerHTML = '<p>Member spotlights are unavailable right now.</p>';
  }
}

function displaySpotlights(members) {
  const qualified = [];

  for (let i = 0; i < members.length; i++) {
    if (members[i].membership === 2 || members[i].membership === 3) {
      qualified.push(members[i]);
    }
  }

  const spotlights = [];

  for (let i = 0; i < 3 && qualified.length > 0; i++) {
    const index = Math.floor(Math.random() * qualified.length);
    spotlights.push(qualified[index]);
    qualified.splice(index, 1);
  }

  spotlightContainer.innerHTML = '';

  for (let i = 0; i < spotlights.length; i++) {
    const member = spotlights[i];
    let level = 'Silver';
    let levelClass = 'silver';

    if (member.membership === 3) {
      level = 'Gold';
      levelClass = 'gold';
    }

    const card = document.createElement('article');
    card.classList.add('spotlight-card');

    card.innerHTML = `
      <div class="spotlight-header">
        <h3>${member.name}</h3>
        <p class="tagline">${member.tagline}</p>
        <span class="spotlight-level ${levelClass}">${level} Member</span>
      </div>
      <div class="spotlight-logo">
        <img src="${member.image}" alt="${member.name} logo" loading="lazy" width="240" height="131">
      </div>
      <div class="spotlight-info">
        <p><strong>Phone:</strong> ${member.phone}</p>
        <p><strong>Address:</strong> ${member.address}</p>
        <p><strong>Website:</strong> <a href="${member.website}" target="_blank" rel="noopener">${member.website}</a></p>
      </div>
    `;

    spotlightContainer.appendChild(card);
  }
}

if (apiKey === 'YOUR_OPENWEATHERMAP_API_KEY') {
  currentWeather.innerHTML = '<p>Weather data is temporarily unavailable.</p>';
  forecastContainer.innerHTML = '<p>Forecast data is temporarily unavailable.</p>';
} else {
  getCurrentWeather();
  getForecast();
}

getSpotlights();
