async function getWeather() {
    const city = document.getElementById('cityInput').value;
    if (!city) {
      alert("Please enter a city name");
      return;
    }
    const apiKey = "d6e5a5b71b6c0fe0923a6273d2be4070"; // 🔑 Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("City not found");
      const data = await response.json();

      document.getElementById('weatherResult').innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡 Temperature: ${data.main.temp}°C</p>
        <p>☁ Condition: ${data.weather[0].description}</p>
        <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
      `;
    } catch (error) {
      document.getElementById('weatherResult').innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
  }