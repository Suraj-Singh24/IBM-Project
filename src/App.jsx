import React, { useState } from 'react';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';
import ForecastCard from './ForecastCard'; // naya component
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [error, setError] = useState('');

  return (
    <div className="app">
      <h1 className="title">🌤️ SkyPulse</h1>

      <SearchBar
        setWeatherData={setWeatherData}
        setForecastData={setForecastData}
        setError={setError}
      />

      {error && <p className="error">{error}</p>}

      {/* Current weather */}
      <WeatherCard data={weatherData} />

      {/* 5-day forecast in separate container */}
      {forecastData && <ForecastCard forecast={forecastData} />}
    </div>
  );
}

export default App;
