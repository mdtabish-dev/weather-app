// =============================================
//  WEATHER APP — app.js
//  Replace YOUR_API_KEY with your key from
//  https://openweathermap.org/api
// =============================================

const API_KEY = '8d6b30270aa6b21f4ab6ab0664cff0ef';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput   = document.getElementById('city-input');
const searchBtn   = document.getElementById('search-btn');
const errorMsg    = document.getElementById('error-msg');
const loader      = document.getElementById('loader');
const weatherCard = document.getElementById('weather-card');
const cityName    = document.getElementById('city-name');
const weatherDate = document.getElementById('weather-date');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const condition   = document.getElementById('condition');
const humidity    = document.getElementById('humidity');
const windSpeed   = document.getElementById('wind-speed');
const feelsLike   = document.getElementById('feels-like');

const icons = {
  200:'⛈️',201:'⛈️',202:'⛈️',210:'🌩️',211:'🌩️',212:'🌩️',
  300:'🌦️',301:'🌦️',302:'🌦️',310:'🌦️',311:'🌦️',
  500:'🌧️',501:'🌧️',502:'🌧️',503:'🌧️',504:'🌧️',511:'🌨️',
  600:'❄️',601:'❄️',602:'❄️',611:'🌨️',612:'🌨️',
  701:'🌫️',711:'🌫️',721:'🌫️',731:'🌪️',741:'🌫️',781:'🌪️',
  800:'☀️',801:'🌤️',802:'⛅',803:'🌥️',804:'☁️'
};

function getDate() {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

function show(el) { el.style.display = 'block'; }
function hide(el) { el.style.display = 'none'; }

async function getWeather(city) {
  city = city.trim();

  if (!city) {
    show(errorMsg);
    errorMsg.textContent = 'Please enter a city name.';
    return;
  }

  // Reset UI
  hide(errorMsg);
  hide(weatherCard);
  show(loader);

  try {
    const res  = await fetch(`${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}`);
    const data = await res.json();

    if (!res.ok) {
      if (res.status === 404) throw new Error('City not found. Please try again.');
      if (res.status === 401) throw new Error('Invalid API key. Please check your configuration.');
      throw new Error('Something went wrong. Try again later.');
    }

    // Fill card
    cityName.textContent    = `${data.name}, ${data.sys.country}`;
    weatherDate.textContent = getDate();
    weatherIcon.textContent = icons[data.weather[0].id] || '🌐';
    temperature.textContent = `${Math.round(data.main.temp - 273.15)}°C`;
    condition.textContent   = data.weather[0].description;
    humidity.textContent    = `${data.main.humidity}%`;
    windSpeed.textContent   = `${Math.round(data.wind.speed)} m/s`;
    feelsLike.textContent   = `${Math.round(data.main.feels_like - 273.15)}°C`;

    hide(loader);
    show(weatherCard);

  } catch (err) {
    hide(loader);
    errorMsg.textContent = err.message || 'Network error. Check your connection.';
    show(errorMsg);
  }
}

// Events
searchBtn.addEventListener('click', () => getWeather(cityInput.value));
cityInput.addEventListener('keydown', e => { if (e.key === 'Enter') getWeather(cityInput.value); });
cityInput.addEventListener('input',   () => hide(errorMsg));