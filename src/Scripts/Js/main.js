// ! IMPORT SWIPERS FROM SWIPER.JS
import { swi } from "./swiper";
let { swiper, swiper_2 } = swi();
// ! GET ELEMENT AND QUERY SELECTORS
let weatherBtn = document.getElementById("weather-btn");
let searchBtn = document.getElementById("search-btn");
let locationBtn = document.getElementById("location-btn");

let countryName = document.getElementById("country-name");
let date = document.getElementById("date");
let cityName = document.getElementById("city-name");
let currentStatus = document.getElementById("current-status");
let currentDegreeStatus = document.getElementById("current-degree-status");
let currentMinDegreeStatus = document.getElementById("min-avg-temp");
let currentMaxDegreeStatus = document.getElementById("max-avg-temp");

let currentImageStatus = document.getElementById("current-image-status");
let hourForecastSwiper = document.getElementById("hour-forecast-swiper");

let wetCurrentStatus = document.getElementById("wet-current-status");
let windCurrentStatus = document.getElementById("wind-current-status");
let sunImageStatus = document.getElementById("sun-image-status");
let sunInfoCurrentStatus = document.getElementById("sun-info-current-status");
let sunCurrentStatus = document.getElementById("sun-current-status");
let uvCurrentStatus = document.getElementById("uv-current-status");
let daysForecastSwiper = document.getElementById("days-forecast-swiper");

let closeSearchBtn = document.getElementById("close-search-btn");
let searchContainer = document.getElementById("search-container");
let searchInput = document.getElementById("search-input");
let submitBtn = document.getElementById("submit-search-button");
// ? -------------------------------------------------------------------------

// * ICON IMAGES FOR SHOW
let icon_image = function (code, is_day) {
  if (is_day) {
    if (code == 1000) {
      return "Media/Images/Day/sunny.png";
    } else if (code == 1003) {
      return "Media/Images/Day/partly-cloudy-day-.png";
    } else if (code == 1006 || code == 1009) {
      return "Media/Images/Day/clouds.png";
    } else if (code == 1030 || code == 1135 || code == 1147) {
      return "Media/Images/Day/haze.png";
    } else if (
      code == 1063 ||
      code == 1180 ||
      code == 1186 ||
      code == 1192 ||
      code == 1240
    ) {
      return "Media/Images/Day/rain-cloud.png";
    } else if (
      code == 1066 ||
      code == 1210 ||
      code == 1213 ||
      code == 1216 ||
      code == 1255 ||
      code == 1279
    ) {
      return "Media/Images/Day/light-snow.png";
    } else if (
      code == 1069 ||
      code == 1168 ||
      code == 1171 ||
      code == 1198 ||
      code == 1201 ||
      code == 1204 ||
      code == 1207 ||
      code == 1249 ||
      code == 1252
    ) {
      return "Media/Images/Day/sleet.png";
    } else if (code == 1072 || code == 1150 || code == 1153) {
      return "Media/Images/Day/drizzle.png";
    } else if (code == 1087) {
      return "Media/Images/Day/icloud-lightning.png";
    } else if (code == 1114 || code == 1117) {
      return "Media/Images/Day/Blowing-snow.png";
    } else if (code == 1183 || code == 1189) {
      return "Media/Images/Day/light-rain.png";
    } else if (code == 1195 || code == 1243) {
      return "Media/Images/Day/heavy-rain.png";
    } else if (
      code == 1219 ||
      code == 1222 ||
      code == 1225 ||
      code == 1258 ||
      code == 1282
    ) {
      return "Media/Images/Day/snow.png";
    } else if (code == 1237 || code == 1261 || code == 1264) {
      return "Media/Images/Day/ice-pellets.png";
    } else if (code == 1246) {
      return "Media/Images/Day/stormy-weather.png";
    } else if (code == 273 || code == 1276) {
      return "Media/Images/Day/storm-with-heavy-rain.png";
    }
  } else if (!is_day) {
    if (code == 1000) {
      return "Media/Images/Night/night.png";
    } else if (code == 1003) {
      return "Media/Images/Night/cloudy-night.png";
    } else if (code == 1006 || code == 1009) {
      return "Media/Images/Night/clouds.png";
    } else if (code == 1030 || code == 1135 || code == 1147) {
      return "Media/Images/Night/fog.png";
    } else if (
      code == 1063 ||
      code == 1180 ||
      code == 1186 ||
      code == 1192 ||
      code == 1240
    ) {
      return "Media/Images/Night/rainy-night-.png";
    } else if (
      code == 1066 ||
      code == 1210 ||
      code == 1213 ||
      code == 1216 ||
      code == 1255 ||
      code == 1279
    ) {
      return "Media/Images/Day/light-snow.png";
    } else if (
      code == 1069 ||
      code == 1168 ||
      code == 1171 ||
      code == 1198 ||
      code == 1201 ||
      code == 1204 ||
      code == 1207 ||
      code == 1249 ||
      code == 1252
    ) {
      return "Media/Images/Day/sleet.png";
    } else if (code == 1072 || code == 1150 || code == 1153) {
      return "Media/Images/Day/drizzle.png";
    } else if (code == 1087) {
      return "Media/Images/Day/icloud-lightning.png";
    } else if (code == 1114 || code == 1117) {
      return "Media/Images/Day/Blowing-snow.png";
    } else if (code == 1183 || code == 1189) {
      return "Media/Images/Day/light-rain.png";
    } else if (code == 1195 || code == 1243) {
      return "Media/Images/Day/heavy-rain.png";
    } else if (
      code == 1219 ||
      code == 1222 ||
      code == 1225 ||
      code == 1258 ||
      code == 1282
    ) {
      return "Media/Images/Day/snow.png";
    } else if (code == 1237 || code == 1261 || code == 1264) {
      return "Media/Images/Day/ice-pellets.png";
    } else if (code == 1246) {
      return "Media/Images/Night/stormy-night.png";
    } else if (code == 1273 || code == 1276) {
      return "Media/Images/Day/storm-with-heavy-rain.png";
    }
  } else {
    return;
  }
};

