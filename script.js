const button = document.querySelector('button'); 

async function fetchweather(city) {
    const Apikey = "3e78dffa331368cf098fb6c7348ed255";
    const url2 = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${Apikey}`;
    // Getting Lat and Lon 
    const responesegeo = await fetch(url2); 
    const geodata = await responesegeo.json(); 
    const lat = geodata[0].lat;
    const lon = geodata[0].lon;
    
    // Getting Weather
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${Apikey}&units=metric`;
    const response = await fetch(url); 
    const data = (await response).json();
    console.log(data)
    return data;

}

function updateall(returndata) { 
    document.querySelector('.nameheading').textContent = returndata.city.name;
    document.querySelector('#temp').textContent = returndata.list[0].main.temp;
    document.querySelector('#replacement').textContent = returndata.list[0].wind.speed;
    document.querySelector('#humid').textContent = returndata.humidity
    document.querySelector('.date').textContent = returndata.list[0].dt_txt.split(' ')[0];
    const fetchdata = document.querySelectorAll('#day1, #day2, #day3, #day4, #day5')
    fetchdata.forEach((element,index) => {
        const listindex = (index+1)*8 -1; 
        const daydata = returndata.list[listindex]; 
        
        // Date for next 5 days
        const dayval  = element.querySelector(`#days${index + 1}`);
        dayval.textContent = daydata.dt_txt.split(' ')[0];
        
        // Temperature for next 5 days
        const tempvalue = element.querySelector(`#temp${index + 1}`)
        tempvalue.textContent = daydata.main.temp 
        
        // Wind for next 5 days
        const windval = element.querySelector(`#replacement${index + 1}`);
        windval.textContent = daydata.wind.speed
        
        // Humidity for next 5 days
        const humidity = element.querySelector(`#humid${index + 1}`);
        humidity.textContent = daydata.humidity
    });
}


// Click Functionality 
button.addEventListener('click', async function(event) {
    const city = document.querySelector('input').value.trim(); 
    const returndata = await fetchweather(city);
    updateall(returndata)
});

// Enter Functionality 
document.addEventListener('keydown',async function(event) { 
    if (event.key === 'Enter') { 
        const city = document.querySelector('input').value.trim(); 
        const returndata = await fetchweather(city);
        updateall(returndata)
    } else { 
        return;
    }
})


