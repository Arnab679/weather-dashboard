const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const errorMessage = document.getElementById("errorMessage");
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        errorMessage.textContent = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    getWeather(city);
});
async function getWeather(city) {

    errorMessage.textContent = "";
    weatherCard.style.display = "none";

    try {

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found.");
        }

        const place = geoData.results[0];

        const latitude = place.latitude;
        const longitude = place.longitude;

        fetchWeather(latitude, longitude, place.name, place.country);

    } catch (error) {
        errorMessage.textContent = error.message;
    }
}
async function fetchWeather(latitude, longitude, city, country) {

    try {

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        const weatherData = await weatherResponse.json();

        displayWeather(weatherData.current, city, country);

    } catch (error) {
        errorMessage.textContent = "Unable to fetch weather data.";
    }

}
function displayWeather(weather, city, country) {

    weatherCard.style.display = "block";

    cityName.textContent = `${city}, ${country}`;

    temperature.textContent = `${weather.temperature_2m}°C`;

    description.textContent = "Current Weather";

    humidity.textContent = weather.relative_humidity_2m;

    wind.textContent = weather.wind_speed_10m;

}