const btn = document.getElementById("search-btn");
const inputbox = document.getElementById("cityname");
const output = document.getElementById("output");
const city = document.getElementById("city");
const countrycode = document.getElementById("countycode");
const wdesc = document.getElementById("wdesc");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wspeed = document.getElementById("wspeed");

function renderData(data) {
    output.classList.remove("hidden");

    city.innerText = data.name;
    countrycode.innerText = data.sys.country;
    wdesc.innerText = data.weather[0].description;
    temp.innerText = data.main.temp;
    humidity.innerText = data.main.humidity;
    wspeed.innerText = data.wind.speed;
}

btn.addEventListener("click", async (e) => {
    try {
        const city = inputbox.value;
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6b35bb5c3da1f09383f73917872b06ad`);
        if (!res.ok) {
            throw new Error(`HTTP Network Error...`);
        }
        const data = await res.json();
        console.log(data);
        renderData(data);
    } catch (err) {
        console.log(err);
    }

})