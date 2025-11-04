import { WeatherData, ForecastDay } from '../types/weather';

const BASE_URL = 'https://api.open-meteo.com/v1';

export async function getCurrentWeather(city: string): Promise<WeatherData> {
  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!geoResponse.ok) {
      throw new Error('Unable to find city. Please try another search.');
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found. Please try another search.');
    }

    const location = geoData.results[0];
    const { latitude, longitude, name, country } = location;

    const weatherResponse = await fetch(
      `${BASE_URL}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=celsius&wind_speed_unit=kmh&forecast_days=5`
    );

    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data. Please try again.');
    }

    const weatherData = await weatherResponse.json();
    const current = weatherData.current;
    const description = getWeatherDescription(current.weather_code);

    return {
      city: name,
      country: country,
      temperature: Math.round(current.temperature_2m),
      description: description,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m / 3.6,
      icon: getWeatherIcon(current.weather_code),
      main: description,
    };
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : 'Failed to fetch weather data. Please check your connection.'
    );
  }
}

export async function getForecast(city: string): Promise<ForecastDay[]> {
  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    if (!geoResponse.ok) {
      throw new Error('Unable to find city.');
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City not found.');
    }

    const location = geoData.results[0];
    const { latitude, longitude } = location;

    const forecastResponse = await fetch(
      `${BASE_URL}/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&temperature_unit=celsius&forecast_days=5`
    );

    if (!forecastResponse.ok) {
      throw new Error('Failed to fetch forecast.');
    }

    const forecastData = await forecastResponse.json();
    const daily = forecastData.daily;

    return daily.time.slice(0, 5).map((date: string, index: number) => ({
      date: new Date(date).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
      temperature: Math.round(daily.temperature_2m_max[index]),
      description: getWeatherDescription(daily.weather_code[index]),
      icon: getWeatherIcon(daily.weather_code[index]),
      main: getWeatherDescription(daily.weather_code[index]),
    }));
  } catch (error) {
    throw new Error(
      error instanceof Error ? error.message : 'Failed to fetch forecast data. Please try again.'
    );
  }
}

function getWeatherDescription(code: number): string {
  const weatherCodes: { [key: number]: string } = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Foggy',
    51: 'Light Drizzle',
    53: 'Moderate Drizzle',
    55: 'Dense Drizzle',
    61: 'Slight Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    71: 'Slight Snow',
    73: 'Moderate Snow',
    75: 'Heavy Snow',
    77: 'Snow Grains',
    80: 'Slight Rain Showers',
    81: 'Moderate Rain Showers',
    82: 'Violent Rain Showers',
    85: 'Slight Snow Showers',
    86: 'Heavy Snow Showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with Hail',
    99: 'Thunderstorm with Hail',
  };

  return weatherCodes[code] || 'Unknown';
}

function getWeatherIcon(code: number): string {
  if (code === 0) return '☀️';
  if (code === 1 || code === 2) return '⛅';
  if (code === 3) return '☁️';
  if (code === 45 || code === 48) return '🌫️';
  if (code === 51 || code === 53 || code === 55) return '🌧️';
  if (code === 61 || code === 63 || code === 65) return '🌧️';
  if (code === 80 || code === 81 || code === 82) return '🌧️';
  if (code === 71 || code === 73 || code === 75 || code === 77 || code === 85 || code === 86) return '❄️';
  if (code === 95 || code === 96 || code === 99) return '⛈️';
  return '🌤️';
}
