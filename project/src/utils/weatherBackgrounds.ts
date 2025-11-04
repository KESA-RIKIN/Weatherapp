export function getWeatherBackground(weatherDescription: string): string {
  const weather = weatherDescription.toLowerCase();

  if (weather.includes('clear') || weather.includes('sunny')) {
    return 'bg-gradient-to-br from-sky-300 via-blue-400 to-blue-500';
  } else if (weather.includes('partly') || weather.includes('mainly')) {
    return 'bg-gradient-to-br from-blue-300 via-slate-400 to-slate-500';
  } else if (weather.includes('cloudy') || weather.includes('overcast')) {
    return 'bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600';
  } else if (weather.includes('rain') || weather.includes('shower') || weather.includes('drizzle')) {
    return 'bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800';
  } else if (weather.includes('snow')) {
    return 'bg-gradient-to-br from-blue-100 via-blue-200 to-slate-300';
  } else if (weather.includes('thunderstorm') || weather.includes('thunder') || weather.includes('hail')) {
    return 'bg-gradient-to-br from-purple-950 via-gray-900 to-black';
  } else if (weather.includes('fog')) {
    return 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500';
  }

  return 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600';
}
