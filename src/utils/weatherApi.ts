
const API_KEY = "4da2a504360e42579d2f069ce7a8cd79"; // OpenWeatherMap free API key

export interface WeatherData {
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  city: string;
  country: string;
  icon: string;
}

export const fetchWeather = async (location: string = "New York"): Promise<WeatherData | null> => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      temperature: Math.round(data.main.temp),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      city: data.name,
      country: data.sys.country,
      icon: data.weather[0].icon
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
};
