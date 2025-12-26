const button = document.querySelector('button'); 

async function fetchweather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3e78dffa331368cf098fb6c7348ed255&units=metric`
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
    document.querySelector('.nameheading').textContent = returndata.name;
    document.querySelector('#temp1').textContent = returndata.main.temp;
    console.log(returndata);
})

