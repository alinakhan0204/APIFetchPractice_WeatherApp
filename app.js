let cityName = document.querySelector(".city");
let temp = document.querySelector(".temp");
let humidity = document.querySelector(".humidity");
let description = document.querySelector(".description");
let wind = document.querySelector(".wind");
let icon = document.querySelector(".icon");
let button = document.querySelector("button");
let input = document.querySelector("input");


async function getData(city) {
  try {
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`

    let response = await fetch(apiUrl); // GET // 1st promise
    console.log(response);
    // extract data from response
    let data = await response.json(); // extract i.e read data

    console.log(data);

    cityName.innerHTML = "Weather in " + data.name +", " + data.sys.country;
    temp.innerHTML = data.main.temp + "°C";
    wind.innerHTML = "Wind speed: " + data.wind.speed + " km/h";
    humidity.innerHTML = "Humidity: " + data.main.humidity + "%";
    description.innerHTML = data.weather[0].description;
    icon.src = "https://openweathermap.org/img/wn/" + data.weather[0].icon + ".png";

  } catch (error) {
    alert("Please enter a valid city name");
    console.log(error);
  }
}

button.addEventListener("click",()=>{
    getData(input.value);
})

input.addEventListener("keyup",(event)=>{
    if(event.key=='Enter'){
        getData(input.value);
    }
})

getData("Dubai");