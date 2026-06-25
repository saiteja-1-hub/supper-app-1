import React, { useEffect, useState } from "react";
import { fetchTopHeadlines } from "../services/apiServices";

import { useNavigate } from "react-router-dom";

import  "./NewsWidget.css"

const NewsWidget = () => {

  const navigate = useNavigate();

   const handleBrowsering = () => {
   navigate("/movies");
   };
  
   const [articles, setArticles] = useState([]);
const [index, setIndex] = useState(0);
const [loading, setLoading] = useState(true);


  useEffect(() => {
  const loadNews = async () => {
    try {
      const data = await fetchTopHeadlines(
        "general",
        import.meta.env.VITE_NEWS_API_KEY
      );

      setArticles(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  loadNews();
}, []);

  useEffect(() => {
  if (articles.length === 0) return;

  const interval = setInterval(() => {
    setIndex((prev) => (prev + 1) % articles.length);
  }, 2000);

  return () => clearInterval(interval);
}, [articles]);

   
if (loading) return <p>Loading news...</p>;

if (articles.length === 0) {
  return <p>No news available</p>;
}

   
return (
    <> 
  <div className="news-bg">

    <img className="news-image"
      src={articles[index].urlToImage}
      width="200"
      alt={articles[index].title}
    />
   <div className="news-title">  
    <h3>{articles[index].title}</h3>
    </div>

     <div className="news-discription">  
    <p>{articles[index].description}</p>
    </div>

  </div>

  <div> 
     <button
      className="browsering-btn"
      onClick={handleBrowsering}
      >
      Browse Movies
      </button>
    </div>
    </>
);
};

export default NewsWidget;