// FUNCTION TO CONVERT TIMESTAMP FOR SUNRISE AND SUNSET SECTION
let formatTime = (timestamp) => {
  let time = new Date(timestamp * 1000); // Convert to milliseconds
  return time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true // For AM/PM format
  });
}
// ************************************************************************************* 

// ************************************************************************************* 
// FUNCTION TO CONVERT TIMESTAMP FOR TODAY AT SECTION
let formatCardTime = (dt_txt) => {
  let cardTime = new Date(dt_txt);
  return cardTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  });
}
// ***************************************************************************************

// ***************************************************************************************  
// FUNCTION TO CONVERT TIMESTAMP INTO ONLY DATE FOR 5 DAYS FORECAST SECTION
let formatForecasttDate = (dt_txt) => {
  let forecastDate = new Date(dt_txt);
  return forecastDate.toLocaleDateString('en-US', {
    day: 'numeric'
  });
}
// ***************************************************************************************

// ***************************************************************************************
// FUNCTION TO CONVERT TIMESTAMP INTO ONLY DAY FOR 5 DAYS FORECAST SECTION
let formatForecasttDay = (dt_txt) => {
  let forecastDay = new Date(dt_txt);
  return forecastDay.toLocaleDateString('en-US', {
    weekday: 'long'
  });
}
// ***************************************************************************************

// ***************************************************************************************
// VARIABLES FOR BUTTONS AND APIS
let city;
let apiKey = "000f5388f65195a96efa7b320361c0d3";
let apiUrl = `https://api.openweathermap.org/data/2.5/forecast?units=metric&q=`; // api for fetching main data
let airIndexApiUrl = "http://api.openweathermap.org/data/2.5/air_pollution?";  //api for fetching air quality index
let locationBtn = document.querySelector("#locationButton");
let input = document.querySelector("input");
let searcBtn = document.querySelector("#searchButton");
// ***************************************************************************************

