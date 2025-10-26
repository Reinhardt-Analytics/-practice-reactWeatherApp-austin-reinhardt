import React, { useEffect, useRef, useState } from "react";
import { weatherData } from "../data";

// Simulate a network fetch with a little delay
function getWeather(cityKey) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(weatherData[cityKey] ?? null);
    }, 700);
  });
}

export default function CityForecast({ city, onBack }) {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const detailsRef = useRef(null);

  // Convert display name to our keys (e.g., "New York" -> "NewYork")
  const cityKey = city.replace(/\s+/g, "");

  useEffect(() => {
    let isCancelled = false;
    setStatus("loading");
    setError("");
    setForecast(null);

    getWeather(cityKey)
      .then((data) => {
        if (isCancelled) return;
        if (!data) {
          setStatus("error");
          setError("We couldn’t find data for that city.");
        } else {
          setForecast(data);
          setStatus("success");
        }
      })
      .catch(() => {
        if (isCancelled) return;
        setStatus("error");
        setError("Something went wrong while fetching the weather.");
      });

    return () => {
      isCancelled = true; // avoid state updates after unmount
    };
  }, [cityKey]);

  function handleScrollToDetails() {
    detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section className="card">
      <div className="header-row">
        <h2 className="h2">Forecast: {city}</h2>
        <button className="link-btn" onClick={onBack}>
          ← Back to city list
        </button>
      </div>

      {status === "loading" && <p className="muted">Loading forecast…</p>}
      {status === "error" && <p className="error">{error}</p>}
      {status === "success" && forecast && (
        <>
          <div className="summary-row">
            <div className="summary">
              <strong>Today:</strong> {forecast.summary}
            </div>
            <button className="primary-btn" onClick={handleScrollToDetails}>
              View details
            </button>
          </div>

          <div ref={detailsRef} className="details">
            <h3 className="h3">Details</h3>
            <p>{forecast.details}</p>
          </div>
        </>
      )}
    </section>
  );
}
