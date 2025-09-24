import React from 'react';

function WeatherCard({ data }) {
  if (!data || !data.main || !data.weather || !data.wind) {
    return (
      <div className="weather-card">
        <p className="loader">No weather data yet. Search a city above.</p>
      </div>
    );
  }

  const { name, main, weather, wind } = data;


  const weatherMain = weather[0].main;
  let icon = '☁️';
  switch (weatherMain) {
    case 'Clear': icon = '☀️'; break;
    case 'Clouds': icon = '☁️'; break;
    case 'Rain': case 'Drizzle': icon = '🌧️'; break;
    case 'Thunderstorm': icon = '🌩️'; break;
    case 'Snow': icon = '❄️'; break;
    default: icon = '🌥️';
  }

  return (
    <div className="weather-card">
      <h2 className='cityname'>{name}</h2>
      <div className="temp">{Math.round(main.temp)}°C</div>
      <div className="icon">{icon}</div>
      <div className="condition">{weatherMain}</div>
      <div className="details">
        <p>💧 Humidity: {main.humidity}%</p>
        <p>🌬️ Wind: {wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
