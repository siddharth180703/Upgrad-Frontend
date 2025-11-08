
import React from "react";
import {Link} from "react-router-dom";
import "./Navbar.css";
function Navbar(){
    return(
        <div className="navbar">
        <div className="navbar-left">
            <Link to="/">Book My Show</Link>
        </div>
        <div className="navbar-right">
            <Link to="/movies">All Movies</Link>
            <Link to="/About">About</Link>
        </div>

        </div>
    );
}
export default Navbar;