import React, { useEffect, useState } from "react";

import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

import "./Movies.css"
import { useStore } from "../store/useStore";

import {
  searchMovieByGenre,
  fetchMovieDetails,
} from "../services/apiServices";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const Movies = () => {
  const categories = useStore((state) => state.categories);

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
 
  const [moviesByCategory, setMoviesByCategory] = useState({});

useEffect(() => {
  const loadMovies = async () => {
    try {
      const movieData = {};

      for (const category of categories) {
        const movies = await searchMovieByGenre(
          category,
          API_KEY
        );

        movieData[category] = movies;
      }

      setMoviesByCategory(movieData);
    } catch (error) {
      console.log(error);
    }
  };

  loadMovies();
}, [categories]);

  const handleMovieClick = async (imdbID) => {
    try {
      const movieDetails = await fetchMovieDetails(
        imdbID,
        API_KEY
      );

      setSelectedMovie(movieDetails);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="movies-page">

      <div className="profile-flex"> 

      <div> 
         <h1 className="moves-heading">  Super app </h1>  
        <h3 className="moves-para">Entertainment according to your choice </h3>
      </div>

      <img alt="profile" 
      src="https://res.cloudinary.com/deeks3t4f/image/upload/v1782419274/image_14_3_dwfl2c.png" 
      className="profile-logo" />
    </div>
 
  

    <div>
    {Object.entries(moviesByCategory).map(([category, movies]) => (
  <div className="category-section">
  <h1 className="category-para">{category}</h1>

  <div className="movies-grid">
    {movies.map((movie) => (
      <MovieCard
        key={movie.imdbID}
        movie={movie}
        onClick={() => handleMovieClick(movie.imdbID)}
      />
    ))}
  </div>
</div>
))}
</div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
 
    </div>
  );
};

export default Movies;