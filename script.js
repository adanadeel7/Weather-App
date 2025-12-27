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
    console.log("Parsed Data:", data);
    return data;

}



function datetostring(date) { 

}

// Click Functionality 
button.addEventListener('click', async function(event) {
    const city = document.querySelector('input').value.trim(); 
    const returndata = await fetchweather(city);
    document.querySelector('.nameheading').textContent = returndata.city.name;
    document.querySelector('#temp1').textContent = returndata.list[0].main.temp;
    document.querySelector('#replacement1').textContent = returndata.list[0].main.wind.speed;


    console.log(returndata);
})



