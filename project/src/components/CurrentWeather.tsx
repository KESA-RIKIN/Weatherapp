import { Droplets, Wind } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export default function CurrentWeather({ weather }: CurrentWeatherProps) {
  return (
    <div className="text-center text-white animate-fadeIn">
      <h1 className="text-5xl font-bold mb-2">
        {weather.city}, {weather.country}
      </h1>

      <div className="flex items-center justify-center my-8">
        <div className="text-9xl drop-shadow-2xl">
          {weather.icon}
        </div>
      </div>

      <div className="mb-4">
        <div className="text-7xl font-bold mb-2">{weather.temperature}°C</div>
        <div className="text-2xl capitalize opacity-90">{weather.description}</div>
      </div>

      <div className="flex items-center justify-center gap-8 mt-8">
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
          <Droplets className="w-6 h-6" />
          <span className="text-lg font-semibold">{weather.humidity}%</span>
        </div>
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
          <Wind className="w-6 h-6" />
          <span className="text-lg font-semibold">{weather.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  );
}
