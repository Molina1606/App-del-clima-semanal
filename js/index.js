const searchForm = document.querySelector('.search-loaction');
const cityValue = document.querySelector('.search-loaction input');
const cityName = document.querySelector('.city-name p');
const cardBody = document.querySelector('.card-body');
const timeImage = document.querySelector('.card-top img');
const cardInfo = document.querySelector('.back-card');

const spitOutCelcius = (kelvin) => Math.round(kelvin - 273.15);

const getDayName = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[date.getDay()];
}

const updateForecast = (list) => {
    let forecastRow = document.querySelector('.forecast-row');
    if (!forecastRow) {
        forecastRow = document.createElement('div');
        forecastRow.className = 'forecast-row';
        document.querySelector('.container').appendChild(forecastRow);
    }

    let html = '';
    const dailyData = list.filter(item => item.dt_txt.includes("12:00:00"));

    dailyData.forEach(day => {
        const iconSrc = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;
        const isDay = day.weather[0].icon.includes('d');
        // Aquí elegimos qué imagen de fondo poner (día o noche)
        const bgImage = isDay ? 'img/day_image.svg' : 'img/night_image.svg';
        
        html += `
            <div class="card shadow-lg forecast-card">
                <div class="card-top">
                    <img src="${bgImage}" class="card-img-top" alt="fondo">
                </div>
                
                <div class="text-center mt-3 position-relative">
                    <h5 class="fw-bold">${getDayName(day.dt)}</h5>
                </div>

                <div class="card-body">
                    <div class="card-mid row align-items-center">
                        <div class="col-7 text-center temp">
                            <span>${spitOutCelcius(day.main.temp)}&deg;C</span>
                        </div>
                        <div class="col-5 condition-temp p-0 text-start">
                            <p class="condition mb-1">${day.weather[0].description}</p>
                            <p class="text-muted small mb-0">${spitOutCelcius(day.main.temp_max)}&deg; / ${spitOutCelcius(day.main.temp_min)}&deg;</p>
                        </div>
                    </div>
                    
                    <div class="icon-container card shadow">
                        <img src="${iconSrc}" width="70" />
                    </div>

                    <div class="card-bottom px-3 py-3 row border-top text-center mt-2">
                        <div class="col">
                            <p>${spitOutCelcius(day.main.feels_like)}&deg;C</p>
                            <span>Sensación</span>
                        </div>
                        <div class="col">
                            <p>${day.main.humidity}%</p>
                            <span>Humedad</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    forecastRow.innerHTML = html;
}

const updateWeatherApp = (city, forecastList) => {
    const iconSrc = `https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`;
    cityName.textContent = city.name;
    
    cardBody.innerHTML = `
        <div class="card-mid row align-items-center">
            <div class="col-8 text-center temp">
                <span>${spitOutCelcius(city.main.temp)}&deg;C</span>
            </div>
            <div class="col-4 condition-temp p-0 text-start">
                <p class="condition mb-1">${city.weather[0].description}</p>
                <p class="mb-0 text-muted">${spitOutCelcius(city.main.temp_max)}&deg; / ${spitOutCelcius(city.main.temp_min)}&deg;</p>
            </div>
        </div>
        <div class="icon-container card shadow">
            <img src="${iconSrc}" width="80" />
        </div>
        <div class="card-bottom px-3 py-4 row border-top text-center">
            <div class="col">
                <p>${spitOutCelcius(city.main.feels_like)}&deg;C</p>
                <span>Sensación</span>
            </div>
            <div class="col">
                <p>${city.main.humidity}%</p>
                <span>Humedad</span>
            </div>
        </div>
    `;

    timeImage.setAttribute('src', city.weather[0].icon.includes('d') ? 'img/day_image.svg' : 'img/night_image.svg');
    cityName.style.color = city.weather[0].icon.includes('d') ? "black" : "white";

    updateForecast(forecastList);
    cardInfo.classList.remove('d-none');
}

searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const citySearched = cityValue.value.trim();
    if(citySearched) {
        requestCity(citySearched)
            .then(data => updateWeatherApp(data.current, data.forecast.list))
            .catch(err => console.log(err));
    }
    searchForm.reset();
});