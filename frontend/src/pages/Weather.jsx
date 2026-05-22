import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Sun, Cloud, CloudRain, CloudSun } from "lucide-react";

const Weather = () => {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (targetCity) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/weather/${targetCity}`);
      const data = await res.json();
      const current = data.current_condition[0];
      const area = data.nearest_area[0];
      setWeather({
        temp: current.temp_C,
        condition: current.weatherDesc[0].value,
        city: area.areaName[0].value,
        humidity: current.humidity,
        wind: current.windspeedKmph,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) fetchWeather(city);
  };

  const getWeatherIcon = (cond) => {
    const c = cond.toLowerCase();
    if (c.includes("sun") || c.includes("clear"))
      return <Sun className="text-yellow-400" size={64} />;
    if (c.includes("cloud") && c.includes("sun"))
      return <CloudSun className="text-gray-400" size={64} />;
    if (c.includes("cloud"))
      return <Cloud className="text-gray-300" size={64} />;
    if (c.includes("rain") || c.includes("showers"))
      return <CloudRain className="text-blue-400" size={64} />;
    return <Sun className="text-yellow-400" size={64} />;
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <form onSubmit={handleSearch} className="relative mb-12">
        <MapPin
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          className="w-full p-5 pl-12 rounded-3xl bg-white shadow-xl border-none outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-xl"
        />
        {loading && (
          <div className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
        )}
      </form>

      {weather && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-blue-50/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bold text-[#4d4844] mb-2">
                {weather.city}
              </h2>
              <p className="text-xl text-gray-400 capitalize">
                {weather.condition}
              </p>
              <div className="mt-8 flex items-baseline gap-2">
                <span className="text-8xl font-black text-[#4d4844]">
                  {weather.temp}°
                </span>
                <span className="text-3xl font-bold text-gray-300 underline underline-offset-8">
                  C
                </span>
              </div>
            </div>
            <div className="bg-blue-50/30 p-12 rounded-full">
              {getWeatherIcon(weather.condition)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mt-16">
            <div className="bg-gray-50/50 p-6 rounded-3xl flex flex-col items-center gap-3">
              <span className="text-blue-500/60 uppercase tracking-widest text-[10px] font-bold">
                Humidity
              </span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#4d4844]">
                  {weather.humidity}
                </span>
                <span className="text-sm opacity-40">%</span>
              </div>
            </div>
            <div className="bg-gray-50/50 p-6 rounded-3xl flex flex-col items-center gap-3">
              <span className="text-blue-500/60 uppercase tracking-widest text-[10px] font-bold">
                Wind Speed
              </span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#4d4844]">
                  {weather.wind}
                </span>
                <span className="text-sm opacity-40">km/h</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Weather;