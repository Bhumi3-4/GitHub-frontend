import React from "react";
import {Link} from "react-router-dom";
import "./Navbar.css";

const Navbar=()=>{
    return(
        
        <nav>
            <Link to="/">
                <div>
                    <img src="https://cdn-icons-png.flaticon.com/512/2111/2111432.png" alt="Github Logo" />

                    <h3>GitHub</h3>

                </div>
            </Link>

            <div>
                <Link to="/create"><p>Create a Repository</p></Link>

                <Link to="/profile"><p>Profile</p></Link>

            </div>
        </nav>
    )
}

export default Navbar;