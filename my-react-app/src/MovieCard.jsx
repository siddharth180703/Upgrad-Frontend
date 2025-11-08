
import React from "react";
import {useNavigate} from "react-router-dom";

function MovieCard({ movie }) {
    const navigate=useNavigate();
    const handleClick=()=>{
        navigate(`/movie/${movie.movie_id}`);
    }
  return (
    <div className="movie-card" onClick={helperClick}>
      <img src={movie.poster_url} alt={movie.title} className="poster"></img>
      <h2>{movie.title}</h2>
      <p>{movie.genre | movie.language}</p>
      <p>{movie.duration}</p>
      <p>(movie.rating)</p>
    </div>
  );
}
export default MovieCard;
