import React, { useState, useEffect } from "react";
import axios from "axios";

function WeatherModule() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Hyderabad");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/weather?city=${city}`);
        setWeather(response.data);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      }
    };
    fetchWeather();
  }, [city]);

  return (
    <div className="card">
      <h2>🌦 Real-time Weather</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />
      {weather ? (
        <p>
          {weather.name}: {weather.main.temp}°C, {weather.weather[0].description}
        </p>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default WeatherModule;