// * CLICK SEARCH BUTTON
searchBtn.addEventListener("click", () => {
  searchContainer.classList.remove("!hidden");
  searchContainer.classList.add("!flex");
});

// * CLICK CLOSE SEARCH BUTTON
closeSearchBtn.addEventListener("click", () => {
  searchContainer.classList.add("!hidden");
  searchContainer.classList.remove("!flex");
});

// * CLICK LOCATION BUTTON
locationBtn.addEventListener("click", getLocation);

// * API KEY
const api_Key = "733c7835e814456297361358251509";
let time = new Date();

// * CLICK SEARCH BUTTON 
searchInput.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    searchCity();
  }
});
submitBtn.addEventListener("click", searchCity);

// locationBtn.addEventListener("click", getLocation);

// ! GET SEARCH AND CITY NAME
async function searchCity() {
  const city = searchInput.value.trim();
  if (!city) {
    alert("Please Enter Your City");
  }
  await fethWeather(city);
  searchContainer.classList.add("!hidden");
  searchContainer.classList.remove("!flex");
}



  // ! RUN LOCATION WITH ERROR OR SUCCESS
  function getLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showPosition, showError, {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      });
    } else {
      alert("Your browser does not support location.");
    }
  }
  
  // ! GET LOCATION AND CITY NAME (SUCCESS)
