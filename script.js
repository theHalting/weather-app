const url = "https://api.open-meteo.com/v1/forecast?latitude=17.38&longitude=78.47&current=temperature_2m,weather_code";

async function getWeather() {
  const response = await fetch(url);   
  const data = await response.json();
  const temp = data.current.temperature_2m;
  document.getElementById("city-name").textContent = "Hyderabad";
  document.getElementById("temperature").textContent = temp + "°C";               
}

getWeather();      