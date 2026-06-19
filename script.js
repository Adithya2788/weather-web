async function fetchWeather() {
  let searchInput = document.getElementById('search').value;
  const weatherDataSection = document.getElementById("weather-data");
  weatherDataSection.style.display = "block";

  const apiKey = "6cce08646473192552aad038aa634ceb";


  if (searchInput.trim() === "") {
    weatherDataSection.innerHTML = `
    <div>
      <h2>Empty Input!</h2>
      <p>Please try again with a valid <u>city name</u>.</p>
    </div>
    `;
    return;
  }

  async function getLonAndLat() {
    const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchInput)}&limit=1&appid=${apiKey}`;

    const response = await fetch(geocodeURL);
    if (!response.ok) {
      weatherDataSection.innerHTML = `
      <div>
        <h2>Error</h2>
        <p>Could not find coordinates for "${searchInput}".</p>
      </div>
      `;
      return;
    }

    const data = await response.json();
    if (data.length === 0) {
      weatherDataSection.innerHTML = `
      <div>
        <h2>Invalid Input: "${searchInput}"</h2>
        <p>Please try again with a valid <u>city name</u>.</p>
      </div>
      `;
      return;
    }

    return data[0];
  }

  async function getWeatherData(lon, lat) {
    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
    const response = await fetch(weatherURL);

    if (!response.ok) {
      weatherDataSection.innerHTML = `
      <div>
        <h2>Weather Error</h2>
        <p>Unable to load weather data.</p>
      </div>
      `;
      return;
    }

    const data = await response.json();
    weatherDataSection.style.display = "flex";
    weatherDataSection.innerHTML = `
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100" />
      <div>
        <h2>${data.name}</h2>
        <p><strong>Temperature:</strong> ${Math.round(data.main.temp - 273.15)}°C</p>
        <p><strong>Description:</strong> ${data.weather[0].description}</p>
      </div>
    `;
  }

  document.getElementById("search").value = "";
  const geocodeData = await getLonAndLat();
  if (!geocodeData) {
    return;
  }

  await getWeatherData(geocodeData.lon, geocodeData.lat);
}