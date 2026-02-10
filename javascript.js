const SearchBtn = document.getElementById('searchBtn');
const In = document.getElementById('in');
const loader = document.getElementById('loader');
const card = document.getElementById('weatherCard');

const Temp = document.getElementById('Temperature');
const Condition = document.getElementById('Condition');
const Humidity = document.getElementById('Humidity');
const Pressure = document.getElementById('Pressure');
const WindSpeed = document.getElementById('WindSpeed');
const Visibility = document.getElementById('Visibility');
const FeelsLike = document.getElementById('FeelsLike');
const SeaLevel = document.getElementById('Sea-Level');
const pic = document.getElementById('pic');
const Location = document.getElementById('Location');

async function checkWeather(city) {
    const apiKey = '781e741fbc8d4e08041a1d877b5d7270';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    loader.style.display = "block";
    card.style.display = "none";

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            alert("City not found");
            loader.style.display = "none";
            return;
        }

        Location.innerText = `${data.name}, ${data.sys.country}`;
        Temp.innerText = `${Math.round(data.main.temp)}°C`;
        Condition.innerText = data.weather[0].main;
        FeelsLike.innerText = `Feels Like: ${Math.round(data.main.feels_like)}°C`;
        Humidity.innerText = `Humidity: ${data.main.humidity}%`;
        Pressure.innerText = `Pressure: ${data.main.pressure} hPa`;
        WindSpeed.innerText = `Wind Speed: ${data.wind.speed} m/s`;
        Visibility.innerText = `Visibility: ${data.visibility / 1000} km`;
        SeaLevel.innerText = data.main.sea_level ? `Sea Level: ${data.main.sea_level} hPa` : "";

        pic.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        changeBackground(data.weather[0].main);

        loader.style.display = "none";
        card.style.display = "block";

    } catch (error) {
        alert("Error fetching weather");
        loader.style.display = "none";
    }
}

function changeBackground(condition) {
    const bg = {
        Clear: "#56ccf2",
        Clouds: "#757f9a",
        Rain: "#314755",
        Snow: "#83a4d4",
        Haze: "#3e5151"
    };
    document.body.style.background = bg[condition] || "#0072ff";
}

SearchBtn.addEventListener('click', () => {
    if (In.value.trim()) checkWeather(In.value.trim());
});

In.addEventListener('keypress', e => {
    if (e.key === "Enter") SearchBtn.click();
});
