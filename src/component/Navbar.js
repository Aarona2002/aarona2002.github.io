import React, { useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import './Navbar.css';

function Navbar() 
{
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => 
  {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

return (
  
    <nav className="nav-left">
    <div className="logo">
  <img src="images/logo.png" alt="My Portfolio Logo"/>
</div>

    <ul className="nav-links">
    <li><a href="#profile">Profile</a></li>
    <li><a href="#portfolio">Portfolio</a></li>
    <li><a href="#about">About Me?</a></li>
    <li><a href="#contact">Contact Me!</a></li>
    </ul>

    {/* toggle
     icon
    <div className="theme-toggle" onClick={toggleDarkMode}>
    <span className={`icon ${darkMode ? "moon" : "sun"}`}>
    {darkMode ? "🌙" : "☀️"}
    </span>
    </div> */}
    <div className="nav-spacer"></div> 
    {/* Icon Toggle with Vector Icons */}
    <div className="theme-toggle" onClick={toggleDarkMode}>
  <span className={`icon ${darkMode ? "moon" : "sun"}`}>
    {darkMode ? <FiMoon /> : <FiSun />}
    </span>
    </div>
    </nav>

    

   
    
  );
}
export default Navbar
