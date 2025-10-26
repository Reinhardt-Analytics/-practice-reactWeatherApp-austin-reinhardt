import React, { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";

export default function App() {
  const [selectedCity, setSelectedCity] = useState("");

  function handleSelect(city) {
    setSelectedCity(city);
  }
  function handleBack() {
    setSelectedCity("");
  }

  return (
    <div className="app">
      <header className="site-header">
        <h1 className="title">Weather Check</h1>
        <p className="tagline">
          Your source for news weather.
        </p>
      </header>

      <main className="content">
        {!selectedCity ? (
          <CityList selectedCity={selectedCity} onSelect={handleSelect} />
        ) : (
          <CityForecast city={selectedCity} onBack={handleBack} />
        )}
      </main>

      <footer className="site-footer">
        <small>&copy; WeatherCheck 2025. All rights reserved.</small>
      </footer>
    </div>
  );
}
