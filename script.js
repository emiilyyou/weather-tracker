async function fetchWeather() {
    // create variable with search element's value
    let searchInput = document.getElementById("search").value;
    // fetch data to be seen
    const weatherDataSection = document.getElementById("weather-data");
    weatherDataSection.style.display = "block";
    // initialize apiKey with a placeholder string
    const apiKey = "e248cd25b81d2e74ad7d30dfe0992550";

    // displays custom message for empty input
    if (searchInput == "") {
        weatherDataSection.innerHTML = `
        <div>
            <h2> Empty Input! </h2>
            <p> Please try again with a valid <u> city name </u>.</p>
        </div>
        `;
        return;
    }

    // these two functions uses 2 separate APIs from OpenWeather
    // gets a location's longitude and latitude coordinates
    async function getLonAndLat() {
        // define a countrycCode integer 
        const countryCode = 1;
        // use countryCode and apiKey defined earlier
        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${searchInput.replace(" ", "%20")},${countryCode}&limit=1&appid=${apiKey}`;
        // await prevents associated async function from continuing until response data is returned from fetch()
        const response = await fetch(geocodeURL);
        if (!response.ok) {
            console.log("Bad response!", response.status);
            return;
        }

        const data = await response.json();

        // if data arrayis empty, return an error message; otherwise, return first element
        if (data.length == 0) {
            console.log("Something went wrong here");
            weatherDataSection.innerHTML = `
            <div>
                <h2> Invalid Input: "${searchInput}" </h2>
                <p> Please try again with a valid <u> city name </u>.</p>
            </div>
            `;
            return;
        } else {
            return data[0]
        }

    }

    // gets current weather based on coordinates
    async function getWeatherData(lon, lat) {
        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

        const response = await fetch(weatherURL);
        if (!response.ok) {
            console.log("Bad response!", response.status);
            return;
        }
        const data = await response.json()

        weatherDataSection.style.display = "flex";
        // innerHTML assigns new HTML to selected weather-data element
        weatherDataSection.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100" />
        <div class="weather-info">
            <h2>${data.name} </h2>
            <p><h4>Temperature:</h4> ${Math.round((data.main.temp - 273.15) * (9/5) + 32) }°F</p>
            <p><h4>Description:</h4> ${data.weather[0].description}</p>
        </div>
        `
    }

    document.getElementById("search").value="";
    const geocodeData = await getLonAndLat();
    getWeatherData(geocodeData.lon, geocodeData.lat);
    
}