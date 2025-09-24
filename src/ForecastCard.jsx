import React from 'react';

function ForecastCard({ forecast }) {
  return (
    <div className="forecast-container">
      <span className='dayname' >5-Day Forecast</span>
      <div className="forecast-cards">
        {forecast.map((day, index) => {
          const dayWeather = day.weather[0].main;
          let dayIcon = '☁️';
          switch (dayWeather) {
            case 'Clear': dayIcon = '☀️'; break;
            case 'Clouds': dayIcon = '☁️'; break;
            case 'Rain': case 'Drizzle': dayIcon = '🌧️'; break;
            case 'Thunderstorm': dayIcon = '🌩️'; break;
            case 'Snow': dayIcon = '❄️'; break;
            default: dayIcon = '🌥️';
          }
          return (
            <div key={index} className="forecast-day">
              <p>{new Date(day.dt_txt).toLocaleDateString()}</p>
              <p>{Math.round(day.main.temp)}°C</p>
              <p>{dayIcon} {dayWeather}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ForecastCard;
