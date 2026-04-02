"use strict";
console.log("My temperature.js is loaded!");
let temperature;
let forecast = "Test";

do {
    temperature = prompt("Enter a temperature in degrees Fahrenheit\n" +
        "Or enter 999 to quit", 999);

    temperature = parseFloat(temperature);

    if (temperature === 999) {
        break;
    }

    else if (isNaN(temperature)) {
        alert("Please enter a valid number .");
    }
    else if (temperature < 0) {
        forecast = "Wow, I know what that feels like today.";
    }
    else if (temperature <= 32) {
        forecast = "That's freezing.";
    }
    else if (temperature <= 49) {
        forecast = "That's frigid in the summer but balmy in the winter!";
    }
    else if (temperature <= 64) {
        forecast = "Very relaxing if it's not too windy.";
    }
    else if (temperature <= 75) {
        forecast = "Nice- it's often the most comfortable temperature.";
    }
    else if (temperature <= 89) {
        forecast = "Warm weather for sure.";
    }
    else if (temperature <= 100) {
        forecast = "I hope it's not humid too.";
    }
    else {
        forecast = "Extreme heat warning!!";
    }
        const html = `<p style='text-indent:25px;'>Temp:${temperature} - ${forecast}</p>`;
            document.write(html);

} while (temperature !== 999);

document.write(`<br><p style='text-indent:25px;'>Have a nice day!</p><br>`);

document.addEventListener("DOMContentLoaded")