import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null); 

  useEffect(() => {
    getWeather()
      .then((data) => {
        setWeather(data);
        setLastUpdate(new Date()); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { weather, loading, error, lastUpdate };
}
