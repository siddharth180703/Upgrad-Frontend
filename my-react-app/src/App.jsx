
import React from "react";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Navbar from "./Navbar";
import MovieList from "./MovieList";
function App(){
  return(
    <Router>
      <Navbar/>
      <h1>Movie Listing</h1>
      <Routes>
        <Route path="/" element={<MovieList/>}/>
      </Routes>
    </Router>
  )
}

export default App
