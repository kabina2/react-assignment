import React from "react";

// Function to pick icon based on temperature
function getWeatherIcon(temp) {
  if (temp < 10) return "❄️";      // Cold
  if (temp < 25) return "⛅";       // Moderate
  return "☀️";                      // Hot
}

export default function WeatherCard({ weather, loading, error, lastUpdate }) {
  if (loading) return <p style={{ textAlign: "center" }}>Loading weather data...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>Error: {error}</p>;

  return (
    <div style={cardStyle}>
      <h2 style={titleStyle}>
        {getWeatherIcon(weather.temperature)} Kathmandu Weather
      </h2>

      <div style={infoStyle}>
        <p>🌡 <strong>Temperature:</strong> {weather.temperature} °C</p>
        <p>💨 <strong>Wind Speed:</strong> {weather.windspeed} km/h</p>
        <p>🧭 <strong>Wind Direction:</strong> {weather.winddirection}°</p>
        {lastUpdate && (
          <p style={{ fontSize: "14px", color: "#555" }}>
            Last Updated: {lastUpdate.toLocaleTimeString()}
          </p>
        )}
      </div>
    </div>
  );
}

// Inline styles
const cardStyle = {
  maxWidth: "350px",
  margin: "50px auto",
  padding: "25px",
  borderRadius: "15px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
  backgroundColor: "#f0f8ff",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  textAlign: "center",
};

const titleStyle = {
  marginBottom: "20px",
  color: "#1e3a8a",
};

const infoStyle = {
  fontSize: "18px",
  lineHeight: "1.8",
  color: "#1f2937",
};