// ***************************************************************************************
// MAIN FUNCTION TO GET DATA FROM API STARTS HERE
let getData = async (city) => {
  try {
    let response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    let fetchData = await response.json();

    let currentLogo = document.querySelector(".temperature-logo")
    document.getElementById("temperature").innerHTML = Math.round(fetchData.list[0].main.temp) + "&deg;c";
    let description = document.getElementById("description").innerHTML = fetchData.list[0].weather[0].main;

    // changing icon in current data section based on weather condition
    let weatherIcons = {
      "Clouds": "images/clouds.png",
      "Clear": "images/clearsky.png",
      "Snow": "images/snowflake.png",
      "Broken Clouds": "images/brokencloud.png",
      "Haze": "images/hazefog.png",
      "Mist": "images/mist.png",
      "Rain": "images/heavy-rain.png"
    };
    currentLogo.src = weatherIcons[description] || "images/logo.png";
    
    document.getElementById("currentDay").innerHTML = formatForecasttDay(fetchData.list[0].dt_txt)
    document.getElementById("country-location").innerHTML = fetchData.city.country;
    document.getElementById("city-location").innerHTML = fetchData.city.name;

    document.getElementById("humidity").innerHTML = fetchData.list[0].main.humidity + "%";
    document.getElementById("pressure").innerHTML = fetchData.list[0].main.pressure + "hPa";
    document.getElementById("visibility").innerHTML = fetchData.list[0].visibility;
    document.getElementById("feels-like").innerHTML = Math.round(fetchData.list[0].main.feels_like) + "&deg;c";

    document.getElementById("sunrise").innerHTML = formatTime(fetchData.city.sunrise);
    document.getElementById("sunset").innerHTML = formatTime(fetchData.city.sunset);

    // ***************************************************************************************

    // FOR TODAY AT SECTION STARTS HERE  
    document.getElementById("cardTime1").innerHTML = formatCardTime(fetchData.list[1].dt_txt)
    document.getElementById("cardWeather1").innerHTML = Math.round(fetchData.list[1].main.temp) + "&deg;c"
    document.getElementById("cardSpeed1").innerHTML = fetchData.list[1].wind.speed + "km"
    document.querySelector(".todaAtIcon1").src = weatherIcons[fetchData.list[1].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime2").innerHTML = formatCardTime(fetchData.list[2].dt_txt)
    document.getElementById("cardWeather2").innerHTML = Math.round(fetchData.list[2].main.temp) + "&deg;c"
    document.getElementById("cardSpeed2").innerHTML = fetchData.list[2].wind.speed + "km"
    document.querySelector(".todaAtIcon2").src = weatherIcons[fetchData.list[2].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime3").innerHTML = formatCardTime(fetchData.list[3].dt_txt)
    document.getElementById("cardWeather3").innerHTML = Math.round(fetchData.list[3].main.temp) + "&deg;c"
    document.getElementById("cardSpeed3").innerHTML = fetchData.list[3].wind.speed + "km"
    document.querySelector(".todaAtIcon3").src = weatherIcons[fetchData.list[3].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime4").innerHTML = formatCardTime(fetchData.list[4].dt_txt)
    document.getElementById("cardWeather4").innerHTML = Math.round(fetchData.list[4].main.temp) + "&deg;c"
    document.getElementById("cardSpeed4").innerHTML = fetchData.list[4].wind.speed + "km"
    document.querySelector(".todaAtIcon4").src = weatherIcons[fetchData.list[4].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime5").innerHTML = formatCardTime(fetchData.list[5].dt_txt)
    document.getElementById("cardWeather5").innerHTML = Math.round(fetchData.list[5].main.temp) + "&deg;c"
    document.getElementById("cardSpeed5").innerHTML = fetchData.list[5].wind.speed + "km"
    document.querySelector(".todaAtIcon5").src = weatherIcons[fetchData.list[5].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime6").innerHTML = formatCardTime(fetchData.list[6].dt_txt)
    document.getElementById("cardWeather6").innerHTML = Math.round(fetchData.list[6].main.temp) + "&deg;c"
    document.getElementById("cardSpeed6").innerHTML = fetchData.list[6].wind.speed + "km"
    document.querySelector(".todaAtIcon6").src = weatherIcons[fetchData.list[6].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime7").innerHTML = formatCardTime(fetchData.list[7].dt_txt)
    document.getElementById("cardWeather7").innerHTML = Math.round(fetchData.list[7].main.temp) + "&deg;c"
    document.getElementById("cardSpeed7").innerHTML = fetchData.list[7].wind.speed + "km"
    document.querySelector(".todaAtIcon7").src = weatherIcons[fetchData.list[7].weather[0].main] || "images/logo.png";

    document.getElementById("cardTime8").innerHTML = formatCardTime(fetchData.list[8].dt_txt)
    document.getElementById("cardWeather8").innerHTML = Math.round(fetchData.list[8].main.temp) + "&deg;c"
    document.getElementById("cardSpeed8").innerHTML = fetchData.list[8].wind.speed + "km"
    document.querySelector(".todaAtIcon8").src = weatherIcons[fetchData.list[8].weather[0].main] || "images/logo.png";
    // FOR TODAY AT SECTION ENDS HERE  

    // ********************************************************************************************************* 

    // FOR 5 DAYS FORECAST SECTION STARTS HERE
    document.querySelector(".forecastWeather1").innerHTML = Math.round(fetchData.list[1].main.temp) + "&deg;"
    document.querySelector(".forecastDate1").innerHTML = formatForecasttDate(fetchData.list[1].dt_txt)
    document.querySelector(".forecastDay1").innerHTML = formatForecasttDay(fetchData.list[1].dt_txt)
    document.querySelector(".day1img").src = weatherIcons[fetchData.list[1].weather[0].main] || "images/logo.png";

    document.querySelector(".forecastWeather2").innerHTML = Math.round(fetchData.list[9].main.temp) + "&deg;"
    document.querySelector(".forecastDate2").innerHTML = formatForecasttDate(fetchData.list[9].dt_txt)
    document.querySelector(".forecastDay2").innerHTML = formatForecasttDay(fetchData.list[9].dt_txt)
    document.querySelector(".day2img").src = weatherIcons[fetchData.list[9].weather[0].main] || "images/logo.png";
    // document.querySelector(".day2img").src = weatherIcons[description] || "images/logo.png";

    document.querySelector(".forecastWeather3").innerHTML = Math.round(fetchData.list[17].main.temp) + "&deg;"
    document.querySelector(".forecastDate3").innerHTML = formatForecasttDate(fetchData.list[17].dt_txt)
    document.querySelector(".forecastDay3").innerHTML = formatForecasttDay(fetchData.list[17].dt_txt)
    document.querySelector(".day3img").src = weatherIcons[fetchData.list[17].weather[0].main] || "images/logo.png";
    // document.querySelector(".day3img").src = weatherIcons[description] || "images/logo.png";

    document.querySelector(".forecastWeather4").innerHTML = Math.round(fetchData.list[25].main.temp) + "&deg;"
    document.querySelector(".forecastDate4").innerHTML = formatForecasttDate(fetchData.list[25].dt_txt)
    document.querySelector(".forecastDay4").innerHTML = formatForecasttDay(fetchData.list[25].dt_txt)
    document.querySelector(".day4img").src = weatherIcons[fetchData.list[25].weather[0].main] || "images/logo.png";
    // document.querySelector(".day4img").src = weatherIcons[description] || "images/logo.png";

    document.querySelector(".forecastWeather5").innerHTML = Math.round(fetchData.list[33].main.temp) + "&deg;"
    document.querySelector(".forecastDate5").innerHTML = formatForecasttDate(fetchData.list[33].dt_txt)
    document.querySelector(".forecastDay5").innerHTML = formatForecasttDay(fetchData.list[33].dt_txt)
    document.querySelector(".day5img").src = weatherIcons[fetchData.list[33].weather[0].main] || "images/logo.png";
    // document.querySelector(".day5img").src = weatherIcons[description] || "images/logo.png";

    // FOR 5 DAYS FORECAST SECTION ENDS HERE 

    // passing latitude and longitude in getAirIndex() function to get air quality index data
    let lati = fetchData.city.coord.lat;
    let longi = fetchData.city.coord.lon;
    getAirIndex(lati, longi)

  }
  catch {
    console.log("data not found");
  }
}
// MAIN FUNCTION TO GET DATA FROM API ENDS HERE
// ***************************************************************************************

// ***************************************************************************************
// FUNCTION FOR GETTING AIR QUALITY INDEX DATA STARTS HERE
let getAirIndex = async (latitude, longitude) => {
  try {
    let response = await fetch(`${airIndexApiUrl}lat=${latitude}&lon=${longitude}&appid=${apiKey}`);
    let data = await response.json();
    document.getElementById("pm2.5").innerHTML = data.list[0].components.pm2_5;
    document.getElementById("so2").innerHTML = data.list[0].components.so2;
    document.getElementById("no2").innerHTML = data.list[0].components.no2;
    document.getElementById("o3").innerHTML = data.list[0].components.o3;

    let badgeIndicator = data.list[0].main.aqi;
    let airQualityBadge = document.getElementById("air-quality-badge")

    //changing air quality badge based on air quality condition
    let airQualityMap = {
      1: { color: "#2ECC71", text: "Good" },
      2: { color: "#F1C40F", text: "Fair" },
      3: { color: "#E67E22", text: "Moderate" },
      4: { color: "#E74C3C", text: "Poor" },
      5: { color: "#8E44AD", text: "Very Poor" },
    };
    let badge = airQualityMap[badgeIndicator] || { color: "tomato", text: "-/-" };
    airQualityBadge.style.backgroundColor = badge.color;
    airQualityBadge.innerHTML = badge.text;    

  } catch (error) {
    console.error("Data not found", error);
  }
};
// FUNCTION FOR GETTING AIR QUALITY INDEX DATA ENDS HERE
// ***************************************************************************************

// ***************************************************************************************
// FUNCTION FOR GETTING USER'S CURRENT LOCATION STARTS HERE
/* this function converts latitude and longitude into city or country names
   using openstreemap nominatim api. it works by passing latitude and longitude
   which wiil get by calling currentLocation() function inside 
   currentCoords() function */
let currentLocation = async (currentLat, currentLon) => {
  let streetMapApiResponse = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${currentLat}&lon=${currentLon}&format=json`);
  let streetMapApiData = await streetMapApiResponse.json()
  getData(`${streetMapApiData.address.city}, ${streetMapApiData.address.country_code}`)
}
// FUNCTION FOR GETTING USER'S CURRENT LOCATION ENDS HERE
// ***************************************************************************************

// ***************************************************************************************
// FUNCTION FOR GETTING CURRENT COORDINATES (LATITUDE, LONGITUDE) STARTS  HERE
let currentCoords = () => {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      let lat = position.coords.latitude;
      let lon = position.coords.longitude;      
      currentLocation(lat, lon)
    },
    (error) => {
      console.error("Error getting location:", error.message);
    }
  );
}
// FUNCTION FOR GETTING CURRENT COORDINATES (LATITUDE, LONGITUDE) ENDS HERE
// ***************************************************************************************


searcBtn.addEventListener("click", () => {
  if (input.value == "") {
    alert("Input field can't be empty")
  }
  else {
    getData(input.value.trim())
  }
})

locationBtn.addEventListener("click", () => {
  currentCoords()
})
