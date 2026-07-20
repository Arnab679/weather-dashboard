# Weather Dashboard

## Overview

The Weather Dashboard is a web application built using HTML, CSS, and JavaScript that allows users to search for any city and view its current weather information in real time. The application fetches live weather data from the Open-Meteo REST API using asynchronous JavaScript (`async/await`) and displays the results dynamically on the webpage.

## Features

* Search weather by city name
* Display current temperature
* Display humidity
* Display wind speed
* Fetch real-time weather data using the Fetch API
* Parse and display JSON data
* Handle invalid city names and network errors
* Responsive and user-friendly interface

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API
* Async/Await
* Open-Meteo REST API

## Project Structure

```text
weather-dashboard/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Run the project using Live Server or open `index.html` in a web browser.
4. Enter a city name and click the **Search** button to view the current weather details.

## Learning Outcomes

This project helped me understand:

* Working with REST APIs
* Making asynchronous requests using Fetch API
* Using `async` and `await`
* Parsing JSON responses
* DOM manipulation
* Error handling in JavaScript
* Building responsive web applications

## API Used

Open-Meteo API

* Geocoding API – Converts a city name into latitude and longitude.
* Weather Forecast API – Retrieves current weather information based on coordinates.

## Future Improvements

* Display weather icons based on conditions
* Add a loading indicator while fetching data
* Show a 5-day weather forecast
* Save recent searches using Local Storage
* Add dark mode support

## Author

**Arnab Swain**