async function showPosition(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  let url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=en&namedetails=1`;

  try {
    let res = await fetch(url);
    let data = await res.json();
    const a = data.address || {};

    const city = a.city || "TEHRAN";

    // console.log(city);

    await fethWeather(city);
  } catch (error) {
    console.log(error.message);
  }
}

// ! ERROR FOR LOCATION (ERROR)
function showError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      alert("کاربر دسترسی به لوکیشن را رد کرد.");
      break;
    case error.POSITION_UNAVAILABLE:
      fethWeather("anzali");

      alert("اطلاعات موقعیت در دسترس نیست.");
      break;
    case error.TIMEOUT:
      fethWeather("anzali");
      alert("درخواست موقعیت کاربر زمان‌بر شد.");
      break;
    default:
      alert("خطای ناشناخته رخ داد.");
  }
}

// ! GET FETCH WEATHER API
async function fethWeather(city) {
  if (!city) {
    city = "tehran";
  }
  let url_2 = `https://api.weatherapi.com/v1/forecast.json?key=${api_Key}&q=${encodeURIComponent(
    city
  )}&aqi=no&days=7`;

  try {
    let res_2 = await fetch(url_2);
    let data_2 = await res_2.json();
    let location = data_2.location || {};
    let current = data_2.current || {};
    let foreCastDay = data_2.forecast.forecastday || {};

    // ! DISPLAY ---------------------------------------------------
    // * EMPTY THE SWIPER FOR CLICK LOCATION OR SEARCH AGAIN
    hourForecastSwiper.innerHTML = ``;
    daysForecastSwiper.innerHTML = ``;

    // * COUNTRY NAME
    countryName.innerText = location.country;
    // * DATE
    date.innerText =
      String(time.getMonth() + 1) +
      "/" +
      String(time.getDate()) +
      "/" +
      String(time.getFullYear());
    // * CITY NAME
    cityName.innerText = location.name;
    // * CURRNET TEXT STATUS
    currentStatus.innerText = current.condition.text;
    // * CURRENT DEGREE STATUS
    currentDegreeStatus.innerHTML =
      String(Math.round(current.temp_c)) + `&#176;`;
    // * TODAY MAX DEGREE
    currentMaxDegreeStatus.innerHTML =
      String(Math.round(foreCastDay[0].day.maxtemp_c)) + `&#176;`;
    // * TODAY MIN DIGREE
    currentMinDegreeStatus.innerHTML =
      "/" + String(Math.round(foreCastDay[0].day.mintemp_c)) + `&#176;`;
    // * TODAY IMAGE STATUS

    currentImageStatus.src = icon_image(current.condition.code, current.is_day);

    // * SWIPER_1
    // * FILTERING THE HOURS FROM NOW ON
    let forecast24_Arr = foreCastDay[0].hour.filter((item) => {
      return item.time_epoch >= current.last_updated_epoch;
    });
    // * CREATE THE SWIPER_1
    forecast24_Arr.map((item, index) => {
      console.log(item);

      hourForecastSwiper.innerHTML += `  <div class="swiper-slide">
                          <div
                          class="w-full !py-1 h-full flex flex-col justify-between items-center"
                          >
                          <p class="text-[10px] text-white">
                            ${index == 0 ? "Now" : item.time.substring(11, 16)}
                            </p>
                            <img
                              src="${icon_image(
                                item.condition.code,
                                item.is_day
                              )}"
                              alt=""
                              class="w-8"
                            />
                            <p class="text-white text-[13px]">${String(
                              Math.round(item.temp_c)
                            )}&#176;</p>
                          </div>
                        </div>`;
    });

    // * SWIPER_2
    // * CREATE THE SWIPER_2
    foreCastDay.map((item, index) => {
      const date = new Date(item.date);
      const dayName = String(
        date.toLocaleDateString("en-US", { weekday: "long" })
      ).substring(0, 2);

      daysForecastSwiper.innerHTML += ` <div class="swiper-slide">
                      <div
                        class="w-[25%] h-full flex flex-col items-center justify-center text-[rgb(99,116,131)] text-[12px]"
                      >
                        ${index == 0 ? "Today" : dayName}
                      </div>
                      <div
                        class="w-[55%] h-full flex items-center justify-center gap-2"
                      >
                        <div class="">
                          <img
                            src="${icon_image(item.day.condition.code, 1)}"
                            class="w-7"
                            alt=""
                          />
                        </div>
                        <!-- <div class="text-white text-[12px]">
                        ${item.day.condition.text.split(/\s+/)[0]}
                          </div> --> 
                      </div>
                      <div
                        class="w-[20%] h-full flex items-center justify-center text-[rgb(99,116,131)]"
                      >
                        <span class="text-white">${Math.round(
                          item.day.maxtemp_c
                        )}</span>/${Math.round(item.day.mintemp_c)}
                      </div>
                    </div> `;
    });

    // * UPDATE SWIPER_1,SWIPER_2
    swiper.update();
    swiper_2.update();

    // * CURRENT WET STATUS
    wetCurrentStatus.innerText = String(current.humidity) + "%";
    // * CURRENT WIND STATUS
    windCurrentStatus.innerText = String(current.wind_kph) + " Km/h";
    // * FORECAST SUN STATUS
    if (1) {
      sunImageStatus.src = "Media/public/Media/Images/Day/sunset.png";
      sunInfoCurrentStatus.innerText = "SUNSET";
      sunCurrentStatus.innerText = foreCastDay[0].astro.sunset;
    } else {
      sunImageStatus.src = "Media/public/Media/Images/Day/sunrise.png";
      sunInfoCurrentStatus.innerText = "SUNRISE";
      sunCurrentStatus.innerText = foreCastDay[0].astro.sunrise;
    }
    // * CURRENT UV STATUS
    uvCurrentStatus.innerText = current.uv;
  } catch (error) {
  } finally {
  }
}




