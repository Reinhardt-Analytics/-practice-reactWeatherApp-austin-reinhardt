import React from "react";

const cities = ["New York", "London", "Tokyo"];

export default function CityList({ selectedCity, onSelect }) {
  return (
    <section className="card">
      <h2 className="h2">Choose a city</h2>
      <ul className="city-list">
        {cities.map((city) => (
          <li key={city}>
            <button
              className={`city-btn ${selectedCity === city ? "is-active" : ""}`}
              onClick={() => onSelect(city)}
            >
              {city}
            </button>
          </li>
        ))}
      </ul>
      <p className="hint">
        Click a city to load its forecast. You can come back and switch anytime.
      </p>
    </section>
  );
}
