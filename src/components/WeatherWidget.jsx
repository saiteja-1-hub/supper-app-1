import React, { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../services/apiServices";

import "./WeatherWidget.css"
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
   
  const [currentTime, setCurrentTime] = useState(new Date());
  
   useEffect(() => {
      const timer = setInterval(() => {
        setCurrentTime(new Date());
      }, 1000);
  
      return () => clearInterval(timer);
    }, []);

  useEffect(() => {
    const loadWeather = async () => {
      try {
        setLoading(true);
        setError("");

        if (!API_KEY) {
          throw new Error("Weather API key is missing.");
        }

          const data = await fetchCurrentWeather("Hyderabad", API_KEY);
          console.log("WEATHER DATA:", data);
        setWeather(data);
      } catch (err) {
        console.log(err)
       
        setError(err.message || "Unable to load weather information.");
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
  }, []);

  if (loading) return <p>Loading weather...</p>;
  if (error) return <p>{error}</p>;
  if (!weather) return <p>No weather data available.</p>;

  return (
    <div className="wether-main-bg"> 
    
    <div className="date-bg">  

     <h1 className="date-text">
      {`${String(currentTime.getMonth() + 1).padStart(2, "0")}-${String(
        currentTime.getDate()
       ).padStart(2, "0")}-${currentTime.getFullYear()}`}
     </h1>

     <h2 className="date-text"> {currentTime.toLocaleTimeString("en-IN")} </h2>

   </div>
     
      <div className="wether-container"> 
        
        <div>  
           {weather.icon && (
        <img className="cloud-icon"
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.condition}
        />
      )}
        <p className="cloud-text"> {weather.condition}</p>
      </div> 

      <div className="vertical-line"></div>

       <div> 
          <p className="temperature"> {weather.temperature}°C</p>

        <div className="small-weather-flex">  
          <img className="wether-icon" src="https://res.cloudinary.com/deeks3t4f/image/upload/v1782409067/Vector_4_qnubxr.png" />
        <p className="weather-text"> {weather.pressure} mbar
          <br/>
         <span className="weather-text"> pressure </span>  
        </p>
        </div>

        </div>

         <div className="vertical-line"></div>
       
       <div className="weather-flex">  

        <div className="small-weather-flex"> 
        <img className="wether-icon" src="https://res.cloudinary.com/deeks3t4f/image/upload/v1782409288/Vector_5_xvmub7.png" />
        <p className="weather-text">
          {(weather.windSpeed * 3.6).toFixed(1)} km/h  
          <br/>
          <span className="weather-text"> wind </span>
         </p>  
         </div>


         <div className="small-weather-flex"> 
          <img className="wether-icon" src="https://res.cloudinary.com/deeks3t4f/image/upload/v1782409730/Group_1_jn0v4d.png" /> 
         
          <p className="weather-text"> {weather.humidity}%  <br/>
            <span className="weather-text"> humidity </span> </p>

         </div>
        </div> 

      </div>
      
     </div>
  );
};

export default WeatherWidget;