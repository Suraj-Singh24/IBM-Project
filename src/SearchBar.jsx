import React, { useState } from 'react';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

function SearchBar({ setWeatherData, setForecastData, setError }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchForecast = async (city) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== "200") {
        setForecastData(null);
      } else {
        // Convert 3-hour forecast to daily
        const daily = [];
        const map = {};
        data.list.forEach(item => {
          const date = item.dt_txt.split(" ")[0]; 
          if (!map[date]) {
            map[date] = item;
            daily.push(item);
          }
        });
        setForecastData(daily.slice(0, 5)); 
      }
    } catch (err) {
      console.error(err);
      setForecastData(null);
    }
  };

  const fetchWeather = async () => {
    if (!input.trim()) return;

    if (!API_KEY) {
      setError('API key is missing. Check your .env file.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError('City not found. Please try again.');
        setWeatherData(null);
        setForecastData(null);
      } else {
        setWeatherData(data);
        setError('');
        fetchForecast(input); 
      }
    } catch (err) {
      setError('Something went wrong. Please try again later.');
      setWeatherData(null);
      setForecastData(null);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Enter city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && fetchWeather()}
      />
      <button onClick={fetchWeather}>Search</button>
      {loading && <p className="loader">Fetching weather data...</p>}
    </div>
  );
}

export default SearchBar;
