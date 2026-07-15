const apiKey = "4aab8a225cb9981dd453e4ea29a0aa3d";
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("icon");

async function getWeather(city){
    try{
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        if(!response.ok){
            throw new Error("City not found");
        }
        const data = await response.json();
        cityName.innerText = data.name;
        temp.innerText = Math.round(data.main.temp) + "°C";
        description.innerText = data.weather[0].description;
        humidity.innerText = data.main.humidity + "%";
        wind.innerText = data.wind.speed + " km/h";
        icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    }
    catch(error){
        alert(error.message);
    }
}

searchBtn.addEventListener("click", ()=>{
    const city = cityInput.value.trim();
    if(city !== ""){
        getWeather(city);
    }
});

cityInput.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        searchBtn.click();
    }
});