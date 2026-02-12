const API_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current_weather=true";

export async function getWeather() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data.current_weather;
}
