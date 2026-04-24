const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherContainer = document.getElementById('weatherContainer');

const fetchWeather = async (city) => {
    if (!city) return;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Ciudad no encontrada');
        const data = await response.json();
        renderWeather(data);
    } catch (error) {
        alert(error.message);
    }
};

const renderWeather = (data) => {
    const card = document.createElement('div');
    card.className = 'col-md-4 mb-3';
    card.innerHTML = `
        <div class="weather-card">
            <span class="close-btn" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </span>
            <h3>${data.name} <small>${data.sys.country}</small></h3>
            <p class="text-capitalize">${data.weather[0].description} ☁️</p>
            <div class="temp-main">${Math.round(data.main.temp)}°C</div>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png" alt="icon" class="img-fluid">
            <div class="mt-2">
                <span>💧 Humedad: ${data.main.humidity}%</span><br>
                <span>💨 Viento: ${data.wind.speed} m/s</span>
            </div>
        </div>
    `;
    weatherContainer.prepend(card);
    cityInput.value = '';
};

searchBtn.addEventListener('click', () => fetchWeather(cityInput.value));
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fetchWeather(cityInput.value);
});