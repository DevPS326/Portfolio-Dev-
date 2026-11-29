import React from 'react';
import './Hero.css'; 
import profile_image from '../../assets/me_circle.png'; 
import TextType from '../TextType/TextType';
{/* <span>Hi! I'am Dev Pratap Singh,</span> */}

const Hero = () => {
  return (
    <div id="home" className="hero">
        <img src={profile_image} alt="" className="me" />
        <h1> 
        <TextType 
        text={["Hey There! ", "I'am Dev Pratap Singh","A Full-stack developer."]}
        typingSpeed={75}
        pauseDuration={1500}
        showCursor={true}
        cursorCharacter="_"
        />
        </h1>
        <p>I’m someone who loves solving problems — whether it’s cracking a tricky algorithm in competitive programming or building a web app that feels effortless to use. Over time, I’ve built a solid foundation in data structures, algorithms, and full-stack development, blending creativity with technical skill to bring ideas to life. For me, coding isn’t just work — it’s how I think, create, and keep learning every single day.</p>
        <div className="hero-connect"><a href="#contact">Connect With Me</a></div>
        <div className="hero-connect"><a href="#projects">Flagship projects</a></div>
        <div className="hero-resume">My resume</div>
        <div className="hero-action">
        </div>
    </div>
  )
}

export default Hero;