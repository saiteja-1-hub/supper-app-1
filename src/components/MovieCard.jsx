import React from "react";
import "./MovieCard.css"

const MovieCard = ({ movie, onClick }) => {
  return (
    <div className="movie-card" onClick={onClick}>
      <img
      className="movie-card-img"
        src={movie.Poster}
        alt={movie.Title}
        width="200"
      />

    </div>
  );
};

export default MovieCard;
