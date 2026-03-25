/**
 * Returns an Ionicons icon name for the given weather condition.
 */
export function getWeatherIconName(condition, icon) {
  const isNight = icon?.includes('n');

  switch (condition?.toLowerCase()) {
    case 'clear':
      return isNight ? 'moon' : 'sunny';
    case 'clouds':
      if (icon?.includes('02')) {
        return isNight ? 'cloudy-night' : 'partly-sunny';
      }
      return 'cloudy';
    case 'rain':
    case 'drizzle':
      return 'rainy';
    case 'thunderstorm':
      return 'thunderstorm';
    case 'snow':
      return 'snow';
    case 'mist':
    case 'fog':
    case 'haze':
      return 'cloud';
    default:
      return 'sunny';
  }
}

/**
 * Returns an icon color in hex for the given weather condition.
 */
export function getWeatherIconColor(condition, icon) {
  const isNight = icon?.includes('n');

  switch (condition?.toLowerCase()) {
    case 'clear':
      return isNight ? '#fef08a' : '#facc15';
    case 'clouds':
      if (icon?.includes('02')) {
        return isNight ? '#cbd5e1' : '#fbbf24';
      }
      return '#94a3b8';
    case 'rain':
    case 'drizzle':
      return '#60a5fa';
    case 'thunderstorm':
      return '#a78bfa';
    case 'snow':
      return '#a5f3fc';
    case 'mist':
    case 'fog':
    case 'haze':
      return '#94a3b8';
    default:
      return '#facc15';
  }
}

/**
 * Returns a gradient color array for LinearGradient based on weather conditions.
 */
export function getWeatherGradient(condition, icon) {
  const isNight = icon?.includes('n');

  if (isNight) {
    return ['#312e81', '#581c87', '#0f172a'];
  }

  switch (condition?.toLowerCase()) {
    case 'clear':
      return ['#f59e0b', '#f97316', '#f43f5e'];
    case 'clouds':
      return ['#94a3b8', '#64748b', '#475569'];
    case 'rain':
    case 'drizzle':
      return ['#475569', '#2563eb', '#0e7490'];
    case 'thunderstorm':
      return ['#1e293b', '#6b21a8', '#312e81'];
    case 'snow':
      return ['#e2e8f0', '#bfdbfe', '#67e8f9'];
    case 'mist':
    case 'fog':
    case 'haze':
      return ['#94a3b8', '#64748b', '#475569'];
    default:
      return ['#38bdf8', '#3b82f6', '#4f46e5'];
  }
}

/**
 * Format a UNIX timestamp + timezone offset to a time string.
 */
export function formatTime(timestamp, timezone) {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}

/**
 * Get the current local time string for a timezone offset.
 */
export function getCurrentTime(timezone) {
  // Date.now() represents milliseconds since Unix epoch in exactly UTC.
  // Apply the target location's timezone offset (which is in seconds).
  const targetTimeMs = Date.now() + timezone * 1000;
  const targetDate = new Date(targetTimeMs);
  
  return targetDate.toLocaleString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  });
}

/**
 * Format a UNIX timestamp to an hour string (e.g. "3 PM").
 */
export function formatHour(timestamp, timezone = 0) {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true,
    timeZone: 'UTC',
  });
}

/**
 * Format a UNIX timestamp to a day name.
 */
export function formatDay(timestamp, index, timezone = 0) {
  if (index === 0) return 'Today';
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
}

/**
 * Format a UNIX timestamp to a short date (e.g. "Mar 23").
 */
export function formatDate(timestamp, timezone = 0) {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}
