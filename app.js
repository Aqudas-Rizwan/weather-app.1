async function getweather(){
    let city=document.getElementById("city").value;
    let apikey = api_key;
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
    
    let response = await fetch(url);
    let data = await response.json();

    if(data.cod == "404"){
        document.getElementById("weather").innerHTML="city not found ❌";
        return;
    }
    document.getElementById("weather").innerHTML=`<h2>${data.name}</h2>
    <p>🌡️ temp: ${data.main.temp}°C</p>
    <p> 🌥️${data.weather[0].main}</p>
    <p>💧 humidity:${data.main.humidity}%</p>
    <p>💨 wind:${data.wind.speed}km/h</p>`;
    
}




    
