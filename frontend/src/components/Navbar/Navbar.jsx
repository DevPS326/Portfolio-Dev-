import React from 'react';
import './Navbar.css';
import logo from '../../assets/logo.svg'; 

const Navbar = () => {
  return (
    <div className="navbar">  
        <img src={logo} alt=" logo" className="nav-logo" />
        <ul className="nav-menu">
            <li className="nav-item"><a href="#home">Home</a></li>
            <li className="nav-item"><a href="#about">About Me</a></li>
            <li className="nav-item"><a href="#skills">Skills</a></li>
            <li className="nav-item"><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-connect">
            Connect with me
        </div>
    </div>
  )
}

export default Navbar;