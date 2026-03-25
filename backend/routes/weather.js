const express = require("express");
const fetch = require("node-fetch");
const router = express.Router();

function getApiKey(res) {
  const apiKey = process.env.OPENWEATHERMAP_API_KEY;
  if (!apiKey || apiKey === "your_api_key_here") {
    res
      .status(500)
      .json({ error: "OpenWeatherMap API key not configured in .env" });
    return null;
  }
  return apiKey;
}

function getDailyForecast(list) {
  const dailyMap = {};

  list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyMap[date]) {
      dailyMap[date] = {
        dt: item.dt,
        temps: [],
        conditions: [],
        icons: [],
        pop: 0,
      };
    }
    dailyMap[date].temps.push(item.main.temp);
    dailyMap[date].conditions.push(item.weather[0].main);
    dailyMap[date].icons.push(item.weather[0].icon);
    dailyMap[date].pop = Math.max(dailyMap[date].pop, item.pop || 0);
  });

  return Object.values(dailyMap)
    .slice(0, 5)
    .map((day) => ({
      dt: day.dt,
      tempMax: Math.round(Math.max(...day.temps)),
      tempMin: Math.round(Math.min(...day.temps)),
      condition: getMostFrequent(day.conditions),
      icon: day.icons[Math.floor(day.icons.length / 2)],
      pop: Math.round(day.pop * 100),
    }));
}

function getMostFrequent(arr) {
  const counts = {};
  arr.forEach((item) => {
    counts[item] = (counts[item] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

// GET /api/weather?lat=...&lon=... OR /api/weather?city=...
router.get("/", async (req, res) => {
  const { lat, lon, city } = req.query;
  const apiKey = getApiKey(res);
  if (!apiKey) return;

  let currentUrl, forecastUrl;

  if (lat && lon) {
    currentUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  } else if (city) {
    currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
  } else {
    return res
      .status(400)
      .json({ error: "Please provide coordinates (lat, lon) or city name" });
  }

  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(currentUrl),
      fetch(forecastUrl),
    ]);

    if (!currentRes.ok) {
      const errorData = await currentRes.json().catch(() => ({}));
      return res
        .status(currentRes.status)
        .json({ error: errorData.message || "Failed to fetch current weather" });
    }
    if (!forecastRes.ok) {
      const errorData = await forecastRes.json().catch(() => ({}));
      return res
        .status(forecastRes.status)
        .json({ error: errorData.message || "Failed to fetch forecast data" });
    }

    const currentData = await currentRes.json();
    const forecastData = await forecastRes.json();

    const weatherData = {
      location: {
        name: currentData.name,
        country: currentData.sys.country,
        lat: currentData.coord.lat,
        lon: currentData.coord.lon,
      },
      current: {
        temp: Math.round(currentData.main.temp),
        feelsLike: Math.round(currentData.main.feels_like),
        humidity: currentData.main.humidity,
        windSpeed: Math.round(currentData.wind.speed * 3.6),
        condition: currentData.weather[0].main,
        description: currentData.weather[0].description,
        icon: currentData.weather[0].icon,
        pressure: currentData.main.pressure,
        visibility: currentData.visibility / 1000,
        sunrise: currentData.sys.sunrise,
        sunset: currentData.sys.sunset,
        dt: currentData.dt,
        timezone: currentData.timezone,
      },
      hourly: forecastData.list.slice(0, 8).map((item) => ({
        dt: item.dt,
        temp: Math.round(item.main.temp),
        condition: item.weather[0].main,
        icon: item.weather[0].icon,
        pop: Math.round((item.pop || 0) * 100),
      })),
      daily: getDailyForecast(forecastData.list),
    };

    res.json(weatherData);
  } catch (err) {
    console.error("Weather API error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

// GET /api/weather/search?q=...
router.get("/search", async (req, res) => {
  const { q } = req.query;
  const apiKey = getApiKey(res);
  if (!apiKey) return;

  if (!q || q.length < 2) {
    return res.json({ results: [] });
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${apiKey}`
    );

    if (!response.ok) {
      return res.json({ results: [] });
    }

    const data = await response.json();
    const results = data.map((item) => ({
      name: item.name,
      country: item.country,
      state: item.state,
      lat: item.lat,
      lon: item.lon,
    }));

    res.json({ results });
  } catch (err) {
    console.error("Search API error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

module.exports = router;
