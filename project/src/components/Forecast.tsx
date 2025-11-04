import { ForecastDay } from '../types/weather';

interface ForecastProps {
  forecast: ForecastDay[];
}

export default function Forecast({ forecast }: ForecastProps) {
  return (
    <div className="w-full max-w-4xl mt-12 animate-slideUp">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">5-Day Forecast</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center text-white hover:bg-white/30 transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <div className="font-semibold mb-3 text-sm">{day.date}</div>
            <div className="text-5xl mx-auto drop-shadow-lg mb-2">
              {day.icon}
            </div>
            <div className="text-3xl font-bold my-2">{day.temperature}°C</div>
            <div className="text-sm capitalize opacity-90">{day.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
