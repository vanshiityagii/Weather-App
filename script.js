const API_KEY = '00973880df7f7bf88d01f37d3a06adbd'; // paste your actual key here

// Press Enter to search
document.getElementById('cityInput').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    document.getElementById('searchBtn').click();
  }
});

// Search button click
document.getElementById('searchBtn').addEventListener('click', function () {
  let city = document.getElementById('cityInput').value.trim();

  if (city === '') {
    alert('Please enter a city name!');
    return;
  }

  getWeather(city);
});

// Fetch weather from API
function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  // Hide error before new search
  document.getElementById('errorMsg').style.display = 'none';

  fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);

      if (data.cod === '404') {
        document.getElementById('errorMsg').style.display = 'block';
        return;
      }

      displayWeather(data);
    })
    .catch(function (error) {
      console.log('Error:', error);
      document.getElementById('errorMsg').style.display = 'block';
    });
}

// Display weather data on screen
function displayWeather(data) {
  const city = data.name;
  const country = data.sys.country;
  const temp = Math.round(data.main.temp);
  const description = data.weather[0].description;
  const humidity = data.main.humidity;
  const windSpeed = Math.round(data.wind.speed * 3.6); // m/s to km/h
  const rainChance = data.clouds.all;

  // Update UI
  document.getElementById('cityName').textContent = city + ', ' + country;
  document.getElementById('temperature').textContent = temp + '°C';
  document.getElementById('description').textContent = description;
  document.getElementById('humidity').textContent = humidity + '%';
  document.getElementById('wind').textContent = windSpeed + ' km/h';
  document.getElementById('rain').textContent = rainChance + '%';

  // Change temperature color
  const tempEl = document.getElementById('temperature');
  tempEl.className = '';
  if (temp >= 35) {
    tempEl.classList.add('hot');
  } else if (temp <= 15) {
    tempEl.classList.add('cold');
  } else {
    tempEl.classList.add('pleasant');
  }

  // Get suggestions
  getOutfitSuggestion(temp, rainChance);
  getActivitySuggestion(temp, rainChance, windSpeed);
}

// Outfit suggestion
function getOutfitSuggestion(temp, rain) {
  let outfit = '';

  if (temp >= 35) {
    outfit = '🥵 Very hot! Wear light cotton clothes, carry water, use sunscreen.';
  } else if (temp >= 28) {
    outfit = '☀️ Warm day. Light t-shirt or cotton shirt is perfect.';
  } else if (temp >= 20) {
    outfit = '🌤️ Pleasant weather. A light jacket in the evening would be good.';
  } else if (temp >= 10) {
    outfit = '🧥 Cool weather. Wear a jacket or sweater.';
  } else {
    outfit = '🥶 Very cold! Layer up — jacket, muffler, gloves.';
  }

  if (rain > 60) {
    outfit += ' Also carry an umbrella ☂️';
  }

  document.getElementById('outfitText').textContent = outfit;
}

// Activity suggestion
function getActivitySuggestion(temp, rain, wind) {
  let activity = '';

  if (rain > 70) {
    activity = '🌧️ Heavy rain expected. Stay indoors — perfect day for movies or reading!';
  } else if (temp >= 38) {
    activity = '🏠 Extremely hot! Stay indoors between 12–4pm. Keep yourself hydrated.';
  } else if (temp >= 33) {
    activity = '🥵 Very hot outside. Avoid going out in the afternoon. Evening walk is okay.';
  } else if (temp >= 22 && temp <= 32 && rain < 40) {
    activity = '🏃 Great day to go outside! Morning walk, sports, or a park visit — go for it!';
  } else if (temp >= 15 && temp < 22) {
    activity = '🚶 Pleasant weather. Light outdoor activity is fine. Carry a light jacket for evening.';
  } else if (temp < 15) {
    activity = '🧥 Cold outside. Bundle up if going out. Hot coffee weather!';
  } else if (wind > 40) {
    activity = '💨 Very windy today. Avoid outdoor activities. Stay safe.';
  } else {
    activity = '🌤️ Decent day. Light outdoor activity is fine.';
  }

  document.getElementById('activityText').textContent = activity;
}