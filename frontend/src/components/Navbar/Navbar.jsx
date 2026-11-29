import React from 'react';
import './Navbar.css';
import logo from '../../assets/logo.svg'; 

const Navbar = () => {
  const [menu, setMenu] = React.useState("home");
  return (
    <div className="navbar">  
        <img src={logo} alt=" logo" className="nav-logo" />
        <ul className="nav-menu">
            <li className={menu==="home" ? "active" : ""}>
              <a href="#home" onClick={() => setMenu("home")}>Home</a>
            </li>
            <li className={menu==="projects" ? "active" : ""}>
              <a href="#projects" onClick={() => setMenu("projects")}>Projects</a>
            </li>
            <li className={menu==="about" ? "active" : ""}>
              <a href="#about" onClick={() => setMenu("about")}>About Me</a>
            </li>
            <li className={menu==="skills" ? "active" : ""}>
              <a href="#skills" onClick={() => setMenu("skills")}>Skills</a>
            </li>
            <li className={menu==="contact" ? "active" : ""}>
              <a href="#contact" onClick={() => setMenu("contact")}>Contact</a>
            </li>
        </ul>
        <div className="nav-connect">
            <a href="#contact" onClick={() => setMenu("contact")}>Connect With Me</a>
        </div>
    </div>
  )
}

export default Navbar;