const city = document.querySelector('#city')
const btnSearch = document.querySelector('#btn-search')
const results = document.querySelector('#results')
const error = document.querySelector('#error')

btnSearch.addEventListener("click", function(){
    const cityName = city.value
    weather(cityName)
})

async function weather(city){
    try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${CONFIG.API_KEY}&units=metric`
        const response = await fetch(url)
        let data = await response.json()

        if(data.cod !== 200){
            throw new Error('City not found')
        }

        const {name, main, weather: weatherInfo} = data

        results.innerHTML = `
            <p style="font-size:18px; font-weight:700;">${name}</p>
            <p style="font-size:48px; font-weight:300;">${main.temp.toFixed(1)}°C</p>
            <p style="font-size:16px; text-transform:capitalize;">${weatherInfo[0].description}</p>
            <p style="font-size:14px; opacity:0.8;">Humidity: ${main.humidity}%</p>
        `
        error.textContent = ''

    } catch(err){
        error.textContent = 'City not found, please try again!'
        results.innerHTML = ''
    }
}