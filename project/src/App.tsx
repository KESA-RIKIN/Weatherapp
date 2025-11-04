import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import ErrorMessage from './components/ErrorMessage';
import LoadingSpinner from './components/LoadingSpinner';
import { getCurrentWeather, getForecast } from './utils/weatherApi';
import { getWeatherBackground } from './utils/weatherBackgrounds';
import { WeatherData, ForecastDay } from './types/weather';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [background, setBackground] = useState('bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600');

  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      setBackground(getWeatherBackground(weatherData.main));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeather(null);
      setForecast([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleSearch('London');
  }, []);

  return (
    <div className={`min-h-screen ${background} transition-all duration-1000 ease-in-out`}>
      <div className="min-h-screen backdrop-blur-sm bg-black/10">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center gap-12">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />

            {error && <ErrorMessage message={error} />}

            {isLoading && <LoadingSpinner />}

            {!isLoading && weather && (
              <>
                <CurrentWeather weather={weather} />
                {forecast.length > 0 && <Forecast forecast={forecast} />}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
