document.addEventListener("DOMContentLoaded", () => {
    const searchBox = document.getElementById("search-box");
    const error = document.getElementById("error");
    const weatherInfo = document.getElementById("weather-info");
    const temp = document.querySelector(".temp");
    const city = document.querySelector(".city");
    const description = document.querySelector(".description");
    const humidity = document.querySelector(".humidity");
    const wind = document.querySelector(".wind");
    const country = document.querySelector(".Country");
    const button = document.getElementById("button");



    button.addEventListener("click", async() => {
        const city = searchBox.value.trim();
        if (!city) return
        try {
            const data = await FetchWeatherData(city);
            showWeather(data);
            
        } catch (error) {
             showError();
            
        }
        
        
       searchBox.value = "";
        
    })
   async  function  FetchWeatherData (city){
    const API_KEY = "052c718601b91878b194ceaa936f03bf"
      const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      const response = await fetch(URL);
        console.log(response);
        if (!response.ok)showError();
        return response.json(); 
        

    }
    function showWeather(data) {
        console.log(data);
        error.classList.add("hidden");
        weatherInfo.classList.remove("hidden");
        temp.textContent = `Temperature: ${data.main.temp} °C`;
        city.textContent = `City: ${data.name}`;
        description.textContent = `Monsoon: ${data.weather[0].main}`;
        humidity.textContent = `Humidity: ${data.main.humidity} %`;
        wind.textContent = ` Wind Speed: ${data.wind.speed} m/s`;
        country.textContent = `Country: ${data.sys.country}`
        
    }
 function showError() {
    error.classList.remove("hidden");
    weatherInfo.classList.add("hidden");
  }




})
