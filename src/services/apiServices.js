import axios from "axios";

// Standard HTTP Configurations
const newsKey = import.meta.env.VITE_NEWS_API_KEY;
const omdbKey = import.meta.env.VITE_OMDB_API_KEY;
const openWeatherKey = import.meta.env.VITE_OPENWEATHER_API_KEY;


const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com",
});

// Weather Fetcher Method

const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  timeout: 10000,
});

export const fetchCurrentWeather = async (city, openWeatherKey) => {
  const cleanCity = city?.trim();

  if (!cleanCity) throw new Error("City is required.");
  if (!openWeatherKey) throw new Error("Weather API key is missing.");

  try {
    const response = await weatherClient.get("/weather", {
      
      params: {
        q: cleanCity,
        units: "metric",
        appid: openWeatherKey,
      },
    });
    console.log("API RESPONSE:", response.data);
    const data = response.data;

    if (!data?.main || !data?.weather?.length) {
      throw new Error("Empty weather response.");
    }

    return {
      city: data.name || cleanCity,
      temperature: data.main.temp,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind?.speed,
      condition: data.weather[0]?.main || "Unknown",
      icon: data.weather[0]?.icon || null,
    };
  } catch (error) {
  console.log("ERROR:", error);
  console.log("RESPONSE:", error.response);
  console.log("DATA:", error.response?.data);

  throw error;
}
};


// News Fetcher Method
export const fetchTopHeadlines = async (
  category = "general",
   newsKey
  ) => {
  try {
    const response = await newsClient.get("/top-headlines", {
      params: {
        category,
        language: "en",
        apiKey: newsKey,
      },
    });
    
    console.log("NEWS RESPONSE:", response.data);

    return response.data.articles || [];
  } catch (error) {
    console.error("News service failure:", error);
    throw error;
  }
};


// Movie Fetcher Method
export const searchMovieByGenre = async (query, omdbKey) => {
  try {
    const response = await movieClient.get(`/?s=${encodeURIComponent(query)}&type=movie&apikey=${omdbKey}`);
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie query service failure:", error);
    throw error;
  }
};

 
// Detailed Movie Fetcher Method
export const fetchMovieDetails = async (imdbID, omdbKey) => {
  try {
    const response = await movieClient.get(`/?i=${imdbID}&plot=full&apikey=${omdbKey}`);
    return response.data;
  } catch (error) {
    console.error("Movie detail payload query error:", error);
    throw error;
  }
};