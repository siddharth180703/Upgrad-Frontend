import React,{useEffect,useState} from "react";
import MovieCard from "./MovieCard";

function MovieList(){
    // const [movies,setMovies]=useState([]);
    // useEffect(()=>{
    //     fetch("http://localhost:5000/api/movies").then((res)=>res.json()).then(()=>{
    //         (data)=>setMovies(data)
    //     })
    // },[])
    const movies=[{
        movie_id:1,
        title:"inception",
        genre:"sci-fi, Thriller",
        language:"English",
        
    },{

    },{

    }]
    return(
        <div className="movie-list">
            {
                movies.map((movie)=>(
                    <MovieCard key={movie.movie_id} movie={movie}/>
                )
                )
            }

        </div>
    )
}
export default MovieList;