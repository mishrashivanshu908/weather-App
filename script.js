document.addEventListener('DOMContentLoaded',()=>{
  const cityInput=document.getElementById("city-input")
  const getWeatherButton=document.getElementById("get-weather-button")
  const weatherInfo=document.getElementById("weather-information")
  const cityName=document.getElementById("city-name")
  const temperature=document.getElementById("temperature")
  const description=document.getElementById("description")
  const errorMessage=document.getElementById("error-message")
  const API_key="d969403df823d5db9c07b3bfd8012fd5"
  //this key is not written like this in real world this will create security concerns
  //there are other ways to keep it secret-->env variables
  cityInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      getWeatherButton.click()
    }
  })
  getWeatherButton.addEventListener('click',async ()=>{
    const city=cityInput.value.trim()
    if(!city)return
    //""=>false in js

    //two imp point for web request
    //1)server may throw error ->response is not guranteed
    //2)response takes time->server/database may be present in another continent

    try {
      const weatherData=await fetchWeatherData(city)
      displayWeatherData(weatherData);
    } catch (error) {
      displayError()
    }

  })
  async function fetchWeatherData(cityName){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_key}`
    const response=await fetch(url);
    console.log(response);
    if(!response.ok){
      //note Error() here E is capital
      //if written small ->reference eror
      throw new Error("city not found")
    }
    const data=await response.json();
    console.log(data);
    
    return data
  }
  function displayWeatherData(weatherData){
    const { name, main, weather } = weatherData
    cityName.textContent = name
    temperature.textContent = (main.temp - 273.15).toFixed(2)
    /* Default OpenWeather unit is Kelvin */
    description.textContent = weather[0].description
    //unlock the display
    weatherInfo.classList.remove('hidden')
    errorMessage.classList.add('hidden')
  }
  function displayError(){  
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden")
  }
})