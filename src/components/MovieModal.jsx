import React from "react";
import "./MovieModal.css"
const MovieModal = ({ movie, onClose }) => {
  return (
    <div className="modal">
      <div className="modal-content">

    <div className="model-flex"> 

      <div className="model-card-first"> 
        <img className="model-image"
          src={movie.Poster}
          alt={movie.Title}
          width="250"
        />
       </div>
      
      <div className="model-card-second">  
        <div className="cross-flex"> 

        <h2 className="model-para">{movie.Title}</h2> 
         <button className="cross-btn" onClick={onClose}>X</button>  
         </div>
         

        <p className="model-para"> Genre: 
          <span className="model-card-discription">   {movie.Genre} </span>  
          </p>

        <p className="model-para"> IMDb Rating: <span  className="model-card-discription">   {movie.imdbRating} </span> </p>

        <p className="model-para"> Runtime: <span className="model-card-discription">  {movie.Runtime}</span>  </p>

          <p  className="model-para">Plot: <span className="model-card-discription">  {movie.Plot}</span>  </p>

         <p  className="model-para"> Cast:<span className="model-card-discription">  {movie.Actors} </span>  </p>

           
      </div>

    </div>      

      </div>
    </div>
  );
};

export default MovieModal;