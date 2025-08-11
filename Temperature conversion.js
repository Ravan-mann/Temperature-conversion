const temperature = document.getElementById("temperature");
const celsius = document.getElementById("otCelsius");
const fahrenheit = document.getElementById("otFahrenheit");
const result = document.getElementById("result");
function convert() {
    let temp = Number(temperature.value);
    if(celsius.checked) {
        let f = (temp * 9/5) + 32;
        result.textContent = `${temp}°C is ${f.toFixed(2)}°F`;
    }
    else if(fahrenheit.checked) {
        let c = (temp - 32) * 5/9;
        result.textContent = `${temp}°F is ${c.toFixed(2)}°C`;
    } 
    else {
        result.textContent = "Please select a conversion option.";            
    }
}
