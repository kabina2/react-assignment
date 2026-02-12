import WeatherCard from "./components/WeatherCard";
import { useWeather } from "./hooks/useWeather";

function App() {
  const { weather, loading, error, lastUpdate } = useWeather();

  return (
    <div style={appStyle}>
      <WeatherCard
        weather={weather}
        loading={loading}
        error={error}
        lastUpdate={lastUpdate}
      />
    </div>
  );
}

export default App;

const appStyle = {
  minHeight: "100vh",               // full viewport height
  width: "100vw",                    // full viewport width
  display: "flex",                   // enable flexbox
  justifyContent: "center",          // center horizontally
  alignItems: "center",              // center vertically
  background: "linear-gradient(135deg, #a2d2ff, #ffffff)",  // gradient background
};
