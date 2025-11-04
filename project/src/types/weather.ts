export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  main: string;
}

export interface ForecastDay {
  date: string;
  temperature: number;
  description: string;
  icon: string;
  main: string;
}
