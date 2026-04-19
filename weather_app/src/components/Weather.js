import React, { useState, useEffect } from "react";

function Weather() {

  const [city, setCity] = useState("Pune");
  const [weather, setWeather] = useState(null);

  useEffect(() => {

    const controller = new AbortController();

    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${city}&key=223adabf83084c02986c98df9a51eb1a`,
          { signal: controller.signal }
        );

        const data = await response.json();
        setWeather(data.data[0]);

      } catch (error) {
        console.log("Error:", error);
      }
    };

    fetchWeather();

    // Cleanup function
    return () => {
      controller.abort();
    };

  }, [city]); // runs when city changes

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather Dashboard</h2>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button>Get Weather</button>

      {/* Display Data */}
      {weather && (
        <div>
          <h3>{city}</h3>
          <p>Temperature: {weather.temp} °C</p>
          <p>Weather: {weather.weather.description}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;