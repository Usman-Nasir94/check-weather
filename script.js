async function getWeather() {
  const city = document.getElementById("city").value.trim();
  
  if (!city) {
    result.innerText = "Please enter a city name!";
    return;
  }

  // Weather API
  try {
    // To Get latitude and longitude for the city
    let geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    let geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      result.innerText = "City not found!";
      return;
    }

    let lat = geoData.results[0].latitude;
    let lon = geoData.results[0].longitude;

    // Get weather for coordinates
    let weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    let weatherData = await weatherRes.json();

    let weather = weatherData.current_weather;


    //  To show result on page
    result.innerHTML = `
       ${city}<br>
       Temperature: ${weather.temperature} °C<br>
       Wind: ${weather.windspeed} km/h<br>
       Time: ${weather.time}
    `;

  } catch (error) {
    result.innerText = "Error fetching weather data!";
    console.error(error);
  }
}

const getButton = document.querySelector(".get-btn");
const result = document.getElementById("result");

getButton.addEventListener('click', () => {
  getWeather();
})


document.getElementById("city").addEventListener('click', () =>{
result.innerHTML = '';
})