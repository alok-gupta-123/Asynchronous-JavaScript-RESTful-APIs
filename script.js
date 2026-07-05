// ===============================
// OpenWeatherMap API Key
// ===============================

const API_KEY = "a8e1f2fec75fb104e5327f803e61c688";

// ===============================
// DOM Elements
// ===============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loader = document.getElementById("loader");
const weatherResult = document.getElementById("weatherResult");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const weatherIcon = document.getElementById("weatherIcon");
const date = document.getElementById("date");

// ===============================
// Event Listeners
// ===============================

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city !== "") {
        getWeather(city);
    } else {
        showError("Please enter a city name.");
    }
});

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});

// ===============================
// Fetch Weather
// ===============================

async function getWeather(city) {

    loader.classList.remove("hidden");
    weatherResult.classList.add("hidden");
    errorMessage.classList.add("hidden");

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        displayWeather(data);

    } catch (error) {

        showError(error.message);

    } finally {

        loader.classList.add("hidden");

    }

}
// ===============================
// Display Weather Information
// ===============================

function displayWeather(data) {

    cityName.textContent = `${data.name}, ${data.sys.country}`;

    temperature.textContent = `${Math.round(data.main.temp)}°C`;

    description.textContent = data.weather[0].description;

    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent = `${data.main.humidity}%`;

    wind.textContent = `${data.wind.speed} m/s`;

    pressure.textContent = `${data.main.pressure} hPa`;

    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherIcon.alt = data.weather[0].main;

    // Current Date
    const today = new Date();

    date.textContent = today.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    weatherResult.classList.remove("hidden");
}

// ===============================
// Show Error
// ===============================

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("hidden");

    weatherResult.classList.add("hidden");
}

// ===============================
// Default Weather on Page Load
// ===============================

window.addEventListener("load", () => {
    getWeather("Delhi");
});