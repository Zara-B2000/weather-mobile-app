import { BACKEND_URL } from '../config';

export async function fetchWeatherData({ lat, lon, city }) {
  let url;
  if (lat !== undefined && lon !== undefined) {
    url = `${BACKEND_URL}/api/weather?lat=${lat}&lon=${lon}`;
  } else if (city) {
    url = `${BACKEND_URL}/api/weather?city=${encodeURIComponent(city)}`;
  } else {
    throw new Error('Please provide coordinates (lat, lon) or city name');
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = errorData.error || 'Failed to fetch weather data';
      console.error('[weatherApi] API Error:', errorMessage);
      throw new Error(errorMessage);
    }
    return await response.json();
  } catch (error) {
    console.error('[weatherApi] fetchWeatherData Error:', error);
    throw error;
  }
}

export async function searchCities(query) {
  if (!query || query.length < 2) {
    return [];
  }

  try {
    const response = await fetch(`${BACKEND_URL}/api/weather/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Search API error:', error);
    return [];
  }
}
