const API_KEY = "6ffc7094df82ae1a05c2781e4d10eaf0"; // Add your API key here
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("cityInput");
const searchbtn = document.getElementById("searchbtn");
const weatherDisplay = document.getElementById("weatherDisplay");
const loading = document.getElementById("loading"); // Ensure your HTML has this ID for spinner
const error = document.getElementById("error");
const errorMessage = document.getElementById("errorMessage");

const CityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");
const feelslike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

searchbtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        handleSearch();
    }
});

function handleSearch() {
    const city = cityInput.value.trim();
    if (!city) {
        showError("Please enter a city name.");
        return;
    }
    hideAllSections();
    showLoading();
    fetchWeatherData(city);
}

async function fetchWeatherData(city) {
    try {
        const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found. Please check the spelling.");
            } else if (response.status === 401) {
                throw new Error("Invalid API Key.");
            } else {
                throw new Error("Failed to fetch weather data.");
            }
        }

        const data = await response.json();
        displayWeatherData(data);

    } catch (error) {
        console.error("Error fetching weather data:", error);
        hideLoading();
        showError(error.message);
    }
}

function displayWeatherData(data) {
    hideLoading();
    weatherDisplay.style.display = "block";

    CityName.textContent = data.name;
    temperature.textContent = `${data.main.temp} °C`;
    weatherDescription.textContent = data.weather[0].description;
    feelslike.textContent = `${data.main.feels_like} °C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
}

function showError(message) {
    error.style.display = "block";
    errorMessage.textContent = message;
}

function hideAllSections() {
    weatherDisplay.style.display = "none";
    error.style.display = "none";
}

function showLoading() {
    loading.style.display = "block";
}

function hideLoading() {
    loading.style.display = "none";
}
