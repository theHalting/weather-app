const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusText = document.getElementById("status");

function describeWeather(code) {
  if (code === 0) return "Clear sky";
  if (code <= 3) return "Cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rain or drizzle";
  if (code <= 77) return "Snow";
  if (code <= 82) return "Rain showers";
  if (code <= 86) return "Snow showers";
  if (code <= 99) return "Thunderstorm";
  return "Unknown";
}

async function getWeather(city) {

  statusText.textContent = "Loading...";
  try{
  const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(city);
  const geoResponse = await fetch(geoUrl);
  const geoData = await geoResponse.json();
  const place = geoData.results[0];

  if (!geoData.results) {
    statusText.textContent="City not found";
    return;
  }


  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude + "&longitude=" + place.longitude + "&current=temperature_2m,weather_code";
  const response = await fetch(url);
  const data = await response.json();

  document.getElementById("city-name").textContent = place.name;
  document.getElementById("temperature").textContent = data.current.temperature_2m + "°C";
  document.getElementById("condition").textContent = describeWeather(data.current.weather_code);
  statusText.textContent = "";
}
catch (error) {
    console.log(error);
    statusText.textContent = "Something went wrong. Try again.";
}
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  getWeather(cityInput.value);
});

